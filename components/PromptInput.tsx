import React, { useState, useRef, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile } from '../types';
import { StopButton } from './StopButton';
import { FileUploader } from './FileUploader';
import { fileToDataURL } from '../utils/fileUtils';
import { decompressArchive } from '../utils/archiveUtils';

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

const IconButton: React.FC<{ title: string; onClick?: () => void; children: React.ReactNode; disabled?: boolean; }> = ({ title, onClick, children, disabled = false }) => (
    <button
        type="button"
        onClick={onClick}
        title={title}
        disabled={disabled}
        className="p-2 rounded-full text-slate-400 hover:bg-slate-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
        {children}
    </button>
);


export const PromptInput: React.FC<{ onSend: (prompt: string, files: UploadedFile[]) => void; }> = ({ onSend }) => {
    const { 
        isLoading, 
        stopGeneration, 
        promptFiles, 
        setPromptFiles, 
        isProcessingFiles,
        setIsProcessingFiles,
        isArchiveLibReady,
        isDeepThoughtMode,
        activeSearchMode 
    } = useContext(AppContext);
    const [prompt, setPrompt] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const folderInputRef = useRef<HTMLInputElement>(null);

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
    
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setIsProcessingFiles(true);
        try {
            const newFiles: UploadedFile[] = [];
            for (const file of Array.from(files)) {
                const fileName = file.name.toLowerCase();
                if (isArchiveLibReady && (fileName.endsWith('.zip') || fileName.endsWith('.rar'))) {
                    try {
                        const extractedFiles = await decompressArchive(file);
                        newFiles.push(...extractedFiles);
                    } catch (err) {
                        console.error(`Failed to decompress ${file.name}:`, err);
                    }
                } else {
                    const dataUrl = await fileToDataURL(file);
                    newFiles.push({
                        name: file.name,
                        type: file.type,
                        size: file.size,
                        data: dataUrl,
                    });
                }
            }
            setPromptFiles(prev => [...prev, ...newFiles]);
        } finally {
            setIsProcessingFiles(false);
            if (event.target) {
                event.target.value = '';
            }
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
    
    const archiveToolsDisabled = isProcessingFiles || !isArchiveLibReady;
    const fileButtonTitle = !isArchiveLibReady ? "Initializing Archive Tools..." : "Upload Files";
    const folderButtonTitle = !isArchiveLibReady ? "Initializing Archive Tools..." : "Upload Folder";

    return (
        <div className="bg-slate-800 rounded-xl p-2 border border-slate-700 shadow-lg relative">
            {isProcessingFiles && (
                <div className="flex items-center gap-2 p-2 text-sm text-slate-400 border-b border-slate-700 animate-pulse">
                    <SpinnerIcon />
                    <span>Processing files...</span>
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
                <IconButton title={fileButtonTitle} onClick={() => fileInputRef.current?.click()} disabled={isProcessingFiles}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M15.621 4.379a2.25 2.25 0 01.022 3.165l-5.25 5.25a.75.75 0 01-1.06-1.06l5.25-5.25a.75.75 0 00-1.06-1.06l-5.25 5.25a2.25 2.25 0 003.182 3.182l5.25-5.25a.75.75 0 011.06 1.06l-5.25 5.25a3.75 3.75 0 11-5.303-5.303l5.25-5.25a.75.75 0 001.06-1.06z" clipRule="evenodd" />
                    </svg>
                </IconButton>
                 <IconButton title={folderButtonTitle} onClick={() => folderInputRef.current?.click()} disabled={archiveToolsDisabled}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    </svg>
                </IconButton>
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
             <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
            />
             <input
                type="file"
                ref={folderInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
                webkitdirectory=""
            />
             <style>{`
                @keyframes fadeInUp { 
                    from { opacity: 0; transform: translateY(10px); } 
                    to { opacity: 1; transform: translateY(0); } 
                }
            `}</style>
        </div>
    );
};