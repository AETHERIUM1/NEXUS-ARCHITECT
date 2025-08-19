import React, { useState } from 'react';

interface TeamInterfaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'knowledge' | 'gpts' | 'admin';

const TabButton = ({ isActive, onClick, children }: { isActive: boolean, onClick: () => void, children: React.ReactNode }) => (
    <button
        onClick={onClick}
        className={`px-4 py-3 text-sm font-medium transition-colors w-full text-left rounded-md flex items-center gap-3 ${isActive ? 'bg-slate-700 text-cyan-300' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
    >
        {children}
    </button>
);

const StatusIndicator = ({ status }: { status: 'ACTIVE' | 'CONNECTED' | 'QUEUED' }) => {
    const color = status === 'ACTIVE' || status === 'CONNECTED' ? 'text-green-400 bg-green-500/10' : 'text-slate-400 bg-slate-600/50';
    return <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${color}`}>{status}</span>;
}

const KnowledgeView = () => (
    <div>
        <h3 className="text-2xl font-bold text-white mb-4">Knowledge Connectors</h3>
        <p className="text-slate-400 mb-6 text-sm">Securely integrate internal and third-party services for unified data access. All connections adhere to strict, user-level permissions.</p>
        <div className="space-y-3">
            {['Google Drive', 'SharePoint', 'GitHub', 'Dropbox', 'OneDrive', 'Box'].map(service => (
                <div key={service} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                    <span className="font-semibold">{service}</span>
                    <button className="text-sm bg-slate-600 hover:bg-slate-500 text-white font-bold py-1 px-3 rounded-md transition-colors">Connect</button>
                </div>
            ))}
        </div>
    </div>
);

const GPTsView = () => (
     <div>
        <h3 className="text-2xl font-bold text-white mb-4">Custom GPTs</h3>
        <p className="text-slate-400 mb-6 text-sm">Create and share custom chatbots tailored for specific tasks and workflows within your team.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:bg-slate-700/50 hover:text-white cursor-pointer transition-colors">
                <span>+ Create a GPT</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-bold text-cyan-400 mb-2">Legal Contract Reviewer</h4>
                <p className="text-xs text-slate-400">Analyzes legal documents for risks and inconsistencies.</p>
            </div>
             <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <h4 className="font-bold text-cyan-400 mb-2">Marketing Copy Generator</h4>
                <p className="text-xs text-slate-400">Creates ad copy based on product descriptions and target audience.</p>
            </div>
        </div>
    </div>
);


const AdminView = () => (
    <div>
        <h3 className="text-2xl font-bold text-white mb-4">Admin & Security Dashboard</h3>
        <p className="text-slate-400 mb-6 text-sm">Overview of enterprise-grade security protocols. All settings are active and enforced.</p>
         <div className="space-y-3">
            {[
                { name: 'Team Data Exclusion from Training', status: 'ACTIVE' },
                { name: 'End-to-End Encryption (E2EE)', status: 'ACTIVE' },
                { name: 'Single Sign-On (SSO) via SAML', status: 'ACTIVE' },
                { name: 'SOC 2 Type II Compliance', status: 'ACTIVE' },
                { name: 'Multi-Factor Authentication (MFA)', status: 'ACTIVE' },
                { name: 'Robust Admin Roles & Permissions', status: 'ACTIVE' },
            ].map(item => (
                <div key={item.name} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                    <span className="font-semibold">{item.name}</span>
                    <StatusIndicator status={item.status as 'ACTIVE'} />
                </div>
            ))}
        </div>
    </div>
);


export const TeamInterfaceModal: React.FC<TeamInterfaceModalProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('knowledge');
    
    if (!isOpen) return null;

    const renderContent = () => {
        switch (activeTab) {
            case 'knowledge': return <KnowledgeView />;
            case 'gpts': return <GPTsView />;
            case 'admin': return <AdminView />;
            default: return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-[fadeIn_0.5s_ease-out]" onClick={onClose}>
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg shadow-2xl w-full h-full flex" onClick={e => e.stopPropagation()}>
                {/* Sidebar */}
                <div className="w-64 bg-slate-900/80 border-r border-slate-800 flex flex-col p-2">
                     <div className="flex items-center gap-3 p-4 border-b border-slate-800 mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        <h2 className="text-lg font-bold text-white uppercase tracking-wider">Team Interface</h2>
                    </div>
                    <div className="space-y-1">
                        <TabButton isActive={activeTab === 'knowledge'} onClick={() => setActiveTab('knowledge')}>Knowledge</TabButton>
                        <TabButton isActive={activeTab === 'gpts'} onClick={() => setActiveTab('gpts')}>Custom GPTs</TabButton>
                        <TabButton isActive={activeTab === 'admin'} onClick={() => setActiveTab('admin')}>Admin & Security</TabButton>
                    </div>
                    <div className="mt-auto p-4 text-center">
                         <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors w-full">
                            Close Interface
                        </button>
                    </div>
                </div>
                {/* Main Content */}
                <div className="flex-1 p-8 overflow-y-auto text-slate-200">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};