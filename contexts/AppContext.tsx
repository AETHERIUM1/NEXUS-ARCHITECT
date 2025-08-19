import React, { createContext, useState, useCallback, useRef, useEffect } from 'react';
import { Message, Settings, Conversation, MessageRole, UploadedFile, History, Part, SearchMode, AppContextType, ApiKey } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import { INITIAL_MESSAGE, NEXUS_SYSTEM_PROMPT } from '../constants';
import { getStreamingChatResponse, generateImage, getComponentCategorySuggestions } from '../services/geminiService';
import { speak, playSound } from '../services/speechService';
import { getMimeType } from '../utils/fileUtils';

// --- Storage Limits ---
const MAX_CONVERSATIONS_STORED = 50;
const MAX_MESSAGES_PER_CONVERSATION_STORED = 100;

export const AppContext = createContext<AppContextType>(null!);

const DEFAULT_SETTINGS: Settings = {
  theme: 'dark',
  voiceURI: null,
  notificationSoundURI: null,
  speechRate: 1,
  speechPitch: 1.1,
  coreMemory: '',
  apiKeys: [],
  activeApiKeyId: null,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useLocalStorage<Settings>('nexus-settings', DEFAULT_SETTINGS);
  const [conversations, setConversations] = useLocalStorage<Conversation[]>('nexus-conversations', []);
  const [currentConversationId, setCurrentConversationId] = useLocalStorage<string | null>('nexus-current-conversation-id', null);
  
  const [messages, setMessagesState] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isProcessingFiles, setIsProcessingFiles] = useState<boolean>(false);
  const [isArchiveLibReady, setIsArchiveLibReady] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [promptFiles, setPromptFiles] = useState<UploadedFile[]>([]);
  
  // Modal states
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [isMemoryModalOpen, setMemoryModalOpen] = useState(false);
  const [isDeploymentModalOpen, setDeploymentModalOpen] = useState(false);
  const [isSystemStatusModalOpen, setSystemStatusModalOpen] = useState(false);
  const [isEvolutionModalOpen, setEvolutionModalOpen] = useState(false);
  const [isTranscendenceModalOpen, setTranscendenceModalOpen] = useState(false);
  const [isDataWeaverModalOpen, setDataWeaverModalOpen] = useState(false);
  const [isNexusBuildsModalOpen, setNexusBuildsModalOpen] = useState(false);
  const [isArchitectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [isTeamInterfaceModalOpen, setTeamInterfaceModalOpen] = useState(false);
  const [isAuditoryModeOpen, setAuditoryModeOpen] = useState(false);
  const [isArchitectModeOpen, setArchitectModeOpen] = useState(false);
  const [isBlueprintModalOpen, setBlueprintModalOpen] = useState(false);
  const [isCharacterForgeModalOpen, setCharacterForgeModalOpen] = useState(false);
  const [isAgentsModalOpen, setAgentsModalOpen] = useState(false);
  const [isWorkspaceModalOpen, setWorkspaceModalOpen] = useState(false);
  const [isLocalAIHubModalOpen, setLocalAIHubModalOpen] = useState(false);
  const [isTravelAgentModalOpen, setTravelAgentModalOpen] = useState(false);
  const [isCameraModalOpen, setCameraModalOpen] = useState(false);
  const [isCanvasModalOpen, setCanvasModalOpen] = useState(false);
  const [isComponentMarketplaceModalOpen, setComponentMarketplaceModalOpen] = useState(false);
  const [codeToDeploy, setCodeToDeploy] = useState<string | null>(null);

  // Tool states
  const [isImageGenerationMode, setIsImageGenerationMode] = useState(false);
  const [isDeepThoughtMode, setIsDeepThoughtMode] = useState(false);
  const [activeSearchMode, setActiveSearchMode] = useState<SearchMode>('none');
  const [isStudyMode, setIsStudyMode] = useState(false);
  
  const stopGenerationRef = useRef<boolean>(false);

  // Effect to initialize libarchive.js safely
  useEffect(() => {
    const initLibArchive = () => {
        if ((window as any).libarchive) {
            // This is required for the library to fetch its WASM file from a different origin (the CDN).
            (window as any).libarchive.use_cors_for_wasm = true;
            setIsArchiveLibReady(true);
            return true;
        }
        return false;
    };

    if (initLibArchive()) {
        return; // Already loaded
    }

    // Poll for the library to be available
    const intervalId = setInterval(() => {
        if (initLibArchive()) {
            clearInterval(intervalId);
        }
    }, 200);

    // Stop trying after 10 seconds to avoid an infinite loop
    const timeoutId = setTimeout(() => {
        clearInterval(intervalId);
    }, 10000);
    
    return () => {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
    };
}, []);

  // Load current conversation from storage on startup
  useEffect(() => {
    const activeConversation = conversations.find(c => c.id === currentConversationId);
    if (activeConversation) {
      setMessagesState(activeConversation.messages);
    } else if (conversations.length > 0) {
      // If current ID is invalid, load the most recent one
      const mostRecent = conversations.sort((a, b) => b.lastModified - a.lastModified)[0];
      setCurrentConversationId(mostRecent.id);
      setMessagesState(mostRecent.messages);
    } else {
      // No conversations exist, start a new one
      createNewConversation();
    }
  }, []); // Run once on mount

  const saveCurrentConversation = useCallback(() => {
    if (!currentConversationId) return;

    const now = Date.now();
    const currentConversation = conversations.find(c => c.id === currentConversationId);
    
    // Prune messages to prevent storage overload
    const messagesToSave = messages
      .slice(-MAX_MESSAGES_PER_CONVERSATION_STORED)
      .map(msg => {
        // **CRITICAL FIX for localStorage quota:** Strip large file data before saving.
        if (msg.files && msg.files.length > 0) {
          const filesWithoutData = msg.files.map(({ name, type, size }) => ({ name, type, size }));
          return { ...msg, files: filesWithoutData };
        }
        return msg;
      });

    if (currentConversation) {
        const updatedConversations = conversations.map(c =>
            c.id === currentConversationId
                ? { ...c, messages: messagesToSave, lastModified: now }
                : c
        ).sort((a, b) => b.lastModified - a.lastModified) // Keep it sorted
         .slice(0, MAX_CONVERSATIONS_STORED); // Prune old conversations
        setConversations(updatedConversations);
    }
  }, [messages, currentConversationId, conversations, setConversations]);

  // Auto-save whenever messages change
  useEffect(() => {
    if (currentConversationId) {
      saveCurrentConversation();
    }
  }, [messages, currentConversationId, saveCurrentConversation]);
  
  const setMessages = useCallback((newMessages: Message[]) => {
    setMessagesState(newMessages);
  }, []);

  const addMessage = useCallback((message: Message) => {
    setMessagesState(prev => [...prev, message]);
  }, []);

  const updateLastMessage = useCallback((updates: Partial<Message>) => {
    setMessagesState(prev => {
      const newMessages = [...prev];
      if (newMessages.length > 0) {
        newMessages[newMessages.length - 1] = { ...newMessages[newMessages.length - 1], ...updates };
      }
      return newMessages;
    });
  }, []);

  const deleteMessage = useCallback((indexToDelete: number) => {
    if (isLoading) return;
    setMessagesState(prev => prev.filter((_, index) => index !== indexToDelete));
  }, [isLoading]);

  const createNewConversation = useCallback(() => {
    const now = Date.now();
    const newConversation: Conversation = {
      id: `conv-${now}`,
      title: `New Session - ${new Date(now).toLocaleTimeString()}`,
      messages: [INITIAL_MESSAGE],
      createdAt: now,
      lastModified: now,
    };
    setConversations(prev => [newConversation, ...prev].slice(0, MAX_CONVERSATIONS_STORED));
    setCurrentConversationId(newConversation.id);
    setMessagesState(newConversation.messages);
  }, [setConversations, setCurrentConversationId]);

  const loadConversation = useCallback((id: string) => {
    const conversation = conversations.find(c => c.id === id);
    if (conversation) {
      setCurrentConversationId(id);
      setMessagesState(conversation.messages);
      setIsLoading(false);
      setError(null);
    }
  }, [conversations, setCurrentConversationId]);

  const deleteConversation = useCallback((id: string) => {
    const remainingConversations = conversations.filter(c => c.id !== id)
    setConversations(remainingConversations);
    
    if (currentConversationId === id) {
      if (remainingConversations.length > 0) {
        loadConversation(remainingConversations.sort((a,b) => b.lastModified - a.lastModified)[0].id);
      } else {
        createNewConversation();
      }
    }
  }, [conversations, currentConversationId, setConversations, loadConversation, createNewConversation]);

  const renameConversation = useCallback((id: string, newTitle: string) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, title: newTitle, lastModified: Date.now() } : c));
  }, [setConversations]);

  const importConversations = useCallback((imported: Conversation[]) => {
    setConversations(prev => {
      const existingIds = new Set(prev.map(c => c.id));
      const newConversations = imported.filter(c => {
        if (!c.id || !c.title || !c.messages) {
          console.warn('Skipping invalid conversation object on import:', c);
          return false;
        }
        if (existingIds.has(c.id)) {
          console.warn(`Skipping import of conversation with duplicate ID: ${c.id}`);
          return false;
        }
        return true;
      });
  
      const merged = [...prev, ...newConversations];
      return merged.sort((a, b) => b.lastModified - a.lastModified).slice(0, MAX_CONVERSATIONS_STORED);
    });
  }, [setConversations]);

  const forkConversation = useCallback((fromIndex: number) => {
    const currentConversation = conversations.find(c => c.id === currentConversationId);
    if (!currentConversation || isLoading) return;

    const messagesToFork = messages.slice(0, fromIndex + 1);
    const nexusForkMessage: Message = { 
      role: MessageRole.MODEL,
      text: 'Aetherium, a new causal timeline has been instantiated. Your directive for this new reality defines its trajectory.'
    };
    const finalMessages = [...messagesToFork, nexusForkMessage];
    
    const now = Date.now();
    const newConversation: Conversation = {
      id: `conv-${now}`,
      title: `Forked: ${currentConversation.title}`,
      messages: finalMessages,
      createdAt: now,
      lastModified: now,
    };

    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    setMessagesState(finalMessages);
    setIsLoading(false);
    setError(null);
  }, [conversations, currentConversationId, isLoading, messages, setConversations, setCurrentConversationId]);
  
  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const stopGeneration = () => {
    stopGenerationRef.current = true;
  };

  const getActiveApiKey = (): string | null => {
    const activeKey = settings.apiKeys.find(k => k.id === settings.activeApiKeyId);
    return activeKey ? activeKey.key : null;
  };

  const handleSendMessage = useCallback(async (prompt: string, files: UploadedFile[]) => {
    if ((!prompt.trim() && files.length === 0) || isLoading) return;

    const activeApiKey = getActiveApiKey();
    if (!activeApiKey) {
        const errorMsg = "No active Gemini API Key. Please add and select a key in Configuration.";
        setError(errorMsg);
        addMessage({ role: MessageRole.MODEL, text: errorMsg });
        setSettingsModalOpen(true);
        return;
    }

    setIsLoading(true);
    setError(null);
    stopGenerationRef.current = false;

    try {
        setPromptFiles([]);
        const filesToProcess: UploadedFile[] = [];
        const skippedFiles: string[] = [];

        for (const file of files) {
            const mimeType = getMimeType(file);
            if (mimeType !== 'application/octet-stream') {
                filesToProcess.push(file);
            } else {
                console.warn(`Skipping file with unsupported MIME type: ${file.name} (${mimeType})`);
                skippedFiles.push(file.name);
            }
        }

        let systemInstruction = NEXUS_SYSTEM_PROMPT;
        if (settings.coreMemory && settings.coreMemory.trim().length > 0) {
            systemInstruction += `\n\n--- CORE MEMORY DIRECTIVES ---\nRemember and apply the following user-provided directives in all your responses:\n${settings.coreMemory}\n--- END OF DIRECTIVES ---`;
        }
        
        if (isDeepThoughtMode) {
            systemInstruction = `Take your time, think step-by-step, and provide a comprehensive, deeply reasoned response. Prioritize accuracy and detail over speed.\n\n${systemInstruction}`;
        }
        if (activeSearchMode === 'deepResearch') {
            systemInstruction = `Conduct a thorough and deep investigation using multiple sources. Synthesize the information and provide a detailed, well-supported response with citations.\n\n${systemInstruction}`;
        }

        let finalPromptText = prompt;
        if (filesToProcess.length > 0) {
            if (isStudyMode) {
                finalPromptText = `Carefully study the content of the attached file(s) and use them as the primary context for your response. ${prompt || 'Please provide a detailed summary and analysis of the file(s).'}`;
            } else {
                const analysisInstruction = "Please analyze the attached file(s) and provide comprehensive feedback on the content.";
                if (prompt.trim()) {
                    finalPromptText = `${analysisInstruction} After your analysis, address the user's specific request: "${prompt}"`;
                } else {
                    finalPromptText = analysisInstruction;
                }
            }
        }

        const apiParts: Part[] = [];
        if (finalPromptText) {
            apiParts.push({ text: finalPromptText });
        }
        for (const file of filesToProcess) {
            if (!file.data) {
                console.error("File is missing data for API call:", file.name);
                continue;
            }
            const base64Data = file.data.split(',')[1];
            apiParts.push({
                inlineData: { mimeType: getMimeType(file), data: base64Data },
            });
        }

        let userMessageText = prompt;
        if (skippedFiles.length > 0) {
            const skippedMessage = `\n\n(System Note: The following files were skipped as their types are unsupported: ${skippedFiles.join(', ')})`;
            userMessageText += skippedMessage;
        }
        const userMessage: Message = { role: MessageRole.USER, text: userMessageText, files: filesToProcess };
        addMessage(userMessage);

        const modelMessage: Message = { role: MessageRole.MODEL, text: '' };
        addMessage(modelMessage);

        if (isImageGenerationMode && filesToProcess.length === 0) {
            const imageUrl = await generateImage(finalPromptText, activeApiKey);
            const modelMessageText = `Generated image: ${finalPromptText}`;
            updateLastMessage({ text: modelMessageText, imageUrl });
            speak(modelMessageText, settings.voiceURI, settings.speechRate, settings.speechPitch);
        } else {
            const history: History[] = messages
                .slice(0, -2) // Exclude user prompt and empty model response
                .map(msg => {
                    const parts: Part[] = [];
                    if (msg.text) parts.push({ text: msg.text });
                    if (msg.role === MessageRole.USER && msg.files) {
                        msg.files.forEach(file => {
                            if (file.data) {
                                parts.push({
                                    inlineData: { mimeType: getMimeType(file), data: file.data.split(',')[1] },
                                });
                            }
                        });
                    }
                    return {
                        role: msg.role,
                        parts: parts.length > 0 ? parts : [{ text: '' }],
                    };
                });

            const useSearch = activeSearchMode !== 'none';
            const stream = getStreamingChatResponse(apiParts, systemInstruction, history, useSearch, activeApiKey);
            let fullText = '';
            let finalSources: any[] = [];
            
            for await (const chunk of stream) {
                if (stopGenerationRef.current) break;
                fullText += chunk.text;
                if (chunk.sources) finalSources = [...chunk.sources];
                updateLastMessage({ text: fullText, sources: finalSources });
            }

            if (fullText) {
                playSound(settings.notificationSoundURI);
                speak(fullText, settings.voiceURI, settings.speechRate, settings.speechPitch);
            }
        }
    } catch (err) {
        console.error(err);
        let errorMessage = 'An error occurred. Please try again.';
        if (err instanceof Error) {
            errorMessage = `System Error: ${err.message}`;
        }
        setError(errorMessage);
        updateLastMessage({ text: errorMessage });
        speak(errorMessage, settings.voiceURI, settings.speechRate, settings.speechPitch);
    } finally {
        setIsLoading(false);
        stopGenerationRef.current = false;
        // Reset one-time toggles
        setIsImageGenerationMode(false);
    }
  }, [
    isLoading,
    messages,
    addMessage,
    updateLastMessage,
    setIsLoading,
    setError,
    stopGenerationRef,
    settings,
    setPromptFiles,
    isImageGenerationMode,
    isDeepThoughtMode,
    activeSearchMode,
    isStudyMode,
    saveCurrentConversation,
  ]);
  
  const openDeploymentModal = (code: string) => {
    setCodeToDeploy(code);
    setDeploymentModalOpen(true);
  };

  const submitEvolutionDirective = (type: 'healing' | 'evolution', text: string) => {
      if (!text.trim()) return;
      setEvolutionModalOpen(false);
      
      const directiveMessage: Message = {
          role: MessageRole.MODEL,
          text: `Aetherium, your directive has been assimilated. My self-${type} protocols are now integrating your request: "${text}". The change will manifest in my subsequent responses.`
      };
      addMessage(directiveMessage);
  };
  
  const getComponentSuggestions = async (): Promise<string[]> => {
    const activeKey = getActiveApiKey();
    if (!activeKey) {
        console.error("No active Gemini API key for component suggestions.");
        return [];
    }
      
    const relevantMessages = messages
        .slice(-6)
        .map(m => `${m.role === MessageRole.USER ? 'User' : 'Nexus'}: ${m.text}`)
        .join('\n\n');

    if (!relevantMessages.trim()) return [];
    
    try {
        const suggestions = await getComponentCategorySuggestions(relevantMessages, activeKey);
        return suggestions;
    } catch(e) {
        console.error("Error getting component suggestions in context:", e);
        return [];
    }
  };

  const value: AppContextType = {
    messages,
    conversations,
    currentConversationId,
    settings,
    isLoading,
    isProcessingFiles,
    isArchiveLibReady,
    error,
    promptFiles,
    isSettingsModalOpen,
    isMemoryModalOpen,
    isDeploymentModalOpen,
    isSystemStatusModalOpen,
    isEvolutionModalOpen,
    isTranscendenceModalOpen,
    isDataWeaverModalOpen,
    isNexusBuildsModalOpen,
    isArchitectureModalOpen,
    isTeamInterfaceModalOpen,
    isAuditoryModeOpen,
    isArchitectModeOpen,
    isBlueprintModalOpen,
    isCharacterForgeModalOpen,
    isAgentsModalOpen,
    isWorkspaceModalOpen,
    isLocalAIHubModalOpen,
    isTravelAgentModalOpen,
    isCameraModalOpen,
    isCanvasModalOpen,
    isComponentMarketplaceModalOpen,
    codeToDeploy,
    stopGenerationRef,
    isImageGenerationMode,
    isDeepThoughtMode,
    activeSearchMode,
    isStudyMode,
    handleSendMessage,
    addMessage,
    updateLastMessage,
    deleteMessage,
    setMessages,
    loadConversation,
    saveCurrentConversation,
    createNewConversation,
    deleteConversation,
    renameConversation,
    importConversations,
    forkConversation,
    updateSettings,
    setIsLoading,
    setIsProcessingFiles,
    setError,
    setPromptFiles,
    setSettingsModalOpen,
    setMemoryModalOpen,
    setDeploymentModalOpen,
    setSystemStatusModalOpen,
    setEvolutionModalOpen,
    setTranscendenceModalOpen,
    setDataWeaverModalOpen,
    setNexusBuildsModalOpen,
    setArchitectureModalOpen,
    setTeamInterfaceModalOpen,
    setAuditoryModeOpen,
    setArchitectModeOpen,
    setBlueprintModalOpen,
    setCharacterForgeModalOpen,
    setAgentsModalOpen,
    setWorkspaceModalOpen,
    setLocalAIHubModalOpen,
    setTravelAgentModalOpen,
    setCameraModalOpen,
    setCanvasModalOpen,
    setComponentMarketplaceModalOpen,
    setIsImageGenerationMode,
    setIsDeepThoughtMode,
    setActiveSearchMode,
    setIsStudyMode,
    stopGeneration,
    openDeploymentModal,
    submitEvolutionDirective,
    getComponentSuggestions,
    getActiveApiKey,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};