import React from 'react';

interface StopButtonProps {
    onClick: () => void;
}

export const StopButton: React.FC<StopButtonProps> = ({ onClick }) => {
    return (
        <button 
            onClick={onClick}
            className="p-3 rounded-full text-white bg-red-600 hover:bg-red-500 transition-colors"
            title="Stop Generation"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
        </button>
    );
};
