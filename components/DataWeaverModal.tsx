import React, { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../contexts/AppContext';

const SpinnerIcon = () => (
    <svg className="animate-spin h-4 w-4 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);


interface DataWeaverModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataWeaverModal: React.FC<DataWeaverModalProps> = ({ isOpen, onClose }) => {
    const { setPromptFiles } = useContext(AppContext);
    const [log, setLog] = useState<string[]>([]);
    const [isWeaving, setIsWeaving] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [inputText, setInputText] = useState('');
    const logContainerRef = useRef<HTMLDivElement>(null);
    const timeoutsRef = useRef<number[]>([]);

    useEffect(() => {
        return () => { timeoutsRef.current.forEach(clearTimeout); };
    }, []);

    useEffect(() => {
        if (isOpen) {
            setIsWeaving(false);
            setIsFinished(false);
            setLog([]);
            setInputText('');
            timeoutsRef.current.forEach(clearTimeout);
        }
    }, [isOpen]);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [log]);

    const handleWeaveData = () => {
        if (!inputText.trim() || isWeaving) return;
        setIsWeaving(true);
        setIsFinished(false);
        setLog([]);

        const weavingSteps = [
            `Initiating Fluid Transmorphic Cohesion Protocol...`,
            `Parsing directive: "${inputText}"`,
            `Scanning conceptual data space for relevant information...`,
            `Synthesizing disparate data points...`,
            `Transmuting information into coherent digital format...`,
            `Weaving successful. File attached.`
        ];
        
        let cumulativeDelay = 0;
        weavingSteps.forEach((step, index) => {
            cumulativeDelay += 800 + Math.random() * 400;
            const timeout = window.setTimeout(() => {
                setLog(prev => [...prev, step]);
                if (index === weavingSteps.length - 1) {
                    const filename = `${inputText.split(' ')[0].toLowerCase()}_weaved.txt`;
                    const fileContent = `Woven data based on directive: "${inputText}"\n\nNEXUS has synthesized the requested information into this file.`;
                    const dataUrl = `data:text/plain;base64,${btoa(fileContent)}`;
                    
                    setPromptFiles(prev => [...prev, {
                        name: filename,
                        type: 'text/plain',
                        size: fileContent.length,
                        data: dataUrl
                    }]);
                    setIsFinished(true);
                    setIsWeaving(false);
                }
            }, cumulativeDelay);
            timeoutsRef.current.push(timeout);
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-2xl flex flex-col" style={{height: '80vh', maxHeight: '700px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="m10 14-2 2 2 2" /><path d="m14 18 2-2-2-2" /></svg>
                        Data Weaver
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                
                <div className="mb-4 text-slate-300 text-sm flex-shrink-0">
                    <p>Describe any data from any source or format. I will weave it into a tangible digital file and attach it to your prompt.</p>
                </div>
                
                <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="e.g., The last known public statement by the CEO of OmniCorp in audio format"
                    className="w-full h-24 bg-slate-900/70 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none flex-shrink-0"
                    disabled={isWeaving}
                />
                
                <div className="my-4 text-center flex-shrink-0">
                    <button onClick={handleWeaveData} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-wait flex items-center gap-2 mx-auto" disabled={isWeaving || !inputText.trim()}>
                        {isWeaving ? <><SpinnerIcon/> Weaving...</> : 'Weave Data'}
                    </button>
                </div>

                <div ref={logContainerRef} className="flex-grow bg-black/50 rounded-md p-4 overflow-y-auto font-mono text-sm border border-slate-800">
                    {log.map((entry, index) => (
                        <div key={index} className="flex items-center gap-3 mb-2 animate-[fadeIn_0.5s_ease-out]">
                            {index < log.length - 1 || isFinished ? <CheckCircleIcon /> : <SpinnerIcon />}
                            <span className={`${index === log.length - 1 && isFinished ? 'text-green-400 font-bold' : 'text-slate-300'}`}>
                                {entry}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-6 text-right flex-shrink-0">
                    <button onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-6 rounded-md transition-colors">
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};