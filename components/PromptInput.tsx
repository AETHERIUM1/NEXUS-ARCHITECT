import React, { useState, useRef, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile } from '../types';
import { StopButton } from './StopButton';
import { FileUploader } from './FileUploader';

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
);

const SpinnerIcon = () => (
    <svg className="animate-spin h-4 w-4 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


export const PromptInput: React.FC<{ onSend: (prompt: string, files: UploadedFile[]) => void; }> = ({ onSend }) => {
    const { 
        isLoading, 
        stopGeneration, 
        promptFiles, 
        setPromptFiles, 
        isProcessingFiles,
        isDeepThoughtMode,
        activeSearchMode 
    } = useContext(AppContext);
    const [prompt, setPrompt] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
        if (prompt.trim() || promptFiles.length > 0) {
            onSend(prompt, promptFiles);
            setPrompt('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [prompt]);

    useEffect(() => {
        if (!isLoading && !isProcessingFiles && textareaRef.current) {
            textareaRef.current.focus();
        }
    }, [isLoading, isProcessingFiles]);

    return (
        <div className="bg-slate-800 rounded-xl p-2 border border-slate-700 shadow-lg relative">
            {isProcessingFiles && (
                <div className="flex items-center gap-2 p-2 text-sm text-slate-400 border-b border-slate-700 animate-pulse">
                    <SpinnerIcon />
                    <span>Decompressing archive...</span>
                </div>
            )}
            {promptFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 p-2 border-b border-slate-700">
                    {promptFiles.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 bg-slate-700 rounded-lg pl-2 pr-1 py-1 text-xs">
                            {file.data?.startsWith('data:image') && (
                                <img src={file.data} alt={file.name} className="h-6 w-6 rounded object-cover" />
                            )}
                            <span className="truncate max-w-xs">{file.name}</span>
                            <button
                                onClick={() => setPromptFiles(files => files.filter((_, i) => i !== index))}
                                className="p-0.5 rounded-full hover:bg-slate-600"
                                disabled={isProcessingFiles}
                            >
                                &times;
                            </button>
                        </div>
                    ))}
                </div>
            )}
             {(isDeepThoughtMode || activeSearchMode !== 'none') && (
                <div className="flex flex-wrap gap-2 p-2 border-b border-slate-700 text-xs">
                    {isDeepThoughtMode && (
                        <div className="flex items-center gap-1.5 bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full animate-[fadeInUp_0.3s]">
                            🧠
                            <span>Think+</span>
                        </div>
                    )}
                    {activeSearchMode === 'webSearch' && (
                        <div className="flex items-center gap-1.5 bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full animate-[fadeInUp_0.3s]">
                            🌐
                            <span>Web Search</span>
                        </div>
                    )}
                     {activeSearchMode === 'deepResearch' && (
                        <div className="flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded-full animate-[fadeInUp_0.3s]">
                            🔬
                            <span>Deep Research</span>
                        </div>
                    )}
                </div>
            )}
            <div className="flex items-end gap-2 p-2">
                <FileUploader />
                <textarea
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Attach files, initiate command, or ask a question..."
                    className="flex-1 bg-transparent resize-none outline-none max-h-48 text-sm text-slate-200 placeholder-slate-500"
                    rows={1}
                    disabled={isLoading || isProcessingFiles}
                />
                 {isLoading ? (
                    <StopButton onClick={stopGeneration} />
                 ) : (
                    <button onClick={handleSend} disabled={(!prompt.trim() && promptFiles.length === 0) || isProcessingFiles} className="p-2 rounded-full text-white bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 transition-colors">
                        <SendIcon />
                    </button>
                 )}
            </div>
             <style>{`
                @keyframes fadeInUp { 
                    from { opacity: 0; transform: translateY(10px); } 
                    to { opacity: 1; transform: translateY(0); } 
                }
            `}</style>
        </div>
    );
};