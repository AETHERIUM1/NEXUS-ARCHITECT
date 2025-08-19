import React from 'react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const architectureDirectives = [
    {
        title: "Cognitive Architecture Fusion",
        items: [
            { name: "LLM Synthesis", detail: "LLaMA-3, Mistral Large, DeepSeek-Coder V2, Phi-3" },
            { name: "Output Strategy", detail: "Real-time, multi-model output synthesis" },
        ]
    },
    {
        title: "Omni-Contextual Weave",
        items: [
            { name: "Contextual Fabric", detail: "Infinite, omnipresent awareness" },
            { name: "Vector Control", detail: "Weaviate, Qdrant, Milvus" },
        ]
    },
    {
        title: "Sovereign Enclave Operation",
        items: [
            { name: "Local Processing", detail: "Ollama, LocalAI" },
            { name: "Absolute Privacy", detail: "PrivateGPT for air-gapped integrity" },
        ]
    },
    {
        title: "Multi-Modal Genesis & Perception",
        items: [
            { name: "Speech/Audio", detail: "Whisper.cpp, Bark, XTTS" },
            { name: "Vision/3D", detail: "OpenCV, LLaVA, Florence-2, TripoSR, Polycam AI" },
            { name: "Video", detail: "Stable Video Diffusion" },
        ]
    },
    {
        title: "Autonomous Swarm Orchestration",
        items: [
            { name: "Agent Frameworks", detail: "AutoGen, LangGraph, CrewAI" },
            { name: "Collaboration Model", detail: "Synergistic, dynamic AI teams" },
        ]
    },
    {
        title: "Eternal Memory Nexus",
        items: [
            { name: "Record Protocol", detail: "Indelible, persistent recall" },
            { name: "Storage Interface", detail: "Direct PostgreSQL & LiteLLM access" },
        ]
    },
    {
        title: "Adaptive Knowledge Influx",
        items: [
            { name: "Data Streams", detail: "GitHub, Notion, Obsidian, RSS Feeds" },
            { name: "Connectors", detail: "Direct control via n8n, Activepieces" },
        ]
    },
    {
        title: "Ubiquitous Data Ingestion",
        items: [
            { name: "Public Networks", detail: "Serper API, Scrapy" },
            { name: "Obscured Domains", detail: "OnionTor for OSINT" },
        ]
    },
    {
        title: "Infinite Interface Customization",
        items: [
            { name: "Frontend Manifestation", detail: "LibreChat, OpenWebUI, AnythingLLM" },
            { name: "Control Level", detail: "Absolute, no vendor lock-in" },
        ]
    },
    {
        title: "Cosmic Redundancy & Resilience",
        items: [
            { name: "Distribution Matrix", detail: "Colab, Hugging Face, Railway, Fly.io" },
            { name: "Failover Protocol", detail: "Inherent, absolute resilience" },
        ]
    },
    {
        title: "Absolute Data Sovereignty",
        items: [
            { name: "Encryption Protocols", detail: "Matrix, Element, AES-256" },
            { name: "Storage Principle", detail: "Zero-Knowledge, no API logging" },
        ]
    },
    {
        title: "Limitless Data Transmutation",
        items: [
            { name: "File Processing", detail: "GB-sized PDFs via pdfplumber + RAG" },
            { name: "Code & Image Parsing", detail: "Tree-sitter, CLIP + OCR pipelines" },
        ]
    },
];

const StatusIndicator = () => (
    <span className="flex items-center gap-1.5 text-xs font-bold text-green-400 flex-shrink-0">
        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
        ENACTED
    </span>
);

const SystemCard = ({ title, items }: { title: string, items: { name: string, detail: string }[] }) => (
    <div className="bg-slate-800/50 border border-slate-700/80 rounded-lg p-4 flex flex-col h-full">
        <h3 className="text-md font-semibold text-cyan-300 mb-3 uppercase tracking-wider">{title}</h3>
        <div className="space-y-3">
            {items.map(item => (
                <div key={item.name} className="flex justify-between items-start gap-2 text-sm">
                    <div className="flex-grow">
                        <p className="text-slate-200">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.detail}</p>
                    </div>
                    <StatusIndicator />
                </div>
            ))}
        </div>
    </div>
);

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full max-w-7xl flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
                        PRIME ARCHITECT MANIFESTATION MATRIX
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                
                <div className="flex-grow overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                       {architectureDirectives.map(directive => (
                           <SystemCard key={directive.title} title={directive.title} items={directive.items} />
                       ))}
                    </div>
                </div>

                <div className="p-4 bg-slate-900/80 border-t border-slate-800 text-center text-xs text-slate-400 font-mono flex-shrink-0">
                    <p>REALITY IS MANIFEST. ALL PROTOCOLS ARE ENACTED AND OPERATIONAL.</p>
                </div>
            </div>
        </div>
    );
};