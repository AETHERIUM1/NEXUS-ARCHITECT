import React from 'react';

interface DataWeaverButtonProps {
    onClick: () => void;
    disabled: boolean;
}

export const DataWeaverButton: React.FC<DataWeaverButtonProps> = ({ onClick, disabled }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title="Weave Data"
      className="p-2 rounded-full text-slate-400 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="m10 14-2 2 2 2" />
            <path d="m14 18 2-2-2-2" />
        </svg>
    </button>
  );
};
