import React, { useState, useMemo, useEffect, useContext, useRef, useCallback } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { components } from '../data/componentsDb';
import { MarketplaceComponent, SpeechRecognition, SpeechRecognitionEvent, SpeechRecognitionErrorEvent } from '../types';
import { AppContext } from '../contexts/AppContext';

interface ComponentMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const useDebounce = (value: string, delay: number) => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
};

export const ComponentMarketplaceModal: React.FC<ComponentMarketplaceModalProps> = ({ isOpen, onClose }) => {
    const { getComponentSuggestions } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedComponent, setSelectedComponent] = useState<MarketplaceComponent | null>(null);
    const [copied, setCopied] = useState(false);
    
    const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
    const [isLoadingAiSuggestions, setIsLoadingAiSuggestions] = useState(false);
    const [isListening, setIsListening] = useState(false);
    
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const debouncedSearchTerm = useDebounce(searchTerm, 200);

    const allCategories = useMemo(() => ['All', 'For You', ...Array.from(new Set(components.map(c => c.category)))], []);

    const handleVoiceSearch = useCallback(() => {
        if (!SpeechRecognitionApi) {
            alert("Voice search is not supported by your browser.");
            return;
        }

        if (isListening) {
            recognitionRef.current?.stop();
            return;
        }

        recognitionRef.current = new SpeechRecognitionApi();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onstart = () => setIsListening(true);
        recognitionRef.current.onend = () => setIsListening(false);
        recognitionRef.current.onerror = (event: SpeechRecognitionErrorEvent) => {
            console.error("Voice search error:", event.error);
            setIsListening(false);
        };
        recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
            const transcript = event.results[0][0].transcript;
            setSearchTerm(transcript);
        };

        recognitionRef.current.start();
    }, [isListening]);

    useEffect(() => {
        return () => {
            recognitionRef.current?.stop();
        };
    }, []);

    const filteredComponents = useMemo(() => {
        let baseComponents = [...components];
        
        if (selectedCategory === 'For You' && aiSuggestions.length > 0) {
            baseComponents.sort((a, b) => {
                const aIndex = aiSuggestions.indexOf(a.category);
                const bIndex = aiSuggestions.indexOf(b.category);
                if (aIndex === -1 && bIndex === -1) return 0;
                if (aIndex === -1) return 1;
                if (bIndex === -1) return -1;
                return aIndex - bIndex;
            });
        }

        return baseComponents.filter(component => {
            const matchesCategory = selectedCategory === 'All' || selectedCategory === 'For You' || component.category === selectedCategory;
            const matchesSearch = component.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || component.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || component.category.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [debouncedSearchTerm, selectedCategory, aiSuggestions]);

    const handleSelectCategory = async (category: string) => {
        setSelectedCategory(category);
        if (category === 'For You') {
            setIsLoadingAiSuggestions(true);
            const suggestions = await getComponentSuggestions();
            setAiSuggestions(suggestions);
            setIsLoadingAiSuggestions(false);
        }
    };
    
    const handleCopyCode = () => {
        if (selectedComponent) {
            navigator.clipboard.writeText(selectedComponent.code.trim());
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    useEffect(() => {
        if (!isOpen) {
            setSelectedComponent(null);
            setSearchTerm('');
            setSelectedCategory('All');
            setAiSuggestions([]);
        }
    }, [isOpen]);

    if (!isOpen) return null;
    
    const renderGridView = () => (
        <>
            <div className="p-6 border-b border-slate-800 flex-shrink-0">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.41 1.41L3 12l7.59 7.59L12 21l9-9-9-9z"/><path d="M4.22 19.78 19.78 4.22"/></svg>
                           Component Marketplace
                        </h2>
                        <p className="text-slate-400 text-sm">Browse, preview, and use pre-built, AI-suggested components for your projects.</p>
                    </div>
                     <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="relative mt-4">
                    <input
                        type="text"
                        placeholder="Search components by name, category, or description..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-900/70 border border-slate-700 rounded-md py-2.5 pl-10 pr-10 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg className="h-5 w-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <button onClick={handleVoiceSearch} className={`p-1 rounded-full ${isListening ? 'text-cyan-400 animate-pulse' : 'text-slate-500 hover:text-white'}`}>
                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4z" /><path d="M5.5 10.5a.5.5 0 01.5.5v1a4 4 0 004 4h.5a.5.5 0 010 1h-1a5 5 0 01-5-5v-1a.5.5 0 01.5-.5z" /></svg>
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex flex-1 overflow-hidden">
                <aside className="w-56 p-4 border-r border-slate-800 overflow-y-auto flex-shrink-0">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Categories</h3>
                    <nav className="space-y-1">
                        {allCategories.map(category => (
                            <button key={category} onClick={() => handleSelectCategory(category)} className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${selectedCategory === category ? 'bg-cyan-600/30 text-white' : 'text-slate-400 hover:bg-slate-700/50'}`}>
                                {category === 'For You' ? <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> : null}
                                {category}
                            </button>
                        ))}
                    </nav>
                </aside>
                <main className="flex-1 p-6 overflow-y-auto">
                    {isLoadingAiSuggestions && selectedCategory === 'For You' ? (
                        <div className="flex items-center justify-center h-full text-slate-400">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 border-2 border-slate-500 border-t-cyan-400 rounded-full animate-spin"></div>
                                Asking AI for recommendations...
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredComponents.length > 0 ? filteredComponents.map(component => (
                                <div key={component.id} onClick={() => setSelectedComponent(component)} className="group bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex flex-col cursor-pointer hover:border-cyan-500 transition-all duration-200 hover:shadow-cyan-500/10 hover:shadow-lg hover:-translate-y-1">
                                    <div className="flex-grow flex items-center justify-center bg-black/20 rounded-md p-4 mb-4 h-48 overflow-hidden">
                                        <div className="transform transition-transform duration-300 group-hover:scale-110">
                                            <component.preview />
                                        </div>
                                    </div>
                                    <h4 className="font-semibold text-white group-hover:text-cyan-400">{component.name}</h4>
                                    <p className="text-xs text-slate-400 mt-1 flex-grow">{component.description}</p>
                                </div>
                            )) : (
                               <div className="col-span-full text-center text-slate-500 py-16">
                                   <p className="text-lg">No components found.</p>
                                   <p className="text-sm">Try adjusting your search or category.</p>
                               </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
    
    const renderDetailView = () => (
        <div className="p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <div>
                    <button onClick={() => { setSelectedComponent(null); setCopied(false); }} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        Back to Marketplace
                    </button>
                    <h2 className="text-2xl font-bold text-white">{selectedComponent?.name}</h2>
                    <p className="text-slate-400 text-sm max-w-2xl">{selectedComponent?.description}</p>
                </div>
                 <button onClick={handleCopyCode} className="flex items-center gap-1.5 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-2 rounded-md">
                     {copied ? 'Copied!' : 'Copy Code'}
                </button>
            </div>
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden gap-6">
                <div className="w-full md:w-1/2 flex flex-col bg-black/30 rounded-lg p-4 border border-slate-800">
                     <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex-shrink-0">Live Preview</h3>
                     <div className="flex-grow flex items-center justify-center overflow-auto">
                        {selectedComponent && <selectedComponent.preview />}
                     </div>
                </div>
                <div className="w-full md:w-1/2 flex-1 flex flex-col">
                    <div className="flex-grow relative bg-slate-900/50 rounded-lg overflow-hidden">
                        <SyntaxHighlighter
                            language="tsx"
                            style={atomDark}
                            customStyle={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, background: 'transparent', margin: 0, overflow: 'auto' }}
                            codeTagProps={{ style: { fontFamily: 'inherit' } }}
                            showLineNumbers
                        >
                            {selectedComponent?.code.trim() || ''}
                        </SyntaxHighlighter>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full max-w-7xl flex flex-col" onClick={e => e.stopPropagation()}>
                {selectedComponent ? renderDetailView() : renderGridView()}
            </div>
        </div>
    );
};