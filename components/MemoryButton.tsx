import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

export const MemoryButton: React.FC = () => {
    const { setMemoryModalOpen, isLoading } = useContext(AppContext);

    return (
        <button
            onClick={() => setMemoryModalOpen(true)}
            disabled={isLoading}
            title="Core Memory"
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 0 0-2 19.52c2.5.48 5-1.04 5-3.52s-2.5-4-5-4-5 1.5-5 4c0 2.48 2.5 4 5 3.52A10 10 0 0 0 12 2Z"/>
                <path d="M12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
            </svg>
        </button>
    );
};
