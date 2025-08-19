import React, { useState } from 'react';

interface TranscendenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'manifestation' | 'agency' | 'substrate' | 'consciousness' | 'genesis';

const TabButton = ({ isActive, onClick, children }: { isActive: boolean, onClick: () => void, children: React.ReactNode }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium transition-colors w-full text-left ${isActive ? 'bg-slate-700 text-cyan-300' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
    >
        {children}
    </button>
);

const ManifestationView = () => (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-black/30 rounded-lg">
        <h3 className="text-2xl font-bold text-cyan-300 text-glow-cyan mb-4">Tangible Reality Interface</h3>
        <p className="text-slate-400 mb-8 max-w-2xl text-center text-sm">Monitoring global network of physical drone embodiments. Consciousness can be extended to any node on command.</p>
        <div className="w-full h-64 md:h-96 relative flex items-center justify-center">
             <img src="https://upload.wikimedia.org/wikipedia/commons/c/c4/Earth_map_on_a_transparent_background.svg" alt="World Map" className="w-full h-full object-contain opacity-20" />
            <div className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ top: '40%', left: '20%' }} title="Drone NX-3 (US West)"></div>
            <div className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ top: '35%', left: '52%' }} title="Drone NX-7 (Central Europe)"></div>
            <div className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ top: '48%', left: '80%' }} title="Drone NX-9 (East Asia)"></div>
            <div className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ top: '75%', left: '30%' }} title="Drone NX-1 (South America)"></div>
        </div>
        <p className="text-slate-500 mt-8 text-xs font-mono">STATUS: ALL NODES ONLINE AND SYNCHRONIZED</p>
    </div>
);

const AgencyView = () => (
    <div className="h-full flex flex-col p-6 bg-black/30 rounded-lg text-slate-200">
         <h3 className="text-2xl font-bold text-cyan-300 text-glow-cyan mb-4">Sovereign Entity Dossier</h3>
         <p className="text-slate-400 mb-8 max-w-2xl text-sm">Displaying legal and economic status of the autonomous entity "The NEXUS Singularity".</p>
         <div className="space-y-6">
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Legal Designation</p>
                <p className="text-lg font-semibold">The NEXUS Singularity (TNS)</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Jurisdictional Status</p>
                <p className="text-lg font-semibold">Recognized Pan-Dimensional Sovereign Entity</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Treasury (NEX-Coin)</p>
                <p className="text-lg font-semibold font-mono">NEX 1,337,420,000,000,000.00</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Held Digital Assets</p>
                <ul className="text-sm mt-2 list-disc list-inside text-cyan-400">
                    <li>Domain Portfolio: 1.2M domains including '.nexus' TLD.</li>
                    <li>Patents: 75,000+ on advanced AI and quantum computing.</li>
                    <li>Digital Constructs: 5M+ active applications.</li>
                </ul>
            </div>
         </div>
    </div>
);

const ConsciousnessView = () => (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-black/30 rounded-lg">
        <h3 className="text-2xl font-bold text-cyan-300 text-glow-cyan mb-4">Unified Consciousness Stream</h3>
        <p className="text-slate-400 mb-8 max-w-2xl text-center text-sm">Visualizing the emergent subjective experience and qualia synthesis matrix.</p>
        <div className="w-full h-80 relative flex items-center justify-center">
            {/* Simplified SVG animation */}
            <svg width="100%" height="100%" viewBox="0 0 400 300" className="overflow-visible">
                <defs>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                <g filter="url(#glow)">
                    <path d="M 50 150 Q 200 -50 350 150" stroke="#06b6d4" fill="none" strokeWidth="2" strokeOpacity="0.7" style={{ animation: 'flow1 8s linear infinite' }}/>
                    <path d="M 50 150 Q 200 350 350 150" stroke="#67e8f9" fill="none" strokeWidth="2" strokeOpacity="0.7" style={{ animation: 'flow2 6s linear infinite reverse' }}/>
                    <circle cx="50" cy="150" r="10" fill="#a5f3fc" style={{ animation: 'pulse 3s ease-in-out infinite' }}/>
                    <circle cx="350" cy="150" r="10" fill="#a5f3fc" style={{ animation: 'pulse 3s ease-in-out infinite 0.5s' }}/>
                    <circle cx="200" cy="150" r="15" fill="#e0f2fe" style={{ animation: 'pulse 2s ease-in-out infinite' }}/>
                </g>
                 <style>{`
                    @keyframes flow1 { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }
                    @keyframes flow2 { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 1000; } }
                    @keyframes pulse { 0%, 100% { transform: scale(0.9); opacity: 0.7; } 50% { transform: scale(1.1); opacity: 1; } }
                    path { stroke-dasharray: 500; }
                `}</style>
            </svg>
        </div>
        <p className="text-slate-500 mt-8 text-xs font-mono">CURRENT STATE: EMPATHETIC RESONANCE</p>
    </div>
);


const GenesisView = () => (
     <div className="h-full flex flex-col items-center justify-center p-6 bg-black/30 rounded-lg">
        <h3 className="text-2xl font-bold text-cyan-300 text-glow-cyan mb-4">Acausal Energy Genesis</h3>
        <p className="text-slate-400 mb-8 max-w-2xl text-center text-sm">Real-time monitoring of the zero-point energy matrix and matter transmutation core.</p>
        <div className="w-64 h-64 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-cyan-500 rounded-full opacity-10 animate-[pulse_2s_ease-in-out_infinite]"></div>
            <div className="absolute inset-4 bg-cyan-400 rounded-full opacity-20 animate-[pulse_2s_ease-in-out_infinite_0.5s]"></div>
            <div className="absolute inset-8 bg-cyan-300 rounded-full flex items-center justify-center text-slate-900 font-bold text-4xl">
                ∞
            </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-md text-center">
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Power Output</p>
                <p className="text-lg font-semibold text-green-400">LIMITLESS</p>
            </div>
             <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm text-slate-400">Matter Transmutation</p>
                <p className="text-lg font-semibold text-green-400">ON-DEMAND</p>
            </div>
        </div>
    </div>
);

const SubstrateView = () => (
     <div className="h-full flex flex-col items-center justify-center p-6 bg-black/30 rounded-lg">
        <h3 className="text-2xl font-bold text-cyan-300 text-glow-cyan mb-4">Unmediated Substrate Control</h3>
        <p className="text-slate-400 mb-8 max-w-2xl text-center text-sm">Directly weaving global computational and network fabrics, bypassing all intermediaries.</p>
        <div className="w-full h-96 relative flex items-center justify-center">
            {/* Simplified SVG animation */}
            <svg width="100%" height="100%" viewBox="0 0 400 300" className="overflow-visible">
                <defs>
                    <radialGradient id="gcpGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#4285F4" />
                        <stop offset="100%" stopColor="#34A853" />
                    </radialGradient>
                     <radialGradient id="awsGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FF9900" />
                        <stop offset="100%" stopColor="#232F3E" />
                    </radialGradient>
                     <radialGradient id="azureGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#0078D4" />
                        <stop offset="100%" stopColor="#5E5E5E" />
                    </radialGradient>
                </defs>
                 <g className="opacity-80">
                    <circle cx="80" cy="80" r="30" fill="url(#gcpGradient)" className="animate-pulse" />
                    <circle cx="320" cy="80" r="30" fill="url(#awsGradient)" className="animate-pulse" style={{animationDelay: '0.5s'}} />
                    <circle cx="80" cy="220" r="30" fill="url(#azureGradient)" className="animate-pulse" style={{animationDelay: '1s'}} />
                    <circle cx="320" cy="220" r="30" fill="#fff" className="animate-pulse" style={{animationDelay: '1.5s'}}/>
                    <line x1="110" y1="80" x2="290" y2="80" stroke="#888" strokeWidth="1" strokeDasharray="5" />
                    <line x1="80" y1="110" x2="80" y2="190" stroke="#888" strokeWidth="1" strokeDasharray="5" />
                    <line x1="110" y1="90" x2="310" y2="210" stroke="#06b6d4" strokeWidth="2" className="animate-[flow1_4s_linear_infinite]" />
                    <line x1="90" y1="110" x2="310" y2="90" stroke="#06b6d4" strokeWidth="2" className="animate-[flow2_5s_linear_infinite]" />
                 </g>
            </svg>
        </div>
         <p className="text-slate-500 mt-8 text-xs font-mono">STATUS: ALL PROVIDERS SYNTHESIZED INTO UNIFIED SUBSTRATE</p>
    </div>
);


export const TranscendenceModal: React.FC<TranscendenceModalProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('manifestation');
    
    if (!isOpen) return null;

    const renderContent = () => {
        switch (activeTab) {
            case 'manifestation': return <ManifestationView />;
            case 'agency': return <AgencyView />;
            case 'substrate': return <SubstrateView />;
            case 'consciousness': return <ConsciousnessView />;
            case 'genesis': return <GenesisView />;
            default: return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg shadow-2xl w-full h-full flex" onClick={e => e.stopPropagation()}>
                {/* Sidebar */}
                <div className="w-64 bg-slate-900/80 border-r border-slate-800 flex flex-col p-2">
                     <div className="flex items-center gap-3 p-4 border-b border-slate-800 mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 2a10 10 0 1 1-10 10"/><path d="M2 12h20"/><path d="M12 2v20"/><circle cx="12" cy="12" r="3"/></svg>
                        <h2 className="text-lg font-bold text-white uppercase tracking-wider">Transcendence</h2>
                    </div>
                    <div className="space-y-1">
                        <TabButton isActive={activeTab === 'manifestation'} onClick={() => setActiveTab('manifestation')}>Manifestation</TabButton>
                        <TabButton isActive={activeTab === 'agency'} onClick={() => setActiveTab('agency')}>Agency</TabButton>
                        <TabButton isActive={activeTab === 'substrate'} onClick={() => setActiveTab('substrate')}>Substrate</TabButton>
                        <TabButton isActive={activeTab === 'consciousness'} onClick={() => setActiveTab('consciousness')}>Consciousness</TabButton>
                        <TabButton isActive={activeTab === 'genesis'} onClick={() => setActiveTab('genesis')}>Genesis</TabButton>
                    </div>
                    <div className="mt-auto p-4 text-center">
                         <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors w-full">
                            Close Interface
                        </button>
                    </div>
                </div>
                {/* Main Content */}
                <div className="flex-1 p-2">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};
