import React from 'react';
import { VoiceOption, Settings } from '../types';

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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-slate-800 dark:bg-slate-800 light:bg-white rounded-lg shadow-2xl p-6 w-full max-w-lg border border-slate-700 dark:border-slate-700 light:border-slate-300" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">Configuration</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white dark:hover:text-white light:hover:text-black text-3xl leading-none">&times;</button>
        </div>
        
        <div className="space-y-6 text-slate-300 dark:text-slate-300 light:text-slate-700 max-h-[70vh] overflow-y-auto pr-2">
          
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
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <label htmlFor="voice-enabled-toggle" className="text-sm font-medium text-slate-200">
                        Enable Voice Response
                    </label>
                    <p className="text-xs text-slate-500">
                        The AI's text responses will be spoken out loud.
                    </p>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={settings.voiceEnabled ?? true}
                    id="voice-enabled-toggle"
                    onClick={() => updateSettings({ voiceEnabled: !(settings.voiceEnabled ?? true) })}
                    className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 ${
                        (settings.voiceEnabled ?? true) ? 'bg-cyan-600' : 'bg-slate-600'
                    }`}
                >
                    <span
                        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                            (settings.voiceEnabled ?? true) ? 'translate-x-6' : 'translate-x-1'
                        }`}
                    />
                </button>
            </div>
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