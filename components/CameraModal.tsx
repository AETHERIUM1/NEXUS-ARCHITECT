import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile } from '../types';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose }) => {
    const { setPromptFiles } = useContext(AppContext);
    const [error, setError] = useState<string | null>(null);
    const [isStreaming, setIsStreaming] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const cleanupStream = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
            setIsStreaming(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            const startStream = async () => {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                    streamRef.current = stream;
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                    setIsStreaming(true);
                    setError(null);
                } catch (err: any) {
                    console.error("Error accessing camera:", err);
                    let errorMessage = "Could not access camera. Please check your setup.";
                    if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                        errorMessage = "No camera found on your device. Please ensure a camera is connected and enabled.";
                    } else if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                        errorMessage = "Camera access was denied. Please grant permission in your browser and system settings.";
                    } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
                        errorMessage = "Your camera is currently in use by another application or has a hardware issue.";
                    } else if (err.name === 'AbortError') {
                        errorMessage = "Camera access was aborted. This might happen if another device request was made before this one completed.";
                    }
                    setError(errorMessage);
                    setIsStreaming(false);
                }
            };
            startStream();
        } else {
            cleanupStream();
        }

        return cleanupStream;
    }, [isOpen]);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current && isStreaming) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/png');
                
                const newFile: UploadedFile = {
                    name: `photo-${Date.now()}.png`,
                    type: 'image/png',
                    size: dataUrl.length,
                    data: dataUrl,
                };
                setPromptFiles(prev => [...prev, newFile]);
                onClose();
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-2xl flex flex-col items-center gap-4" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-cyan-400">Take Photo</h2>
                <div className="w-full aspect-video bg-black rounded-lg overflow-hidden relative">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                     {!isStreaming && (
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                            {error ? <p className="p-4 text-center text-red-400">{error}</p> : "Starting camera..."}
                        </div>
                    )}
                </div>
                <canvas ref={canvasRef} className="hidden" />
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-6 rounded-md transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleCapture} disabled={!isStreaming} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-full transition-colors disabled:bg-slate-700 flex items-center justify-center w-16 h-16 border-4 border-slate-800">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};