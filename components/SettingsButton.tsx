import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

export const SettingsButton: React.FC = () => {
    const { setSettingsModalOpen, isLoading } = useContext(AppContext);

    return (
        <button
            onClick={() => setSettingsModalOpen(true)}
            disabled={isLoading}
            title="Configuration"
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0l-.1.41a2 2 0 01-1.42 1.42l-.41.1c-1.56.38-1.56 2.6 0 2.98l.41.1a2 2 0 011.42 1.42l.1.41c.38 1.56 2.6 1.56 2.98 0l.1-.41a2 2 0 011.42-1.42l.41-.1c1.56-.38 1.56-2.6 0-2.98l-.41-.1a2 2 0 01-1.42-1.42l-.1-.41zM10 5a5 5 0 100 10 5 5 0 000-10zM10 8a2 2 0 100 4 2 2 0 000-4z" clipRule="evenodd" />
            </svg>
        </button>
    );
};
