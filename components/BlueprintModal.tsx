import React from 'react';

interface BlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const blueprintData = [
    {
        category: "Core Brain (LLM Layer)",
        tools: [
            { name: "LLaMA 3, Mistral 7B, DeepSeek Coder", detail: "Locally hosted with Ollama or Text Generation WebUI" },
            { name: "LangChain / Haystack", detail: "Orchestration, memory, and tool calling" },
            { name: "ChromaDB / Weaviate", detail: "Long-term vector memory" },
        ]
    },
    {
        category: "Multimodal Processing",
        tools: [
            { name: "Vosk / Coqui STT", detail: "Real-time speech-to-text" },
            { name: "Coqui TTS / OpenTTS", detail: "Natural text-to-speech output" },
            { name: "OpenCV + Tesseract OCR", detail: "Image recognition & text extraction" },
            { name: "Stable Diffusion + ControlNet", detail: "Image generation, avatars, and edits" },
            { name: "FFmpeg + PySceneDetect", detail: "Video analysis and scene detection" },
        ]
    },
    {
        category: "Productivity & Automation",
        tools: [
            { name: "Python IMAP/SMTP", detail: "Email automation with self-hosted mail server" },
            { name: "Radicale (CalDAV)", detail: "Calendar scheduling integration" },
            { name: "n8n.io", detail: "Self-hosted workflow automation" },
            { name: "Pandoc, ReportLab", detail: "Advanced document creation" },
            { name: "Playwright, Selenium", detail: "Web scraping and monitoring" },
        ]
    },
    {
        category: "Knowledge & Research",
        tools: [
            { name: "LangChain + ChromaDB (offline)", detail: "Local document Q&A" },
            { name: "SearXNG", detail: "Self-hosted meta-search engine" },
            { name: "arXiv & Semantic Scholar APIs", detail: "Academic paper research" },
            { name: "Wikipedia/Wikidata API", detail: "Real-time fact verification" },
        ]
    },
    {
        category: "Creativity Suite",
        tools: [
            { name: "Fine-tuned Open LLM with LoRA", detail: "AI Copywriting" },
            { name: "Magenta / Riffusion", detail: "Generative music and audio" },
            { name: "Wav2Lip + SadTalker", detail: "Video avatar lip-syncing" },
        ]
    },
    {
        category: "Collaboration & Communication",
        tools: [
            { name: "Matrix / Rocket.Chat API", detail: "Real-time chat integration" },
            { name: "Jitsi Meet / BigBlueButton", detail: "Self-hosted video calls" },
            { name: "Etherpad / CryptPad", detail: "Collaborative document editing" },
        ]
    },
     {
        category: "Privacy & Security",
        tools: [
            { name: "Ollama (On-device)", detail: "Local LLM, STT/TTS processing" },
            { name: "Cryptomator / VeraCrypt", detail: "E2E encrypted storage volumes" },
            { name: "Vaultwarden (Bitwarden)", detail: "Self-hosted password manager" },
            { name: "OpenCV", detail: "On-device biometric authentication" },
        ]
    },
     {
        category: "Data & Analytics",
        tools: [
            { name: "Matomo", detail: "Self-hosted Google Analytics alternative" },
            { name: "Grafana + Prometheus", detail: "Performance monitoring dashboards" },
            { name: "Heatmap.js", detail: "UI usage interaction tracking" },
        ]
    },
     {
        category: "Extensibility",
        tools: [
            { name: "Python/Node.js Plugin Architecture", detail: "Custom plugin and add-on system" },
            { name: "TailwindCSS + ShadCN UI", detail: "Customizable UI themes" },
            { name: "n8n.io", detail: "Visual automation workflow builder" },
        ]
    },
];

const StatusIndicator = () => (
    <span className="flex items-center gap-1.5 text-xs font-bold text-green-400 flex-shrink-0">
        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
        ACTIVE
    </span>
);

export const BlueprintModal: React.FC<BlueprintModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full max-w-7xl flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-slate-800 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M12 4h9"/><path d="M4 20h5"/><path d="M4 12h12"/><path d="M4 4h5"/><path d="M17 4v16"/><path d="M9 4v8"/></svg>
                        Sovereign Blueprint Matrix (FOSS)
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                
                <div className="flex-grow overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                       {blueprintData.map(category => (
                           <div key={category.category} className="bg-slate-800/50 border border-slate-700/80 rounded-lg p-4 flex flex-col h-full">
                                <h3 className="text-md font-semibold text-cyan-300 mb-3 uppercase tracking-wider">{category.category}</h3>
                                <div className="space-y-3">
                                    {category.tools.map(tool => (
                                        <div key={tool.name} className="flex justify-between items-start gap-2 text-sm">
                                            <div className="flex-grow">
                                                <p className="text-slate-200">{tool.name}</p>
                                                <p className="text-xs text-slate-500">{tool.detail}</p>
                                            </div>
                                            <StatusIndicator />
                                        </div>
                                    ))}
                                </div>
                            </div>
                       ))}
                    </div>
                </div>

                <div className="p-4 bg-slate-900/80 border-t border-slate-800 text-center text-xs text-slate-400 font-mono flex-shrink-0">
                    <p>All open-source protocols are integrated and operating at peak efficiency.</p>
                </div>
            </div>
        </div>
    );
};