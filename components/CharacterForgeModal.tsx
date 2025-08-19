import React, { useState, useEffect, useRef, useMemo, useContext } from 'react';
import { AICharacter, Message, MessageRole, History } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import { getStreamingChatResponse } from '../services/geminiService';
import { LoadingIndicator } from './LoadingIndicator';
import { AppContext } from '../contexts/AppContext';

interface CharacterForgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const withDefaults = (char: Partial<AICharacter>): AICharacter => ({
    id: char.id || `char-${Date.now()}`,
    name: char.name || 'Untitled Character',
    creativity: char.creativity ?? 50,
    formality: char.formality ?? 50,
    humor: char.humor ?? 50,
    personality: char.personality || "Helpful, creative, and friendly.",
    backstory: char.backstory || "An AI assistant designed in the NEXUS Character Forge.",
    communicationStyle: char.communicationStyle || "Clear, concise, and engaging.",
    goals: char.goals || "To assist the user effectively and provide accurate information.",
    scriptedResponses: char.scriptedResponses || [{ trigger: "hello", response: "Hello there! How can I help you today?" }],
});

const SliderInput = ({ label, value, onChange, helpText }: { label: string, value: number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, helpText: string }) => (
    <div>
        <label className="block text-sm font-medium text-slate-300">{label}: <span className="font-bold text-cyan-400">{value}</span></label>
        <input type="range" min="0" max="100" value={value} onChange={onChange} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-cyan-500 [&::-moz-range-thumb]:bg-cyan-500" />
        <p className="text-xs text-slate-500 mt-1">{helpText}</p>
    </div>
);


export const CharacterForgeModal: React.FC<CharacterForgeModalProps> = ({ isOpen, onClose }) => {
    const { getActiveApiKey, setSettingsModalOpen } = useContext(AppContext);
    const [rawCharacters, setRawCharacters] = useLocalStorage<Partial<AICharacter>[]>('nexus-characters', []);
    const characters = useMemo(() => rawCharacters.map(withDefaults), [rawCharacters]);
    const setAndPersistCharacters = (newCharacters: AICharacter[]) => {
        setRawCharacters(newCharacters);
    };

    const [activeCharacter, setActiveCharacter] = useState<AICharacter | null>(null);
    const [chatHistory, setChatHistory] = useState<Message[]>([]);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'blueprint' | 'banter'>('blueprint');
    const importFileInputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        if (isOpen && characters.length > 0 && !activeCharacter) {
            setActiveCharacter(characters[0]);
        }
        if (!isOpen) {
            setChatHistory([]);
        }
    }, [isOpen, characters, activeCharacter]);

    const handleSelectCharacter = (character: AICharacter) => {
        setActiveCharacter(character);
        setChatHistory([]);
        setActiveTab('blueprint');
    };

    const handleNewCharacter = () => {
        const newCharacter = withDefaults({
            id: `char-${Date.now()}`,
            name: `New Character ${characters.length + 1}`,
        });
        setAndPersistCharacters([...characters, newCharacter]);
        setActiveCharacter(newCharacter);
        setActiveTab('blueprint');
    };

    const handleDeleteCharacter = (id: string) => {
        if (confirm('Are you sure you want to delete this character? This action cannot be undone.')) {
            const newCharacters = characters.filter(c => c.id !== id);
            setAndPersistCharacters(newCharacters);
            if (activeCharacter?.id === id) {
                setActiveCharacter(newCharacters.length > 0 ? newCharacters[0] : null);
            }
        }
    };
    
    const handleSaveChanges = () => {
        if (!activeCharacter) return;
        setAndPersistCharacters(characters.map(c => c.id === activeCharacter.id ? activeCharacter : c));
        alert("Character saved!");
    };
    
    const handleExportCharacter = () => {
        if (!activeCharacter) return;
        const jsonString = JSON.stringify(activeCharacter, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${activeCharacter.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImportCharacter = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result as string;
                const importedChar = JSON.parse(text);
                const newChar = withDefaults(importedChar);
                newChar.id = `char-${Date.now()}`; // Ensure unique ID
                
                if (!characters.find(c => c.name === newChar.name)) {
                    setAndPersistCharacters([...characters, newChar]);
                    alert("Character imported successfully!");
                } else {
                    alert("A character with this name already exists.");
                }

            } catch (error) {
                alert("Failed to import character. Invalid JSON file.");
                console.error(error);
            }
        };
        reader.readAsText(file);
    };

    const handleUpdateField = (field: keyof AICharacter, value: any) => {
        if (activeCharacter) {
            setActiveCharacter({ ...activeCharacter, [field]: value });
        }
    };
    
    const handleUpdateScriptedResponse = (index: number, key: 'trigger' | 'response', value: string) => {
        if (activeCharacter) {
            const updatedResponses = [...activeCharacter.scriptedResponses];
            updatedResponses[index][key] = value;
            handleUpdateField('scriptedResponses', updatedResponses);
        }
    };

    const handleAddScriptedResponse = () => {
        if (activeCharacter) {
            const updatedResponses = [...activeCharacter.scriptedResponses, { trigger: '', response: '' }];
            handleUpdateField('scriptedResponses', updatedResponses);
        }
    };

    const handleRemoveScriptedResponse = (index: number) => {
        if (activeCharacter) {
            const updatedResponses = activeCharacter.scriptedResponses.filter((_, i) => i !== index);
            handleUpdateField('scriptedResponses', updatedResponses);
        }
    };

    const getSliderDirectives = (char: AICharacter) => {
        const directives = [];
        // Creativity
        if (char.creativity > 80) directives.push("You are extremely creative and imaginative. You often think outside the box.");
        else if (char.creativity > 60) directives.push("You are quite creative.");
        else if (char.creativity < 20) directives.push("You are very literal and data-driven. Avoid imaginative speculation.");
        else if (char.creativity < 40) directives.push("You are not very creative. Stick to the facts.");

        // Formality
        if (char.formality > 80) directives.push("You communicate in a very formal, professional, and structured manner. Use proper titles and avoid slang.");
        else if (char.formality > 60) directives.push("You are somewhat formal in your communication.");
        else if (char.formality < 20) directives.push("You are extremely casual and informal. You use slang, and speak like a close friend.");
        else if (char.formality < 40) directives.push("You are informal and relaxed in your communication.");

        // Humor
        if (char.humor > 80) directives.push("You have a sarcastic and witty sense of humor. You frequently tell jokes and make light of situations.");
        else if (char.humor > 60) directives.push("You have a good sense of humor and can be playful.");
        else if (char.humor < 20) directives.push("You are very serious and do not use humor, jokes, or sarcasm.");
        else if (char.humor < 40) directives.push("You are generally serious and rarely use humor.");

        return directives.join(' ');
    };

    const handleSendMessage = async () => {
        if (!prompt.trim() || !activeCharacter || isLoading) return;
        
        const apiKey = getActiveApiKey();
        if (!apiKey) {
            alert("No active Gemini API Key. Please add and select a key in Configuration.");
            onClose();
            setSettingsModalOpen(true);
            return;
        }

        const userMessage: Message = { role: MessageRole.USER, text: prompt };
        setChatHistory(prev => [...prev, userMessage]);
        setPrompt('');
        setIsLoading(true);

        const trigger = activeCharacter.scriptedResponses.find(sr => sr.trigger && prompt.toLowerCase().includes(sr.trigger.toLowerCase()));
        if (trigger) {
            const modelMessage: Message = { role: MessageRole.MODEL, text: trigger.response };
            setChatHistory(prev => [...prev, modelMessage]);
            setIsLoading(false);
            return;
        }

        const sliderDirectives = getSliderDirectives(activeCharacter);
        const systemInstruction = `You are an AI character.
        --- PRIMARY DIRECTIVES ---
        ${sliderDirectives}
        --- CHARACTER PROFILE ---
        Name: ${activeCharacter.name}
        Personality: ${activeCharacter.personality}
        Backstory: ${activeCharacter.backstory}
        Communication Style: ${activeCharacter.communicationStyle}
        Goals: ${activeCharacter.goals}
        --- END PROFILE ---
        Respond as this character, adhering to all directives and profile information.`;

        const history: History[] = chatHistory.map(msg => ({ role: msg.role, parts: [{ text: msg.text }] }));
        const modelMessage: Message = { role: MessageRole.MODEL, text: '' };
        setChatHistory(prev => [...prev, modelMessage]);

        try {
            const stream = getStreamingChatResponse([{ text: prompt }], systemInstruction, history, false, apiKey);
            let fullText = '';
            for await (const chunk of stream) {
                fullText += chunk.text;
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    newHistory[newHistory.length - 1].text = fullText;
                    return newHistory;
                });
            }
        } catch (error) {
            console.error(error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            setChatHistory(prev => {
                const newHistory = [...prev];
                newHistory[newHistory.length - 1].text = `Error: ${errorMessage}`;
                return newHistory;
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    const renderBlueprint = () => (
        <div className="space-y-4 p-1">
            <h3 className="text-xl font-bold text-white">Character Blueprint</h3>
            <div>
                <label className="text-sm font-medium text-slate-300">Name</label>
                <input type="text" value={activeCharacter?.name || ''} onChange={e => handleUpdateField('name', e.target.value)} className="mt-1 w-full bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                 <SliderInput label="Creativity" value={activeCharacter?.creativity ?? 50} onChange={e => handleUpdateField('creativity', parseInt(e.target.value))} helpText="Literal (0) to Imaginative (100)" />
                 <SliderInput label="Formality" value={activeCharacter?.formality ?? 50} onChange={e => handleUpdateField('formality', parseInt(e.target.value))} helpText="Casual (0) to Professional (100)" />
                 <SliderInput label="Humor" value={activeCharacter?.humor ?? 50} onChange={e => handleUpdateField('humor', parseInt(e.target.value))} helpText="Serious (0) to Witty (100)" />
            </div>

            {(['personality', 'backstory', 'communicationStyle', 'goals'] as const).map(field => (
                <div key={field}>
                    <label className="text-sm font-medium text-slate-300 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
                    <textarea value={activeCharacter?.[field] || ''} onChange={e => handleUpdateField(field, e.target.value)} rows={3} className="mt-1 w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 resize-none" />
                </div>
            ))}
            <div>
                <h4 className="text-lg font-semibold text-white mb-2">Behavioral Scripting</h4>
                <div className="space-y-2">
                    {activeCharacter?.scriptedResponses.map((sr, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-md">
                            <input type="text" placeholder="Keyword Trigger" value={sr.trigger} onChange={e => handleUpdateScriptedResponse(index, 'trigger', e.target.value)} className="flex-1 bg-slate-700 border border-slate-600 rounded-md p-1 px-2 text-sm text-white" />
                            <input type="text" placeholder="Canned Response" value={sr.response} onChange={e => handleUpdateScriptedResponse(index, 'response', e.target.value)} className="flex-1 bg-slate-700 border border-slate-600 rounded-md p-1 px-2 text-sm text-white" />
                            <button onClick={() => handleRemoveScriptedResponse(index)} className="p-1 text-red-400 hover:text-red-300 font-bold text-xl">&times;</button>
                        </div>
                    ))}
                    <button onClick={handleAddScriptedResponse} className="text-sm text-cyan-400 hover:text-cyan-300">+ Add Rule</button>
                </div>
            </div>
             <div className="flex gap-2 pt-4">
                <button onClick={handleSaveChanges} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors">Save Changes</button>
                <button onClick={handleExportCharacter} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">Export</button>
                <input type="file" ref={importFileInputRef} onChange={handleImportCharacter} className="hidden" accept=".json" />
                <button onClick={() => importFileInputRef.current?.click()} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">Import</button>
            </div>
        </div>
    );
    
    const renderBanter = () => (
        <div className="h-full flex flex-col bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatHistory.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 w-full ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}>
                       <div className={`w-fit rounded-lg px-3 py-2 shadow-md text-sm max-w-[85%] ${msg.role === MessageRole.USER ? 'bg-cyan-600 text-white' : 'bg-slate-700 text-gray-200'}`}>
                           {msg.text}
                       </div>
                    </div>
                ))}
                {isLoading && <LoadingIndicator />}
            </div>
            <div className="p-2 border-t border-slate-700">
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                        placeholder={`Chat with ${activeCharacter?.name || '...'}`}
                        className="flex-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500"
                        disabled={isLoading}
                    />
                    <button onClick={handleSendMessage} disabled={isLoading || !prompt.trim()} className="p-2 rounded-full text-white bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full flex" onClick={e => e.stopPropagation()}>
                <div className="w-64 bg-slate-900/80 border-r border-slate-800 flex flex-col p-2 space-y-2">
                     <div className="flex items-center gap-3 p-2 border-b border-slate-800 mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 19a6 6 0 0 0-12 0v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2Z"/><circle cx="8" cy="10" r="4"/><path d="m18 8 3-3-3-3"/><path d="m13 13 3-3-3-3"/><path d="M22 16.5a2.5 2.5 0 0 1-5 0"/><path d="M17 14v2.5"/><path d="M19.5 14v2.5"/></svg>
                        <h2 className="text-lg font-bold text-white uppercase tracking-wider">AI Forge</h2>
                    </div>
                    <button onClick={handleNewCharacter} className="w-full text-left text-sm px-3 py-2 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white transition-colors flex items-center gap-2">
                        + New Character
                    </button>
                    <div className="flex-grow overflow-y-auto pr-1">
                        {characters.map(char => (
                            <div key={char.id} className={`group flex items-center justify-between p-2 rounded-md text-sm my-1 transition-colors ${activeCharacter?.id === char.id ? 'bg-cyan-600/30' : 'hover:bg-slate-700/80'}`}>
                                <button onClick={() => handleSelectCharacter(char)} className="flex-grow text-left truncate">
                                    {char.name}
                                </button>
                                <button title="Delete Character" onClick={(e) => { e.stopPropagation(); handleDeleteCharacter(char.id); }} className="p-1 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold text-lg">&times;</button>
                            </div>
                        ))}
                    </div>
                     <button onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors mt-auto">
                        Close Forge
                    </button>
                </div>
                <div className="flex-1 p-4 overflow-y-auto">
                    {activeCharacter ? (
                        <div className="flex flex-col h-full">
                            <div className="flex-shrink-0 border-b border-slate-700 mb-4">
                                <button onClick={() => setActiveTab('blueprint')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'blueprint' ? 'border-b-2 border-cyan-400 text-white' : 'text-slate-400 hover:text-white'}`}>Blueprint</button>
                                <button onClick={() => setActiveTab('banter')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'banter' ? 'border-b-2 border-cyan-400 text-white' : 'text-slate-400 hover:text-white'}`}>Banter</button>
                            </div>
                            <div className="flex-grow h-0 overflow-y-auto">
                                {activeTab === 'blueprint' ? renderBlueprint() : renderBanter()}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-slate-500">
                            <p>Select a character or create a new one to begin.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};