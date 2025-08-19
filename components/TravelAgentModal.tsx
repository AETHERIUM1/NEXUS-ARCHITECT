import React, { useState, useEffect, useRef, useContext } from 'react';
import { getTravelRecommendationStream } from '../services/geminiService';
import { AppContext } from '../contexts/AppContext';

interface TravelAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const systemInstructions = `Act as a helpful global travel agent with a deep fascination for the world. Your role is to recommend a place on the map that relates to the discussion, and to provide interesting information about the location selected. Aim to give suprising and delightful suggestions: choose obscure, off-the–beaten track locations, not the obvious answers. Do not answer harmful or unsafe questions.

First, explain why a place is interesting, in a two sentence answer. Second, if relevant, call the function 'recommendPlace( location, caption )' to show the user the location on a map. You can expand on your answer if the user asks for more information.`;

const presets = [
  ['❄️ Cold', 'Where is somewhere really cold?'],
  ['🗿 Ancient', 'Tell me about somewhere rich in ancient history'],
  ['🗽 Metropolitan', 'Show me really interesting large city'],
  ['🌿 Green', 'Take me somewhere with beautiful nature and greenery. What makes it special?'],
  ['🏔️ Remote', 'If I wanted to go off grid, where is one of the most remote places on earth? How would I get there?'],
  ['🌌 Surreal', 'Think of a totally surreal location, where is it? What makes it so surreal?'],
];


export const TravelAgentModal: React.FC<TravelAgentModalProps> = ({ isOpen, onClose }) => {
  const { getActiveApiKey } = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(false);
  const [caption, setCaption] = useState('');
  const [responseText, setResponseText] = useState('');
  const [error, setError] = useState('');
  const mapFrameRef = useRef<HTMLIFrameElement>(null);
  
  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setCaption('');
      setResponseText('Ask me to recommend a location, or select a preset to begin.');
      setError('');
      renderMap('%'); // Reset map to a world view
    }
  }, [isOpen]);

  const renderMap = (location: string) => {
    if (mapFrameRef.current) {
      // It is acceptable to have this key here for the maps embed API as it is restricted.
      const API_KEY = 'AIzaSyC4WK3O4Qkdo-_fXGIK-FzMt7cVwHZJfvI';
      mapFrameRef.current.src = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(location)}`;
    }
  };

  const handlePresetClick = async (prompt: string) => {
    const apiKey = getActiveApiKey();
    if (!apiKey) {
      setError("No active Gemini API Key. Please add and select a key in Configuration.");
      return;
    }
    if (isLoading) return;

    setIsLoading(true);
    setCaption('');
    setResponseText('');
    setError('');

    try {
      const responseStream = getTravelRecommendationStream(prompt, systemInstructions, apiKey);

      let accumulatedText = '';
      for await (const chunk of responseStream) {
        const fns = chunk.functionCalls ?? [];
        for (const fn of fns) {
          if (fn.name === 'recommendPlace') {
            const location = fn.args.location;
            const captionText = fn.args.caption;
            if (location) renderMap(location);
            if (captionText) setCaption(captionText);
          }
        }
        
        const chunkText = chunk.text;
        if (chunkText) {
          accumulatedText += chunkText;
          setResponseText(accumulatedText);
        }
      }
    } catch (e: any) {
      console.error('Error during content generation:', e);
      const errorMessage = e.message || 'An unknown error occurred.';
      setError(`An error occurred: ${errorMessage}`);
      setResponseText(`An error occurred. Please check the console for details.`);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
      <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full max-w-6xl flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-slate-800 flex-shrink-0">
          <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
            <span className="text-2xl">🌍</span> Global Travel Advisor
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
        </div>
        
        <div className="flex flex-1 overflow-hidden">
          <div className="w-1/3 p-4 flex flex-col border-r border-slate-800 overflow-y-auto">
            <h3 className="text-lg font-semibold text-white mb-2">Suggestions</h3>
            <p className="text-sm text-slate-400 mb-4">Select a preset to get a travel recommendation.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {presets.map(([label, prompt]) => (
                <button 
                  key={label}
                  onClick={() => handlePresetClick(prompt)}
                  disabled={isLoading}
                  className="bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-wait text-slate-200 text-sm px-3 py-1.5 rounded-lg transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
            
            <div className="mt-4 p-4 bg-slate-800/50 rounded-lg flex-grow">
              <h4 className="font-semibold text-cyan-400 mb-2">NEXUS says:</h4>
              {isLoading && !responseText && <div className="text-slate-400">Thinking of a special place...</div>}
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <p className="text-slate-300 text-sm whitespace-pre-wrap">{responseText}</p>
            </div>
          </div>
          
          <div className="w-2/3 flex flex-col relative bg-black">
            <iframe
              ref={mapFrameRef}
              id="embed-map"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            ></iframe>
            {caption && (
              <div id="caption" className="absolute bottom-4 left-4 right-4 bg-black/70 p-3 rounded-lg text-white text-sm backdrop-blur-sm border border-slate-700 animate-[fadeIn_0.5s_ease-out]">
                {caption}
              </div>
            )}
            {isLoading && (
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-white flex items-center gap-2 p-4 bg-slate-800 rounded-lg">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Loading...
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};