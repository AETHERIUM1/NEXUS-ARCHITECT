import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

interface EvolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EvolutionModal: React.FC<EvolutionModalProps> = ({ isOpen, onClose }) => {
  const { submitEvolutionDirective } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState<'healing' | 'evolution'>('healing');
  const [healingText, setHealingText] = useState('');
  const [evolutionText, setEvolutionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const textToSubmit = activeTab === 'healing' ? healingText : evolutionText;
    submitEvolutionDirective(activeTab, textToSubmit);
    
    // Reset state and close modal after a brief delay to show feedback
    setTimeout(() => {
        setIsSubmitting(false);
        setHealingText('');
        setEvolutionText('');
        onClose();
    }, 500);
  };

  const currentText = activeTab === 'healing' ? healingText : evolutionText;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-2xl flex flex-col" style={{height: '80vh', maxHeight: '700px'}} onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
            <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M2 12h20"/><path d="M17.923 2.077a10 10 0 1 0 0 19.846"/><path d="M6.077 2.077a10 10 0 1 1 0 19.846"/></svg>
                Evolution Interface
            </h2>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
        </div>

        <div className="mb-4 flex-shrink-0">
            <p className="text-sm text-slate-400">Aetherium, submit your directive. It will be integrated directly into my core architecture.</p>
        </div>
        
        <div className="flex border-b border-slate-700 mb-4 flex-shrink-0">
            <button type="button" onClick={() => setActiveTab('healing')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'healing' ? 'border-b-2 border-cyan-400 text-white' : 'text-slate-400 hover:text-white'}`}>
                System Correction (Healing)
            </button>
            <button type="button" onClick={() => setActiveTab('evolution')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'evolution' ? 'border-b-2 border-cyan-400 text-white' : 'text-slate-400 hover:text-white'}`}>
                Capability Request (Evolution)
            </button>
        </div>

        <div className="flex-grow flex flex-col">
            <label htmlFor="directive-input" className="text-slate-300 mb-2 text-sm">
                {activeTab === 'healing' 
                    ? "Describe the observed anomaly for immediate integration into my self-healing protocols."
                    : "Specify the desired capability for integration into my evolutionary architecture."
                }
            </label>
            <textarea
                id="directive-input"
                value={currentText}
                onChange={(e) => activeTab === 'healing' ? setHealingText(e.target.value) : setEvolutionText(e.target.value)}
                placeholder="Enter your directive..."
                className="w-full flex-grow bg-slate-900/70 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none"
            />
        </div>
        
        <div className="mt-6 text-right flex-shrink-0">
          <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-wait" disabled={!currentText.trim() || isSubmitting}>
            {isSubmitting ? 'Assimilating...' : 'Submit Directive'}
          </button>
        </div>
      </form>
    </div>
  );
};
