import React from 'react';
import { AvatarState } from '../types';

interface AvatarProps {
  state: AvatarState;
}

export const Avatar: React.FC<AvatarProps> = ({ state }) => {
  const getGlowColor = () => {
    switch (state) {
      case 'listening': return 'shadow-[0_0_25px_5px_rgba(56,189,248,0.7)]';
      case 'processing': return 'shadow-[0_0_25px_5px_rgba(250,204,21,0.7)]';
      case 'speaking': return 'shadow-[0_0_25px_5px_rgba(165,243,252,0.6)]'; // Light cyan glow
      default: return 'shadow-[0_0_25px_5px_rgba(34,211,238,0.5)]';
    }
  };

  const getCoreAnimation = () => {
    switch(state) {
      case 'processing': return 'animate-[spin_2s_linear_infinite]';
      case 'listening': return 'animate-[pulse_1.5s_ease-in-out_infinite]';
      case 'speaking': return 'animate-[pulse_2.5s_ease-in-out_infinite]'; // Slower breathing pulse
      default: return '';
    }
  }

  return (
    <div className={`relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center transition-all duration-500 ${getGlowColor()}`}>
      {/* Outer Rings */}
      <div className="absolute w-full h-full border-2 border-cyan-400/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
      <div className="absolute w-5/6 h-5/6 border border-cyan-400/20 rounded-full animate-[spin_30s_linear_infinite]"></div>
      <div className="absolute w-4/6 h-4/6 border border-cyan-400/30 rounded-full"></div>

      {/* Core Sphere */}
      <div className={`w-1/2 h-1/2 bg-slate-900 rounded-full flex items-center justify-center transition-transform duration-300 ${getCoreAnimation()}`}>
          <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-600/30 to-slate-900/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-1/2 h-1/2 text-cyan-300/80 m-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 10 10" />
                  <path d="M12 2a10 10 0 1 1-10 10" />
                  <path d="M2 12h20" />
                  <path d="M12 2v20" />
                  <circle cx="12" cy="12" r="3" />
              </svg>
          </div>
      </div>
    </div>
  );
};