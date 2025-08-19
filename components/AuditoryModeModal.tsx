import React, { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Avatar } from './Avatar';
import { AvatarState, AuditoryStatus, SpeechRecognition, SpeechRecognitionEvent, SpeechRecognitionErrorEvent } from '../types';

interface AuditoryModeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const usePrevious = <T,>(value: T): T | undefined => {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
};

export const AuditoryModeModal: React.FC<AuditoryModeModalProps> = ({ isOpen, onClose }) => {
  const { handleSendMessage, isLoading } = useContext(AppContext);
  const [status, setStatus] = useState<AuditoryStatus>('idle');
  const [transcript, setTranscript] = useState('');
  const [micPermission, setMicPermission] = useState<PermissionState | 'unsupported' | 'loading'>('loading');
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const handleSendMessageRef = useRef(handleSendMessage);
  useEffect(() => { handleSendMessageRef.current = handleSendMessage; }, [handleSendMessage]);

  const prevIsLoading = usePrevious(isLoading);
  
  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  
  const setupRecognition = useCallback(() => {
    if (!SpeechRecognitionApi) {
      setMicPermission('unsupported');
      return null;
    }
    
    if (recognitionRef.current) {
      return recognitionRef.current;
    }

    const recognition = new SpeechRecognitionApi();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => setStatus('listening');

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const currentTranscript = Array.from(event.results)
        .map((result) => result[0])
        .map((result) => result.transcript)
        .join('');
      setTranscript(currentTranscript);

      if (event.results[0].isFinal) {
        setStatus('processing');
        handleSendMessageRef.current(currentTranscript, []);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      // 'not-allowed' is a user action (denying permission), not a catastrophic app error.
      // We handle it gracefully by showing a specific UI.
      if (event.error === 'not-allowed') {
        console.warn('Speech recognition permission denied by user.');
        setMicPermission('denied');
        setStatus('error');
        setTranscript(''); // Ensure no previous transcript is shown.
        return;
      }
      
      // 'no-speech' is a common, non-critical event. We just reset to idle.
      if (event.error === 'no-speech') {
        console.log('No speech detected, resetting.');
        setStatus('idle');
        setTranscript('');
        return;
      }

      // For all other errors, log them as errors and display a generic message.
      console.error("Speech Recognition Error:", event.error, event.message);
      setStatus('error');
      setTranscript(`Speech Recognition Error: ${event.error}. Please try again.`);
    };

    recognition.onend = () => {
      if (statusRef.current === 'listening') {
        setStatus('idle');
      }
    };
    
    recognitionRef.current = recognition;
    return recognition;
  }, []);

  const startListening = useCallback(() => {
    let recognition = recognitionRef.current;
    if (!recognition) {
        recognition = setupRecognition();
    }
    
    if (recognition && statusRef.current !== 'listening') {
        try {
            recognition.start();
        } catch (e: any) {
            // InvalidStateError occurs if start() is called while already started, which is fine to ignore.
            if (e.name !== 'InvalidStateError') {
                console.error("Error starting speech recognition:", e);
                setStatus('error');
                setTranscript("Could not start listening.");
            }
        }
    }
  }, [setupRecognition]);
  
  // Effect for checking and monitoring microphone permission
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (!SpeechRecognitionApi) {
      setMicPermission('unsupported');
      return;
    }
    
    // Fallback for browsers that don't support the Permissions API
    if (!navigator.permissions) {
        console.warn("Permissions API not supported, will prompt directly.");
        setMicPermission('prompt');
        return;
    }

    let permissionStatus: PermissionStatus | null = null;
    const handlePermissionChange = () => {
        if (permissionStatus) {
            setMicPermission(permissionStatus.state);
        }
    };

    navigator.permissions.query({ name: 'microphone' as PermissionName })
      .then((status) => {
        permissionStatus = status;
        setMicPermission(permissionStatus.state);
        permissionStatus.onchange = handlePermissionChange;
      })
      .catch((err) => {
        console.error("Error querying microphone permission:", err);
        setMicPermission('prompt'); // Fallback to prompting if query fails
      });
      
    return () => {
        if (permissionStatus) {
            permissionStatus.onchange = null;
        }
    };

  }, [isOpen]);

  // Effect for managing recognition lifecycle based on modal state and permission
  useEffect(() => {
    if (isOpen && micPermission === 'granted') {
      setupRecognition(); // Ensure recognition is set up before starting
      startListening();
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
      if (!isOpen) { // Reset state only when modal is closed
          setTranscript('');
          setStatus('idle');
      }
    };
  }, [isOpen, micPermission, startListening, setupRecognition]);


  // Effect to transition from processing to speaking
  useEffect(() => {
    if (prevIsLoading && !isLoading && status === 'processing') {
      setStatus('speaking');
    }
  }, [isLoading, prevIsLoading, status]);

  // Effect to return to listening after speaking
  useEffect(() => {
    if (status === 'speaking') {
      const checkSpeechEnd = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          clearInterval(checkSpeechEnd);
          setTranscript('');
          setStatus('idle');
          if (isOpen && micPermission === 'granted') {
              startListening();
          }
        }
      }, 250);
      return () => clearInterval(checkSpeechEnd);
    }
  }, [status, startListening, isOpen, micPermission]);

  if (!isOpen) return null;

  const getAvatarState = (): AvatarState => {
    if (status === 'listening' || status === 'error') return 'listening';
    if (status === 'processing' || isLoading) return 'processing';
    if (status === 'speaking') return 'speaking';
    return 'idle';
  };

  const handleEnableMicClick = () => {
    // This will trigger the browser permission prompt
    startListening();
  };

  const renderPermissionPrompt = () => (
      <div className="text-center">
          <Avatar state="idle" />
          <h2 className="text-2xl font-semibold text-white mt-8 mb-2">Enable Auditory Mode</h2>
          <p className="text-slate-400 max-w-sm mx-auto mb-6">
              To use voice commands, NEXUS requires permission to access your microphone. Your audio is not stored.
          </p>
          <button 
              onClick={handleEnableMicClick}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-md transition-colors"
          >
              Allow Microphone Access
          </button>
      </div>
  );

  const renderPermissionDenied = () => (
      <div className="text-center">
          <Avatar state="idle" />
          <h2 className="text-2xl font-semibold text-red-400 mt-8 mb-2">Microphone Access Denied</h2>
          <p className="text-slate-400 max-w-sm mx-auto">
              You have denied microphone access. To use Auditory Mode, please go to your browser's site settings and grant permission for this page.
          </p>
      </div>
  );
  
  const renderUnsupported = () => (
      <div className="text-center">
          <Avatar state="idle" />
          <h2 className="text-2xl font-semibold text-yellow-400 mt-8 mb-2">Browser Not Supported</h2>
          <p className="text-slate-400 max-w-sm mx-auto">
             Your browser does not support the Web Speech API, which is required for Auditory Mode. Please try a different browser like Chrome or Edge.
          </p>
      </div>
  );

  const renderMainUI = () => {
    const getStatusText = () => {
        switch (status) {
          case 'listening': return 'Listening...';
          case 'processing': return 'Thinking...';
          case 'speaking': return 'Responding...';
          case 'error': return transcript || 'An error occurred. Tap to try again.';
          default: return 'Tap to speak';
        }
    };
    
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full">
            <Avatar state={getAvatarState()} />
            <div className="text-center min-h-[5rem]">
              <p className={`text-2xl font-semibold transition-colors px-4 ${status === 'listening' ? 'text-cyan-400' : status === 'error' ? 'text-yellow-400' : 'text-slate-200'}`}>{transcript || getStatusText()}</p>
              {status === 'idle' && !transcript && <p className="text-slate-500 mt-2">The auditory channel is active.</p>}
            </div>
        </div>
    );
  };
  
  const renderContent = () => {
      switch(micPermission) {
          case 'loading':
              return <p className="text-slate-400">Initializing Auditory Channel...</p>;
          case 'unsupported':
              return renderUnsupported();
          case 'denied':
              return renderPermissionDenied();
          case 'prompt':
              return renderPermissionPrompt();
          case 'granted':
              return renderMainUI();
          default:
              return renderPermissionPrompt();
      }
  };

  const getContainerClickHandler = () => {
    // Allow clicking to re-initiate listening only if permission is granted and we are in an idle/error state
    if (micPermission === 'granted' && (status === 'idle' || status === 'error')) {
      return startListening;
    }
    return undefined;
  };
  
  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-2xl flex flex-col items-center justify-center z-50 animate-[fadeIn_0.5s_ease-out]" onClick={getContainerClickHandler()}>
      <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="absolute top-6 right-6 text-slate-400 hover:text-white text-4xl leading-none">&times;</button>
      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full p-4">
        {renderContent()}
      </div>
      <div className="w-full text-center p-6 text-xs text-slate-600 font-mono">
        NEXUS ARCHITECT: AUDITORY TELEPRESENCE ACTIVE
      </div>
    </div>
  );
};