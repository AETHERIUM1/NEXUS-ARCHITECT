import React from 'react';

interface WorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkspaceModal: React.FC<WorkspaceModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full max-w-4xl flex flex-col" style={{height: '90vh', maxHeight: '800px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <span className="text-2xl">📂</span> Shared Workspace
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="flex-grow overflow-y-auto p-8">
                    <p className="text-slate-400 mb-6 text-sm">Manage collaborative projects and tasks. All data is end-to-end encrypted and shared only within the team.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                            <h4 className="font-bold text-lg text-cyan-400 mb-2">Project: Reality Synthesis</h4>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-cyan-500" /> <span>Architect quantum backend</span></li>
                                <li className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-cyan-500" /> <span>Design UI/UX for v5.0</span></li>
                                <li className="flex items-center gap-2"><input type="checkbox" className="accent-cyan-500" /> <span>Deploy to alternate dimension</span></li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                            <h4 className="font-bold text-lg text-cyan-400 mb-2">Project: Market Dominance</h4>
                             <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-cyan-500" /> <span>Analyze competitor strategies</span></li>
                                <li className="flex items-center gap-2"><input type="checkbox" className="accent-cyan-500" /> <span>Generate Q4 marketing campaign</span></li>
                                <li className="flex items-center gap-2"><input type="checkbox" className="accent-cyan-500" /> <span>Automate sales outreach</span></li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:bg-slate-700/50 hover:text-white cursor-pointer transition-colors">
                            <span>+ New Project</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
