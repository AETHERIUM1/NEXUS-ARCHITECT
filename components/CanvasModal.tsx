import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile } from '../types';

interface CanvasModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CanvasModal: React.FC<CanvasModalProps> = ({ isOpen, onClose }) => {
    const { setPromptFiles } = useContext(AppContext);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [brushSize, setBrushSize] = useState(5);
    const [brushColor, setBrushColor] = useState('#FFFFFF');

    useEffect(() => {
        if (isOpen && canvasRef.current) {
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            if (context) {
                context.lineCap = 'round';
                context.lineJoin = 'round';
                context.strokeStyle = brushColor;
                context.lineWidth = brushSize;
                contextRef.current = context;
            }
        }
    }, [isOpen]);

    useEffect(() => {
        if (contextRef.current) {
            contextRef.current.lineWidth = brushSize;
        }
    }, [brushSize]);
    
    useEffect(() => {
        if (contextRef.current) {
            contextRef.current.strokeStyle = brushColor;
        }
    }, [brushColor]);

    const startDrawing = ({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
        const { offsetX, offsetY } = nativeEvent;
        contextRef.current?.beginPath();
        contextRef.current?.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const finishDrawing = () => {
        contextRef.current?.closePath();
        setIsDrawing(false);
    };

    const draw = ({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = nativeEvent;
        contextRef.current?.lineTo(offsetX, offsetY);
        contextRef.current?.stroke();
    };
    
    const clearCanvas = () => {
        if (canvasRef.current && contextRef.current) {
            contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        }
    };
    
    const handleAttach = () => {
        if (canvasRef.current) {
            const dataUrl = canvasRef.current.toDataURL('image/png');
            const newFile: UploadedFile = {
                name: `drawing-${Date.now()}.png`,
                type: 'image/png',
                size: dataUrl.length,
                data: dataUrl,
            };
            setPromptFiles(prev => [...prev, newFile]);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-4xl flex flex-col items-center gap-4" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-cyan-400">Interactive Canvas</h2>
                <div className="w-full flex items-center justify-center gap-4 bg-slate-800/50 p-2 rounded-md">
                    <label className="text-sm">Color:</label>
                    <button onClick={() => setBrushColor('#FFFFFF')} className={`w-6 h-6 rounded-full border-2 ${brushColor === '#FFFFFF' ? 'border-cyan-400' : 'border-slate-500'}`} style={{backgroundColor: 'white'}} />
                    <button onClick={() => setBrushColor('#000000')} className={`w-6 h-6 rounded-full border-2 ${brushColor === '#000000' ? 'border-cyan-400' : 'border-slate-500'}`} style={{backgroundColor: 'black'}} />
                    <label className="text-sm ml-4">Size: {brushSize}</label>
                    <input type="range" min="1" max="50" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} className="w-48"/>
                    <button onClick={clearCanvas} className="ml-auto bg-slate-600 hover:bg-slate-500 text-white text-sm font-bold py-1 px-3 rounded-md transition-colors">Clear</button>
                </div>
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseUp={finishDrawing}
                    onMouseOut={finishDrawing}
                    onMouseMove={draw}
                    width={700}
                    height={450}
                    className="bg-black rounded-lg cursor-crosshair"
                />
                <div className="flex items-center gap-4">
                     <button onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-6 rounded-md transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleAttach} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors">
                        Attach Drawing
                    </button>
                </div>
            </div>
        </div>
    );
};