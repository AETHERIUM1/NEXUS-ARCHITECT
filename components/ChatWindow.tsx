import React, { useContext, useRef, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Message } from './Message';
import { LoadingIndicator } from './LoadingIndicator';

export const ChatWindow: React.FC = () => {
  const { messages, isLoading } = useContext(AppContext);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((msg, index) => (
        <Message key={index} message={msg} index={index} />
      ))}
      {isLoading && <LoadingIndicator />}
      <div className="h-1" /> {/* Spacer */}
    </div>
  );
};