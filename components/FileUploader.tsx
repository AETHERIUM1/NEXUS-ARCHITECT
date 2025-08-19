import React, { useState, useRef, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile } from '../types';
import { fileToDataURL } from '../utils/fileUtils';
import { decompressArchive } from '../utils/archiveUtils';

const ToolGridButton: React.FC<{ title: string; onClick?: () => void; children: React.ReactNode; isActive?: boolean; disabled?: boolean; }> = ({ title, onClick, children, isActive = false, disabled = false }) => {
    const activeClasses = isActive ? 'bg-cyan-600/30 text-cyan-300' : 'bg-slate-700/50 hover:bg-slate-600/80';
    return (
        <button
            title={title}
            onClick={onClick}
            disabled={disabled}
            className={`p-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${activeClasses} flex flex-col items-center justify-center text-xs h-20 w-20 text-center space-y-1`}
        >
            {children}
            <span>{title}</span>
        </button>
    );
};


export const FileUploader: React.FC = () => {
    const {
        setPromptFiles,
        setDataWeaverModalOpen,
        setIsProcessingFiles,
        isProcessingFiles,
        isArchiveLibReady,
        setCameraModalOpen,
        setCanvasModalOpen,
        isImageGenerationMode, setIsImageGenerationMode,
        isDeepThoughtMode, setIsDeepThoughtMode,
        activeSearchMode, setActiveSearchMode,
        isStudyMode, setIsStudyMode,
        promptFiles,
    } = useContext(AppContext);

    const [isPopoverOpen, setPopoverOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const folderInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node) &&
                buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
                setPopoverOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setIsProcessingFiles(true);
        try {
            const newFiles: UploadedFile[] = [];
            for (const file of Array.from(files)) {
                const fileName = file.name.toLowerCase();
                if (fileName.endsWith('.zip') || fileName.endsWith('.rar')) {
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
    
    const handleScreenshot = async () => {
        try {
            const stream = await (navigator.mediaDevices as any).getDisplayMedia({ video: true });
            const video = document.createElement('video');
            video.srcObject = stream;
            video.onloadedmetadata = () => {
                video.play();
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                    const dataUrl = canvas.toDataURL('image/png');
                    stream.getTracks().forEach((track: any) => track.stop());

                    const newFile: UploadedFile = {
                        name: `screenshot-${Date.now()}.png`,
                        type: 'image/png',
                        size: dataUrl.length,
                        data: dataUrl,
                    };
                    setPromptFiles(prev => [...prev, newFile]);
                }
            };
        } catch (err: any) {
            console.error("Error taking screenshot:", err);
            let alertMessage = "Could not take screenshot. Please ensure you have granted permission.";
            if (err.name === 'NotAllowedError') {
                alertMessage = "Screenshot permission was denied. Please allow screen sharing to use this feature.";
            } else if (err.name === 'SecurityError') {
                alertMessage = "Could not take screenshot due to a security policy on your browser or device. This feature might be disabled by your administrator.";
            }
            alert(alertMessage);
        }
    };

    const handleSearchMode = (mode: 'webSearch' | 'deepResearch') => {
        setActiveSearchMode(prev => prev === mode ? 'none' : mode);
    };

    const archiveToolsDisabled = isProcessingFiles || !isArchiveLibReady;
    const fileButtonTitle = !isArchiveLibReady ? "Initializing..." : "Upload File";
    const folderButtonTitle = !isArchiveLibReady ? "Initializing..." : "Upload Folder";

    const closePopover = () => setPopoverOpen(false);

    return (
        <div className="relative">
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setPopoverOpen(prev => !prev)}
                title="Tools & Attachments"
                className={`p-2 rounded-full text-slate-400 bg-slate-700 hover:bg-slate-600 transition-all duration-300 ${isPopoverOpen ? 'rotate-45 bg-cyan-700 text-white' : ''}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
            </button>
            {isPopoverOpen && (
                <div ref={popoverRef} className="absolute bottom-full left-0 mb-3 w-[284px] bg-slate-800/90 backdrop-blur-md border border-slate-700 rounded-lg shadow-2xl p-4 z-20 animate-[fadeInUp_0.2s_ease-out]">
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Capture</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <ToolGridButton title={fileButtonTitle} onClick={() => { fileInputRef.current?.click(); closePopover(); }} disabled={archiveToolsDisabled}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg></ToolGridButton>
                                <ToolGridButton title={folderButtonTitle} onClick={() => { folderInputRef.current?.click(); closePopover(); }} disabled={archiveToolsDisabled}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg></ToolGridButton>
                                <ToolGridButton title="Screenshot" onClick={() => { handleScreenshot(); closePopover(); }} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg></ToolGridButton>
                                <ToolGridButton title="Camera" onClick={() => { setCameraModalOpen(true); closePopover(); }} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg></ToolGridButton>
                                <ToolGridButton title="Canvas" onClick={() => { setCanvasModalOpen(true); closePopover(); }} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3 16.828V21h4.172l14-14.188z"/><path d="m15 5 6 6"/></svg></ToolGridButton>
                                <ToolGridButton title="Data Weaver" onClick={() => { setDataWeaverModalOpen(true); closePopover(); }} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="m10 14-2 2 2 2" /><path d="m14 18 2-2-2-2" /></svg></ToolGridButton>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">AI Modes</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <ToolGridButton title="Image" onClick={() => setIsImageGenerationMode(!isImageGenerationMode)} isActive={isImageGenerationMode} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6c-3.1 3.1-8.1 3.1-11.2 0l-2.6-2.6a2.4 2.4 0 0 1 0-3.4l9-9Z"/><path d="m18 11 2-2"/><path d="m12.5 5.5 2-2"/><path d="m5 13 2-2"/><path d="m11 19 2-2"/></svg></ToolGridButton>
                                <ToolGridButton title="Think+" onClick={() => setIsDeepThoughtMode(!isDeepThoughtMode)} isActive={isDeepThoughtMode} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg></ToolGridButton>
                                <ToolGridButton title="Study" onClick={() => setIsStudyMode(!isStudyMode)} isActive={isStudyMode} disabled={promptFiles.length === 0 || isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg></ToolGridButton>
                            </div>
                        </div>
                        <div>
                             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Search</h4>
                             <div className="grid grid-cols-3 gap-2">
                                <ToolGridButton title="Web" onClick={() => handleSearchMode('webSearch')} isActive={activeSearchMode === 'webSearch'} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg></ToolGridButton>
                                <ToolGridButton title="Research" onClick={() => handleSearchMode('deepResearch')} isActive={activeSearchMode === 'deepResearch'} disabled={isProcessingFiles}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="m13.25 16.25-1.5-1.5"/></svg></ToolGridButton>
                             </div>
                        </div>
                    </div>
                </div>
            )}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
                accept=".zip,.rar,.txt,.html,.css,.js,.json,.xml,.md,.csv,.png,.jpg,.jpeg,.webp,.gif,.svg,.heic,.heif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.py,.java,.c,.cpp,.h,.cs,.go,.rb,.php,.sh,.ts,.tsx,.jsx,.sql,audio/*,video/*,image/*"
            />
             <input
                type="file"
                ref={folderInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
                webkitdirectory=""
            />
        </div>
    );
};
