import React, { useState } from 'react';
import { VoiceOption, Settings, ApiKey } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  systemVoices: VoiceOption[];
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  updateSettings,
  systemVoices
}) => {
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyValue, setNewKeyValue] = useState('');

  if (!isOpen) return null;

  const handleAddKey = () => {
    if (!newKeyName.trim() || !newKeyValue.trim()) {
      alert("Please provide both a name and a value for the API key.");
      return;
    }
    const newKey: ApiKey = {
      id: `key-${Date.now()}`,
      name: newKeyName.trim(),
      key: newKeyValue.trim(),
    };
    const newKeys = [...settings.apiKeys, newKey];
    const newActiveId = settings.activeApiKeyId === null ? newKey.id : settings.activeApiKeyId;

    updateSettings({
      apiKeys: newKeys,
      activeApiKeyId: newActiveId,
    });

    setNewKeyName('');
    setNewKeyValue('');
  };

  const handleRemoveKey = (idToRemove: string) => {
    const newKeys = settings.apiKeys.filter(k => k.id !== idToRemove);
    let newActiveId = settings.activeApiKeyId;
    if (settings.activeApiKeyId === idToRemove) {
      newActiveId = newKeys.length > 0 ? newKeys[0].id : null;
    }
    updateSettings({
      apiKeys: newKeys,
      activeApiKeyId: newActiveId,
    });
  };

  const handleSelectKey = (id: string) => {
    updateSettings({ activeApiKeyId: id });
  };
  
  const maskKey = (key: string) => {
    if (key.length <= 8) return '...';
    return `${key.slice(0, 4)}...${key.slice(-4)}`;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-slate-800 dark:bg-slate-800 light:bg-white rounded-lg shadow-2xl p-6 w-full max-w-lg border border-slate-700 dark:border-slate-700 light:border-slate-300" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">Configuration</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white dark:hover:text-white light:hover:text-black text-3xl leading-none">&times;</button>
        </div>
        
        <div className="space-y-6 text-slate-300 dark:text-slate-300 light:text-slate-700 max-h-[70vh] overflow-y-auto pr-2">
          
          {/* API Key Management */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-white light:text-slate-800">Gemini API Keys</h3>
            <p className="text-xs text-slate-500 dark:text-slate-500 light:text-slate-400 mt-1 mb-3">
              Manage your Google Gemini API keys. Keys are stored securely in your browser's local storage.
            </p>
            <div className="space-y-2 rounded-md bg-slate-900/50 p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Key Name (e.g., Personal)"
                  value={newKeyName}
                  onChange={e => setNewKeyName(e.target.value)}
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm text-white focus:ring-2 focus:ring-cyan-500"
                />
                <input
                  type="password"
                  placeholder="API Key Value"
                  value={newKeyValue}
                  onChange={e => setNewKeyValue(e.target.value)}
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm text-white focus:ring-2 focus:ring-cyan-500"
                />
                <button onClick={handleAddKey} className="bg-cyan-700 hover:bg-cyan-600 text-white font-bold text-sm py-2 px-4 rounded-md transition-colors">Add</button>
              </div>

              <div className="pt-2 space-y-2">
                {settings.apiKeys.length === 0 ? (
                  <p className="text-center text-sm text-slate-500 py-2">No API keys added.</p>
                ) : (
                  settings.apiKeys.map(key => (
                    <div key={key.id} className="flex items-center gap-3 p-2 bg-slate-700/50 rounded-md">
                      <input
                        type="radio"
                        id={`key-radio-${key.id}`}
                        name="active-api-key"
                        checked={settings.activeApiKeyId === key.id}
                        onChange={() => handleSelectKey(key.id)}
                        className="form-radio h-4 w-4 text-cyan-500 bg-slate-600 border-slate-500 focus:ring-cyan-500"
                      />
                      <label htmlFor={`key-radio-${key.id}`} className="flex-grow cursor-pointer">
                        <p className="text-sm font-medium text-white">{key.name}</p>
                        <p className="text-xs text-slate-400 font-mono">{maskKey(key.key)}</p>
                      </label>
                      <button onClick={() => handleRemoveKey(key.id)} title="Delete Key" className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-red-500/80">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <hr className="border-slate-700 dark:border-slate-700 light:border-slate-200" />

          {/* Theme Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">Theme</label>
            <div className="flex gap-2">
              <button onClick={() => updateSettings({ theme: 'dark' })} className={`px-4 py-2 rounded-md text-sm w-full ${settings.theme === 'dark' ? 'bg-cyan-600 text-white' : 'bg-slate-700 dark:bg-slate-700 light:bg-slate-200'}`}>Dark</button>
              <button onClick={() => updateSettings({ theme: 'light' })} className={`px-4 py-2 rounded-md text-sm w-full ${settings.theme === 'light' ? 'bg-cyan-600 text-white' : 'bg-slate-700 dark:bg-slate-700 light:bg-slate-200'}`}>Light</button>
            </div>
          </div>

          <hr className="border-slate-700 dark:border-slate-700 light:border-slate-200" />

          {/* Voice Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white dark:text-white light:text-slate-800">AI Voice</h3>
            <div>
              <label htmlFor="voice-select" className="block text-sm font-medium mb-2">
                Voice Personality
              </label>
              <select
                id="voice-select"
                value={settings.voiceURI || ''}
                onChange={e => updateSettings({ voiceURI: e.target.value })}
                className="w-full bg-slate-700 dark:bg-slate-700 light:bg-slate-200 border border-slate-600 dark:border-slate-600 light:border-slate-300 rounded-md py-2 px-3 text-white dark:text-white light:text-black focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              >
                <option value="">Browser Default</option>
                {systemVoices.map(voice => (
                  <option key={voice.voiceURI} value={voice.voiceURI}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="rate-slider" className="block text-sm font-medium mb-2">Rate: {settings.speechRate.toFixed(1)}</label>
                <input type="range" id="rate-slider" min="0.5" max="2" step="0.1" value={settings.speechRate} onChange={e => updateSettings({ speechRate: parseFloat(e.target.value)})} 
                  className="w-full h-2 bg-slate-700 dark:bg-slate-700 light:bg-slate-300 rounded-lg appearance-none cursor-pointer" 
                />
              </div>
              <div>
                <label htmlFor="pitch-slider" className="block text-sm font-medium mb-2">Pitch: {settings.speechPitch.toFixed(1)}</label>
                <input type="range" id="pitch-slider" min="0" max="2" step="0.1" value={settings.speechPitch} onChange={e => updateSettings({ speechPitch: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-slate-700 dark:bg-slate-700 light:bg-slate-300 rounded-lg appearance-none cursor-pointer" 
                />
              </div>
            </div>
          </div>
          
          <hr className="border-slate-700 dark:border-slate-700 light:border-slate-200" />

          {/* Notification Sound Selection */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-white light:text-slate-800">Notifications</h3>
             <label htmlFor="notification-select" className="block text-sm font-medium mb-2">
              Response Notification Sound
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-500 light:text-slate-400 mt-2 mb-2">
              A short audio cue that plays before the AI speaks. (Feature in development)
            </p>
             <select
              id="notification-select"
              disabled // Re-enable when functionality is fully wired
              className="w-full bg-slate-700 dark:bg-slate-700 light:bg-slate-200 border border-slate-600 dark:border-slate-600 light:border-slate-300 rounded-md py-2 px-3 text-white dark:text-white light:text-black focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50"
            >
              <option value="">None</option>
            </select>
          </div>
        </div>
        
        <div className="mt-8 text-right pt-4 border-t border-slate-700">
          <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
            Done
          </button>
        </div>
      </div>
    </div>
  );
};