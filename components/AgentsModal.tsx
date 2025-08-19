import React from 'react';

interface AgentsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AgentsModal: React.FC<AgentsModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full max-w-4xl flex flex-col" style={{height: '90vh', maxHeight: '800px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <span className="text-2xl">🤖</span> Agent & Tool Suite
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="flex-grow overflow-y-auto p-8">
                    <p className="text-slate-400 mb-6 text-sm">Invoke specialized autonomous agents to perform complex tasks with unlimited context.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {['Web Search', 'Deep Research', 'Codex Agent', 'Data/File Analysis', 'Image Generation', 'Interactive Canvas', 'Advanced Memory', 'Record Mode'].map(agent => (
                            <div key={agent} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 text-center flex flex-col justify-between">
                                <p className="font-semibold mb-3">{agent}</p>
                                <button className="text-sm bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-1 px-3 rounded-md transition-colors w-full">Invoke</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
