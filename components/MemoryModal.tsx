import React, { useState, useEffect } from 'react';

interface MemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMemory: string;
  onSave: (newMemory: string) => void;
}

export const MemoryModal: React.FC<MemoryModalProps> = ({
  isOpen,
  onClose,
  initialMemory,
  onSave
}) => {
  const [memory, setMemory] = useState(initialMemory);

  useEffect(() => {
    if (isOpen) {
      setMemory(initialMemory);
    }
  }, [isOpen, initialMemory]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(memory);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-slate-800 dark:bg-slate-800 light:bg-white rounded-lg shadow-2xl p-6 w-full max-w-2xl border border-slate-700 dark:border-slate-700 light:border-slate-300 flex flex-col" style={{height: '80vh'}} onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 0 0-2 19.52c2.5.48 5-1.04 5-3.52s-2.5-4-5-4-5 1.5-5 4c0 2.48 2.5 4 5 3.52A10 10 0 0 0 12 2Z"/>
                <path d="M12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
            </svg>
            <h2 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">Core Memory</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white dark:hover:text-white light:hover:text-black text-3xl leading-none">&times;</button>
        </div>
        
        <div className="text-slate-300 dark:text-slate-300 light:text-slate-600 mb-4 text-sm flex-shrink-0">
            <p>Enter key facts, instructions, or preferences for NEXUS to remember across all sessions. This information will be included as a high-priority directive in every prompt.</p>
        </div>

        <textarea
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
            placeholder="Example: My name is Alex. I am a software engineer focused on frontend development. I prefer responses to be concise and in Markdown format."
            className="w-full flex-grow bg-slate-900/70 dark:bg-slate-900/70 light:bg-slate-100 border border-slate-600 dark:border-slate-600 light:border-slate-300 rounded-md p-3 text-white dark:text-slate-200 light:text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none"
        />
        
        <div className="mt-6 text-right flex-shrink-0">
          <button onClick={handleSave} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors">
            Update Memory
          </button>
        </div>
      </div>
    </div>
  );
};