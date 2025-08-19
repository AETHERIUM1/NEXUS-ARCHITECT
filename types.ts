declare module 'react' {
    interface InputHTMLAttributes<T> extends React.HTMLAttributes<T> {
        webkitdirectory?: string;
    }
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
}

export interface GroundingSource {
  uri: string;
  title: string;
}

// Represents a file that has been selected by the user for upload.
export interface UploadedFile {
  name: string;
  type: string;
  size: number;
  data?: string; // Data URL for UI previews, optional for storage
}

export interface Message {
  role: MessageRole;
  text: string;
  imageUrl?: string;
  sources?: GroundingSource[];
  files?: UploadedFile[]; // User messages can now have file attachments
}

// Types for Gemini API conversation history
export type Part = { text: string } | { inlineData: { mimeType: string; data: string } };

export interface History {
  role: 'user' | 'model';
  parts: Part[];
}

export interface VoiceOption {
  voiceURI: string;
  name: string;
  lang?: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
}

export interface Settings {
  theme: 'light' | 'dark';
  voiceURI: string | null;
  notificationSoundURI: string | null;
  speechRate: number;
  speechPitch: number;
  coreMemory: string;
  apiKeys: ApiKey[];
  activeApiKeyId: string | null;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  lastModified: number;
}

export type AvatarState = 'idle' | 'processing' | 'listening' | 'speaking';
export type AuditoryStatus = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';
export type SearchMode = 'none' | 'webSearch' | 'deepResearch';

export interface AICharacter {
  id: string;
  name: string;
  // New slider-based properties
  creativity: number; // Range 0-100
  formality: number; // Range 0-100
  humor: number; // Range 0-100
  // Existing text-based properties
  personality: string;
  backstory: string;
  communicationStyle: string;
  goals: string;
  scriptedResponses: Array<{
    trigger: string;
    response: string;
  }>;
}

export interface MarketplaceComponent {
  id: string;
  name: string;
  category: 'Navigation' | 'Cards' | 'Forms' | 'Buttons' | 'Data Display' | 'Overlays' | 'Feedback' | 'Layout';
  description: string;
  code: string;
  preview: React.FC;
}

// --- Web Speech API Types ---
export interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

export interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

export interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

export interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

export interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

export interface AppContextType {
  // State
  messages: Message[];
  conversations: Conversation[];
  currentConversationId: string | null;
  settings: Settings;
  isLoading: boolean;
  isProcessingFiles: boolean;
  isArchiveLibReady: boolean;
  error: string | null;
  promptFiles: UploadedFile[];
  isSettingsModalOpen: boolean;
  isMemoryModalOpen: boolean;
  isDeploymentModalOpen: boolean;
  isSystemStatusModalOpen: boolean;
  isEvolutionModalOpen: boolean;
  isTranscendenceModalOpen: boolean;
  isDataWeaverModalOpen: boolean;
  isNexusBuildsModalOpen: boolean;
  isArchitectureModalOpen: boolean;
  isTeamInterfaceModalOpen: boolean;
  isAuditoryModeOpen: boolean;
  isArchitectModeOpen: boolean;
  isBlueprintModalOpen: boolean;
  isCharacterForgeModalOpen: boolean;
  isAgentsModalOpen: boolean;
  isWorkspaceModalOpen: boolean;
  isLocalAIHubModalOpen: boolean;
  isTravelAgentModalOpen: boolean;
  isCameraModalOpen: boolean;
  isCanvasModalOpen: boolean;
  isComponentMarketplaceModalOpen: boolean;
  codeToDeploy: string | null;
  stopGenerationRef: React.MutableRefObject<boolean>;

  // Tool States
  isImageGenerationMode: boolean;
  isDeepThoughtMode: boolean;
  activeSearchMode: SearchMode;
  isStudyMode: boolean;

  // Actions
  handleSendMessage: (prompt: string, files: UploadedFile[]) => Promise<void>;
  addMessage: (message: Message) => void;
  updateLastMessage: (updates: Partial<Message>) => void;
  deleteMessage: (index: number) => void;
  setMessages: (messages: Message[]) => void;
  
  loadConversation: (id: string) => void;
  saveCurrentConversation: () => void;
  createNewConversation: () => void;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, newTitle: string) => void;
  importConversations: (imported: Conversation[]) => void;
  forkConversation: (fromIndex: number) => void;
  
  updateSettings: (newSettings: Partial<Settings>) => void;
  setIsLoading: (loading: boolean) => void;
  setIsProcessingFiles: (processing: boolean) => void;
  setError: (error: string | null) => void;
  setPromptFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;

  // Modal Setters
  setSettingsModalOpen: (isOpen: boolean) => void;
  setMemoryModalOpen: (isOpen: boolean) => void;
  setDeploymentModalOpen: (isOpen: boolean) => void;
  setSystemStatusModalOpen: (isOpen: boolean) => void;
  setEvolutionModalOpen: (isOpen: boolean) => void;
  setTranscendenceModalOpen: (isOpen: boolean) => void;
  setDataWeaverModalOpen: (isOpen: boolean) => void;
  setNexusBuildsModalOpen: (isOpen: boolean) => void;
  setArchitectureModalOpen: (isOpen: boolean) => void;
  setTeamInterfaceModalOpen: (isOpen: boolean) => void;
  setAuditoryModeOpen: (isOpen: boolean) => void;
  setArchitectModeOpen: (isOpen: boolean) => void;
  setBlueprintModalOpen: (isOpen: boolean) => void;
  setCharacterForgeModalOpen: (isOpen: boolean) => void;
  setAgentsModalOpen: (isOpen: boolean) => void;
  setWorkspaceModalOpen: (isOpen: boolean) => void;
  setLocalAIHubModalOpen: (isOpen: boolean) => void;
  setTravelAgentModalOpen: (isOpen: boolean) => void;
  setCameraModalOpen: (isOpen: boolean) => void;
  setCanvasModalOpen: (isOpen: boolean) => void;
  setComponentMarketplaceModalOpen: (isOpen: boolean) => void;

  // Tool Setters
  setIsImageGenerationMode: (isActive: boolean) => void;
  setIsDeepThoughtMode: (isActive: boolean) => void;
  setActiveSearchMode: React.Dispatch<React.SetStateAction<SearchMode>>;
  setIsStudyMode: (isActive: boolean) => void;

  // Global Actions
  stopGeneration: () => void;
  openDeploymentModal: (code: string) => void;
  submitEvolutionDirective: (type: 'healing' | 'evolution', text: string) => void;
  getComponentSuggestions: () => Promise<string[]>;
  getActiveApiKey: () => string | null;
}