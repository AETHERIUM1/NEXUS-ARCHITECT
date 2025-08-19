import React from 'react';

interface LocalAIHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const localServices = [
    { name: "Ollama LLM Server", status: "ONLINE", detail: "Serving LLaMA-3, Mistral" },
    { name: "ChromaDB Vector Store", status: "ONLINE", detail: "5.2M vectors indexed" },
    { name: "Coqui STT/TTS", status: "ONLINE", detail: "Real-time voice processing" },
    { name: "Stable Diffusion API", status: "IDLE", detail: "Awaiting image generation tasks" },
    { name: "n8n Workflow Engine", status: "ONLINE", detail: "15 active automations" },
    { name: "SearXNG Meta-Search", status: "ONLINE", detail: "Privacy-first web search" },
];

const StatusBadge = ({ status }: { status: string }) => {
    let colorClasses = '';
    switch (status) {
        case 'ONLINE': colorClasses = 'bg-green-500/20 text-green-300'; break;
        case 'IDLE': colorClasses = 'bg-cyan-500/20 text-cyan-300'; break;
        case 'OFFLINE': colorClasses = 'bg-red-500/20 text-red-300'; break;
        default: colorClasses = 'bg-slate-600/50 text-slate-400';
    }
    return <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${colorClasses}`}>{status}</span>;
};


export const LocalAIHubModal: React.FC<LocalAIHubModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full max-w-4xl flex flex-col" style={{height: '90vh', maxHeight: '800px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <span className="text-2xl">💻</span> Local AI Hub
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="flex-grow overflow-y-auto p-8">
                    <p className="text-slate-400 mb-6 text-sm">Monitor and manage your sovereign, self-hosted AI services. All processing occurs on-device for absolute privacy.</p>
                    <div className="space-y-4">
                        {localServices.map(service => (
                            <div key={service.name} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-center justify-between">
                                <div>
                                    <p className="font-semibold text-white">{service.name}</p>
                                    <p className="text-xs text-slate-400">{service.detail}</p>
                                </div>
                                <StatusBadge status={service.status} />
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="p-4 bg-slate-900/80 border-t border-slate-800 text-center text-xs text-slate-400 font-mono flex-shrink-0">
                    <p>SOVEREIGN ENCLAVE OPERATIONAL. DATA INTEGRITY ASSURED.</p>
                </div>
            </div>
        </div>
    );
};
