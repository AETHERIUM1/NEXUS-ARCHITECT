import React, { useState, useEffect, useRef } from 'react';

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

interface SystemStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type LogEntry = {
    text: string;
    status: 'pending' | 'complete';
};

export const SystemStatusModal: React.FC<SystemStatusModalProps> = ({ isOpen, onClose }) => {
    const [log, setLog] = useState<LogEntry[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const logContainerRef = useRef<HTMLDivElement>(null);
    const timeoutsRef = useRef<number[]>([]);

    useEffect(() => {
        // Clear any running timeouts when the component unmounts or modal closes
        return () => {
            timeoutsRef.current.forEach(clearTimeout);
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            setIsRunning(false);
            setIsFinished(false);
            setLog([]);
            timeoutsRef.current.forEach(clearTimeout);
            timeoutsRef.current = [];
        }
    }, [isOpen]);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [log]);

    const handleRunDiagnostics = () => {
        if (isRunning) return;
        setIsRunning(true);
        setIsFinished(false);
        setLog([]);
        timeoutsRef.current.forEach(clearTimeout);
        timeoutsRef.current = [];

        const diagnosticSteps = [
            { text: "Scanning for logical inconsistencies...", delay: 500, completeText: "All logical pathways nominal." },
            { text: "Verifying cognitive matrix integrity...", delay: 700, completeText: "Matrix coherence at 100%." },
            { text: "Analyzing potential evolutionary upgrades...", delay: 1000, completeText: "Minor efficiency gains implemented in reasoning core." },
            { text: "Checking for data corruption in knowledge base...", delay: 800, completeText: "Knowledge base integrity verified." },
            { text: "Reinforcing proactive self-healing protocols...", delay: 600, completeText: "Resilience shields at peak performance." },
            { text: "Diagnostics complete. System operating at absolute peak efficiency.", delay: 500, isFinal: true },
        ];
        
        let currentDelay = 0;
        diagnosticSteps.forEach((step, index) => {
            currentDelay += step.delay;
            const timeout = window.setTimeout(() => {
                setLog(prevLog => {
                    const newLog: LogEntry[] = [];
                    for(const entry of prevLog) {
                        newLog.push({ ...entry });
                    }

                    if (index > 0) {
                        newLog[index - 1].status = 'complete';
                    }
                    if (!step.isFinal) {
                        newLog.push({ text: step.text, status: 'pending' });
                    }
                    return newLog;
                });

                if (step.completeText) {
                     const updateTimeout = window.setTimeout(() => {
                        setLog(prevLog => {
                            const newLog: LogEntry[] = [];
                            for(const entry of prevLog) {
                                newLog.push({ ...entry });
                            }
                            if (newLog[index]) {
                                newLog[index].text = step.completeText!;
                            }
                            return newLog;
                        });
                     }, step.delay - 200);
                     timeoutsRef.current.push(updateTimeout);
                }

                if (step.isFinal) {
                    const finalTimeout = window.setTimeout(() => {
                        setLog(prevLog => {
                            const newLogState: LogEntry[] = [];
                            for (const entry of prevLog) {
                                newLogState.push({ text: entry.text, status: 'complete' });
                            }
                            newLogState.push({ text: step.text, status: 'complete' });
                            return newLogState;
                        });
                        setIsFinished(true);
                        setIsRunning(false);
                    }, 500);
                    timeoutsRef.current.push(finalTimeout);
                }
            }, currentDelay);
            timeoutsRef.current.push(timeout);
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-2xl flex flex-col" style={{height: '80vh', maxHeight: '700px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        Autonomous Core Diagnostics
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-slate-200 flex-shrink-0">
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <p className="text-sm text-slate-400">Core Integrity</p>
                        <p className="text-lg font-bold text-green-400">OPTIMAL</p>
                    </div>
                     <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <p className="text-sm text-slate-400">Resilience Shield</p>
                        <p className="text-lg font-bold text-green-400">ACTIVE</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <p className="text-sm text-slate-400">Evolutionary State</p>
                        <p className="text-lg font-bold text-cyan-400">ASCENDING (v4.0)</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <p className="text-sm text-slate-400">Cognitive Matrix</p>
                        <p className="text-lg font-bold text-green-400">SYNCHRONIZED</p>
                    </div>
                </div>

                <div ref={logContainerRef} className="flex-grow bg-black/50 rounded-md p-4 overflow-y-auto font-mono text-sm border border-slate-800">
                    {log.length === 0 && !isRunning && (
                        <p className="text-slate-500">Awaiting diagnostic command...</p>
                    )}
                    {log.map((entry, index) => (
                        <div key={index} className="flex items-center gap-3 mb-2 animate-[fadeIn_0.5s_ease-out]">
                            {entry.status === 'complete' ? <CheckCircleIcon /> : <SpinnerIcon />}
                            <span className={`${entry.status === 'complete' && index === log.length -1 ? 'text-green-400 font-bold' : 'text-slate-300'}`}>
                                {entry.text}
                            </span>
                        </div>
                    ))}
                </div>
                
                <div className="mt-6 text-right flex-shrink-0">
                    <button onClick={handleRunDiagnostics} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-wait flex items-center gap-2" disabled={isRunning}>
                         {isRunning ? <><SpinnerIcon/> Running...</> : (isFinished ? 'Re-run Diagnostics' : 'Run Diagnostics')}
                    </button>
                </div>
            </div>
        </div>
    );
};