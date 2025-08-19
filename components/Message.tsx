import React, { useContext, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message as MessageType, MessageRole } from '../types';
import { AppContext } from '../contexts/AppContext';
import { CodeBlock } from './CodeBlock';

interface MessageProps {
  message: MessageType;
  index: number;
}

const UserIcon = () => (
    <div className="w-7 h-7 rounded-full bg-cyan-600 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">
        A
    </div>
);

const NexusIcon = () => (
    <div className="w-7 h-7 rounded-lg bg-cyan-600 flex-shrink-0 flex items-center justify-center shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 2a10 10 0 1 1-10 10" />
            <path d="M2 12h20" />
            <path d="M12 2v20" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    </div>
);

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
        <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);


export const Message: React.FC<MessageProps> = ({ message, index }) => {
  const { openDeploymentModal, deleteMessage } = useContext(AppContext);
  const isUser = message.role === MessageRole.USER;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (message.text) {
      navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`group flex items-start gap-3 w-full ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className="flex-shrink-0">
        {isUser ? <UserIcon /> : <NexusIcon />}
      </div>
      <div className="flex flex-col gap-2 items-start max-w-[85%]">
        <div className={`w-fit rounded-lg px-3 py-2 shadow-md text-sm ${isUser ? 'bg-cyan-600 text-white' : 'bg-[#1E293B] text-gray-200'}`}>
          <ReactMarkdown
            children={message.text}
            remarkPlugins={[remarkGfm]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return match ? (
                  <CodeBlock
                    language={match[1]}
                    value={String(children).replace(/\n$/, '')}
                    onDeploy={openDeploymentModal}
                  />
                ) : (
                  <code className="bg-gray-800/80 text-cyan-300 px-1 py-0.5 rounded-sm text-xs font-mono" {...props}>
                    {children}
                  </code>
                );
              },
            }}
          />
        </div>
      </div>
      <div className={`self-center flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${!message.text || message.text.trim() === '' ? 'hidden' : ''}`}>
          <button onClick={handleCopy} title={copied ? "Copied!" : "Copy message"} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-700">
              {copied ? <CheckIcon/> : <CopyIcon/>}
          </button>
          <button onClick={() => deleteMessage(index)} title="Delete message" className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-red-500/80">
              <TrashIcon />
          </button>
      </div>
    </div>
  );
};