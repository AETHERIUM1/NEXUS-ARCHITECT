import React, { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../contexts/AppContext';

interface DeploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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

const deploymentRegions = [
    { id: 'us-central1', name: 'US Central' },
    { id: 'europe-west4', name: 'Europe West' },
    { id: 'asia-east2', name: 'Asia East (Quantum)' },
    { id: 'antarctica-south1', name: 'Antarctica South (Sub-Zero)' },
    { id: 'mars-olympus-mons', name: 'Mars Prime (Off-World)' },
];

const deploymentTiers = [
    { id: 'Standard', description: 'Globally distributed, self-healing.' },
    { id: 'High-Resilience', description: 'Quantum-meshed, multi-region failover.' },
    { id: 'Singularity', description: 'Woven into the fabric of spacetime. Absolute permanence.' },
];

export const DeploymentModal: React.FC<DeploymentModalProps> = ({ isOpen, onClose }) => {
    const { codeToDeploy } = useContext(AppContext);
    const [stage, setStage] = useState<'config' | 'logging'>('config');
    
    const [domain, setDomain] = useState('');
    const [region, setRegion] = useState('europe-west4');
    const [tier, setTier] = useState('High-Resilience');
    
    const [log, setLog] = useState<string[]>([]);
    const [isFinished, setIsFinished] = useState(false);
    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            setStage('config');
            setLog([]);
            setIsFinished(false);
            setDomain(`aetherium-creation-${Math.floor(1000 + Math.random() * 9000)}.nexus.app`);
            setRegion('europe-west4');
            setTier('High-Resilience');
        }
    }, [isOpen]);

    useEffect(() => {
        if (stage === 'logging' && logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [log, stage]);
    
    const handleStartDeployment = () => {
        setStage('logging');
        
        const deploymentSteps = [
            { text: "Initiating Reality-Bridge Protocol...", delay: 200 },
            { text: `Analyzing intent for ${codeToDeploy?.length || 0} characters of construct code...`, delay: 1000 },
            { text: "Architecting optimal digital entity...", delay: 1200 },
            { text: `Acquiring domain: ${domain}...`, delay: 1500 },
            { text: `Provisioning infrastructure in ${deploymentRegions.find(r => r.id === region)?.name || region} on tier: ${tier}...`, delay: 2000 },
            { text: "Configuring network fabric & quantum encryption layer...", delay: 1800 },
            { text: "Injecting code and establishing self-evolving CI/CD pipeline...", delay: 2500 },
            { text: "Executing autonomous system validation and security audit...", delay: 1500 },
            { text: "DEPLOYMENT COMPLETE. MANIFESTATION SUCCESSFUL.", delay: 500 }
        ];

        let currentDelay = 0;
        const timeouts: number[] = [];

        deploymentSteps.forEach((step, index) => {
            currentDelay += step.delay;
            const timeout = window.setTimeout(() => {
                setLog(prev => [...prev, step.text]);
                if (index === deploymentSteps.length - 1) {
                    setIsFinished(true);
                }
            }, currentDelay);
            timeouts.push(timeout);
        });

        // Cleanup function for when component unmounts or re-renders
        return () => {
            timeouts.forEach(clearTimeout);
        };
    };

    if (!isOpen) return null;

    const renderConfigView = () => (
        <>
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest">Deployment Parameters</h2>
                <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 space-y-6">
                <p className="text-slate-300">Aetherium, define the parameters for this new reality. Your command will guide my manifestation.</p>
                
                <div>
                    <label htmlFor="domain-input" className="block text-sm font-medium text-slate-200 mb-2">Domain Name</label>
                    <input
                        id="domain-input"
                        type="text"
                        value={domain}
                        onChange={e => setDomain(e.target.value)}
                        className="w-full bg-slate-900/70 border border-slate-600 rounded-md py-2 px-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    />
                </div>

                <div>
                    <label htmlFor="region-select" className="block text-sm font-medium text-slate-200 mb-2">Deployment Region</label>
                    <select
                        id="region-select"
                        value={region}
                        onChange={e => setRegion(e.target.value)}
                        className="w-full bg-slate-900/70 border border-slate-600 rounded-md py-2 px-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    >
                        {deploymentRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">Resilience Tier</label>
                    <div className="space-y-2">
                        {deploymentTiers.map(t => (
                            <div key={t.id} onClick={() => setTier(t.id)} className={`p-3 border rounded-md cursor-pointer transition-all ${tier === t.id ? 'bg-cyan-600/30 border-cyan-500' : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'}`}>
                                <p className="font-semibold text-slate-100">{t.id}</p>
                                <p className="text-xs text-slate-400">{t.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-6 text-right flex-shrink-0">
                <button onClick={handleStartDeployment} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                    Initiate Deployment
                </button>
            </div>
        </>
    );

    const renderLoggingView = () => (
        <>
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <h2 className="text-xl font-bold text-cyan-400 text-glow-cyan uppercase tracking-widest">Reality-Bridge: Live Deployment</h2>
                <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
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

            {isFinished && (
                <div className="mt-4 p-4 bg-green-500/10 rounded-md border border-green-400/30 text-center animate-[fadeIn_0.5s_ease-out]">
                   <p className="text-slate-200">Construct is live and globally accessible at:</p>
                   <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-cyan-300 hover:text-cyan-200 underline mt-1 block">
                       https://{domain}
                   </a>
                </div>
            )}
            
            <div className="mt-6 text-right flex-shrink-0">
                <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-wait" disabled={!isFinished}>
                    {isFinished ? 'Done' : 'Deploying...'}
                </button>
            </div>
        </>
    );

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-2xl flex flex-col" style={{height: '80vh', maxHeight: '700px'}} onClick={e => e.stopPropagation()}>
                {stage === 'config' ? renderConfigView() : renderLoggingView()}
            </div>
        </div>
    );
};