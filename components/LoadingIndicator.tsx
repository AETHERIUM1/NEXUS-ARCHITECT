import React from 'react';

export const LoadingIndicator: React.FC = () => {
    return (
        <div className="flex justify-start items-center gap-4 pl-12">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center animate-[nexus-icon-pulse_2s_ease-in-out_infinite]">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10" />
                    <path d="M12 2a10 10 0 1 1-10 10" />
                    <path d="M2 12h20" />
                    <path d="M12 2v20" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-slate-500 rounded-full animate-[bounce_1s_infinite]"></span>
                <span className="w-2.5 h-2.5 bg-slate-500 rounded-full animate-[bounce_1s_infinite_0.2s]"></span>
                <span className="w-2.5 h-2.5 bg-slate-500 rounded-full animate-[bounce_1s_infinite_0.4s]"></span>
            </div>
            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
            `}</style>
        </div>
    );
};
