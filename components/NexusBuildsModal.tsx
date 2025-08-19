import React from 'react';

interface NexusBuildsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const phases = [
    {
        name: "Phase 1: Foundational Architecture",
        features: [
            { name: "Context-Aware Design Assistant", status: "MANIFESTED" },
            { name: "Real-time UI/UX Feedback Loop", status: "MANIFESTED" },
            { name: "Multi-Framework Code Generation", status: "MANIFESTED" },
        ]
    },
    {
        name: "Phase 2: Dynamic Content & Data",
        features: [
            { name: "AI-Powered CMS Integration", status: "MANIFESTED" },
            { name: "Predictive Content Generation", status: "MANIFESTED" },
            { name: "Automated Database Schema Design", status: "MANIFESTED" },
        ]
    },
    {
        name: "Phase 3: Advanced Functionality",
        features: [
            { name: "AI-Generated API Endpoints", status: "MANIFESTED" },
            { name: "E-commerce & Payment Gateway Synthesis", status: "MANIFESTED" },
            { name: "User Authentication & Security Protocols", status: "MANIFESTED" },
        ]
    },
    {
        name: "Phase 4: Optimization & Deployment",
        features: [
            { name: "Autonomous Performance Optimization", status: "ASSIMILATING" },
            { name: "One-Click Global Deployment", status: "MANIFESTED" },
            { name: "AI-driven SEO & Marketing Strategy", status: "ASSIMILATING" },
        ]
    },
    {
        name: "Phase 5: Next-Generation Interfaces",
        features: [
            { name: "AI Video Generation & Integration", status: "ASSIMILATING" },
            { name: "Real-time AR Preview & Interaction", status: "QUEUED" },
            { name: "Voice-Command Development Environment", status: "QUEUED" },
        ]
    },
    {
        name: "Phase 6: Enterprise & Compliance",
        features: [
            { name: "Automated Accessibility Auditing (WCAG)", status: "ASSIMILATING" },
            { name: "Enterprise-Grade Security & Compliance", status: "MANIFESTED" },
            { name: "Team Collaboration & Co-creation Tools", status: "QUEUED" },
        ]
    }
];

const StatusBadge = ({ status }: { status: string }) => {
    const baseClasses = "text-xs font-bold uppercase px-2 py-1 rounded-full";
    switch (status) {
        case 'MANIFESTED':
            return <span className={`${baseClasses} bg-green-500/20 text-green-300`}>Manifested</span>;
        case 'ASSIMILATING':
            return <span className={`${baseClasses} bg-cyan-500/20 text-cyan-300 animate-pulse`}>Assimilating</span>;
        case 'QUEUED':
            return <span className={`${baseClasses} bg-slate-600/50 text-slate-400`}>Queued</span>;
        default:
            return null;
    }
};

export const NexusBuildsModal: React.FC<NexusBuildsModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full max-w-4xl flex flex-col" style={{height: '90vh', maxHeight: '800px'}} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                        NEXUS BUILDS: Manifestation Matrix
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                
                <div className="flex-grow overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {phases.map(phase => (
                            <div key={phase.name} className="bg-slate-800/50 border border-slate-700/80 rounded-lg p-4 flex flex-col">
                                <h3 className="text-md font-semibold text-white mb-3">{phase.name}</h3>
                                <div className="space-y-3">
                                    {phase.features.map(feature => (
                                        <div key={feature.name} className="flex justify-between items-center text-sm">
                                            <span className="text-slate-300">{feature.name}</span>
                                            <StatusBadge status={feature.status} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 bg-slate-900/80 border-t border-slate-800 text-center text-xs text-slate-400 font-mono flex-shrink-0">
                    <p>This is not a roadmap; it is a live view of the creation process. All capabilities are in a state of perpetual evolution.</p>
                </div>
            </div>
        </div>
    );
};
