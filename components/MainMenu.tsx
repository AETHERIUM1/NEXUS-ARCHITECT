import React, { useState, useRef, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const menuItems = [
    { icon: '🗺️', name: 'Travel Agent', action: 'setTravelAgentModalOpen' },
    { icon: '🤖', name: 'Agents', action: 'setAgentsModalOpen' },
    { icon: '📂', name: 'Workspace', action: 'setWorkspaceModalOpen' },
    { icon: '💻', name: 'Local AI Hub', action: 'setLocalAIHubModalOpen' },
    { type: 'divider' as const },
    { icon: '📈', name: 'System Diagnostics', action: 'setSystemStatusModalOpen' },
    { icon: '🧬', name: 'Evolution Interface', action: 'setEvolutionModalOpen' },
    { icon: '🕸️', name: 'Architecture Matrix', action: 'setArchitectureModalOpen' },
    { icon: '📜', name: 'Sovereign Blueprint', action: 'setBlueprintModalOpen' },
    { icon: '🏗️', name: 'Builds Matrix', action: 'setNexusBuildsModalOpen' },
    { type: 'divider' as const },
    { icon: '👥', name: 'Teams Interface', action: 'setTeamInterfaceModalOpen' },
    { icon: '🌌', name: 'Transcendence', action: 'setTranscendenceModalOpen' },
];

export const MainMenu: React.FC = () => {
    const { isLoading, ...actions } = useContext(AppContext);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleItemClick = (actionName: string) => {
        const action = (actions as any)[actionName];
        if (typeof action === 'function') {
            action(true);
        }
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                disabled={isLoading} 
                className="flex items-center gap-2 text-xl font-bold text-cyan-400 disabled:opacity-50"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10" /><path d="M12 2a10 10 0 1 1-10 10" /><path d="M2 12h20" /><path d="M12 2v20" /><circle cx="12" cy="12" r="3" /></svg>
                <span>NEXUS Architect</span>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl z-40 overflow-hidden p-2">
                    <div className="space-y-1">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="w-full text-left text-sm px-3 py-2 rounded-md text-slate-300 bg-slate-700/50 hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-3"
                        >
                            <span>💬</span>
                            <span>NEXUS Architect</span>
                        </button>
                         <hr className="border-slate-700 my-1" />
                        {menuItems.map((item, index) => {
                            if ('type' in item) {
                                return <hr key={`divider-${index}`} className="border-slate-700 my-1" />;
                            }
                            return (
                                <button
                                    key={item.name}
                                    onClick={() => handleItemClick(item.action)}
                                    disabled={isLoading}
                                    className="w-full text-left text-sm px-3 py-2 rounded-md text-slate-300 hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span>{item.icon}</span>
                                    <span>{item.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};