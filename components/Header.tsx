import React from 'react';
import { ConversationManager } from './ConversationManager';
import { MainMenu } from './MainMenu';
import { SettingsButton } from './SettingsButton';
import { MemoryButton } from './MemoryButton';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-3 border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm flex-shrink-0">
      <MainMenu />
      <div className="flex items-center gap-2">
        <MemoryButton />
        <ConversationManager />
        <SettingsButton />
      </div>
    </header>
  );
};
