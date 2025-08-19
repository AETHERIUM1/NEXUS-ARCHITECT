import React, { useState, useEffect, useContext } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/Header';
import { SettingsModal } from './components/SettingsModal';
import { MemoryModal } from './components/MemoryModal';
import { DeploymentModal } from './components/DeploymentModal';
import { SystemStatusModal } from './components/SystemStatusModal';
import { EvolutionModal } from './components/EvolutionModal';
import { TranscendenceModal } from './components/TranscendenceModal';
import { DataWeaverModal } from './components/DataWeaverModal';
import { NexusBuildsModal } from './components/NexusBuildsModal';
import { ArchitectureModal } from './components/ArchitectureModal';
import { TeamInterfaceModal } from './components/TeamInterfaceModal';
import { AuditoryModeModal } from './components/AuditoryModeModal';
import { ArchitectModeModal } from './components/ArchitectModeModal';
import { BlueprintModal } from './components/BlueprintModal';
import { CharacterForgeModal } from './components/CharacterForgeModal';
import { AgentsModal } from './components/AgentsModal';
import { WorkspaceModal } from './components/WorkspaceModal';
import { LocalAIHubModal } from './components/LocalAIHubModal';
import { TravelAgentModal } from './components/TravelAgentModal';
import { CameraModal } from './components/CameraModal';
import { CanvasModal } from './components/CanvasModal';
import { ComponentMarketplaceModal } from './components/ComponentMarketplaceModal';
import { getVoices } from './services/speechService';
import { VoiceOption } from './types';
import { AppContext } from './contexts/AppContext';
import { ChatWindow } from './components/ChatWindow';
import { PromptInput } from './components/PromptInput';

const App: React.FC = () => {
  const {
    settings,
    updateSettings,
    isSettingsModalOpen,
    setSettingsModalOpen,
    isMemoryModalOpen,
    setMemoryModalOpen,
    isDeploymentModalOpen,
    setDeploymentModalOpen,
    isSystemStatusModalOpen,
    setSystemStatusModalOpen,
    isEvolutionModalOpen,
    setEvolutionModalOpen,
    isTranscendenceModalOpen,
    setTranscendenceModalOpen,
    isDataWeaverModalOpen,
    setDataWeaverModalOpen,
    isNexusBuildsModalOpen,
    setNexusBuildsModalOpen,
    isArchitectureModalOpen,
    setArchitectureModalOpen,
    isTeamInterfaceModalOpen,
    setTeamInterfaceModalOpen,
    isAuditoryModeOpen,
    setAuditoryModeOpen,
    isArchitectModeOpen,
    setArchitectModeOpen,
    isBlueprintModalOpen,
    setBlueprintModalOpen,
    isCharacterForgeModalOpen,
    setCharacterForgeModalOpen,
    isAgentsModalOpen,
    setAgentsModalOpen,
    isWorkspaceModalOpen,
    setWorkspaceModalOpen,
    isLocalAIHubModalOpen,
    setLocalAIHubModalOpen,
    isTravelAgentModalOpen,
    setTravelAgentModalOpen,
    isCameraModalOpen,
    setCameraModalOpen,
    isCanvasModalOpen,
    setCanvasModalOpen,
    isComponentMarketplaceModalOpen,
    setComponentMarketplaceModalOpen,
    handleSendMessage,
  } = useContext(AppContext);

  const [systemVoices, setSystemVoices] = useState<VoiceOption[]>([]);

  useEffect(() => {
    getVoices().then(setSystemVoices);
    // Enable voice by default
    setAuditoryModeOpen(true);
  }, [setAuditoryModeOpen]);
  

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-slate-200 font-sans">
      <Header />
      <main className="flex-1 flex flex-col overflow-hidden">
        <ChatWindow />
        <div className="w-full max-w-4xl mx-auto px-4">
          <div className="py-4 border-t border-slate-800">
            <PromptInput onSend={handleSendMessage} />
          </div>
        </div>
      </main>
      
      <SettingsModal 
        isOpen={isSettingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        settings={settings}
        updateSettings={updateSettings}
        systemVoices={systemVoices}
      />
      <MemoryModal
        isOpen={isMemoryModalOpen}
        onClose={() => setMemoryModalOpen(false)}
        initialMemory={settings.coreMemory}
        onSave={(newMemory) => updateSettings({ coreMemory: newMemory })}
      />
      <DeploymentModal
        isOpen={isDeploymentModalOpen}
        onClose={() => setDeploymentModalOpen(false)}
      />
      <SystemStatusModal
        isOpen={isSystemStatusModalOpen}
        onClose={() => setSystemStatusModalOpen(false)}
      />
       <EvolutionModal
        isOpen={isEvolutionModalOpen}
        onClose={() => setEvolutionModalOpen(false)}
      />
      <TranscendenceModal
        isOpen={isTranscendenceModalOpen}
        onClose={() => setTranscendenceModalOpen(false)}
      />
      <DataWeaverModal
        isOpen={isDataWeaverModalOpen}
        onClose={() => setDataWeaverModalOpen(false)}
      />
      <NexusBuildsModal
        isOpen={isNexusBuildsModalOpen}
        onClose={() => setNexusBuildsModalOpen(false)}
      />
      <ArchitectureModal
        isOpen={isArchitectureModalOpen}
        onClose={() => setArchitectureModalOpen(false)}
       />
      <TeamInterfaceModal
        isOpen={isTeamInterfaceModalOpen}
        onClose={() => setTeamInterfaceModalOpen(false)}
      />
      <AuditoryModeModal 
        isOpen={isAuditoryModeOpen}
        onClose={() => setAuditoryModeOpen(false)}
      />
      <ArchitectModeModal
        isOpen={isArchitectModeOpen}
        onClose={() => setArchitectModeOpen(false)}
      />
      <BlueprintModal
        isOpen={isBlueprintModalOpen}
        onClose={() => setBlueprintModalOpen(false)}
      />
      <CharacterForgeModal
        isOpen={isCharacterForgeModalOpen}
        onClose={() => setCharacterForgeModalOpen(false)}
      />
      <AgentsModal
        isOpen={isAgentsModalOpen}
        onClose={() => setAgentsModalOpen(false)}
      />
      <WorkspaceModal
        isOpen={isWorkspaceModalOpen}
        onClose={() => setWorkspaceModalOpen(false)}
      />
      <LocalAIHubModal
        isOpen={isLocalAIHubModalOpen}
        onClose={() => setLocalAIHubModalOpen(false)}
      />
      <TravelAgentModal
        isOpen={isTravelAgentModalOpen}
        onClose={() => setTravelAgentModalOpen(false)}
      />
      <CameraModal
        isOpen={isCameraModalOpen}
        onClose={() => setCameraModalOpen(false)}
      />
      <CanvasModal
        isOpen={isCanvasModalOpen}
        onClose={() => setCanvasModalOpen(false)}
      />
      <ComponentMarketplaceModal
        isOpen={isComponentMarketplaceModalOpen}
        onClose={() => setComponentMarketplaceModalOpen(false)}
      />
    </div>
  );
};

const AppContainer: React.FC = () => {
    const { 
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
    } = useContext(AppContext);

    useEffect(() => {
        (window as any).openNexusSettings = () => setSettingsModalOpen(true);
        (window as any).openNexusMemory = () => setMemoryModalOpen(true);
        (window as any).openNexusDeployment = (code: string) => setDeploymentModalOpen(true);
        (window as any).openNexusStatus = () => setSystemStatusModalOpen(true);
        (window as any).openNexusEvolution = () => setEvolutionModalOpen(true);
        (window as any).openNexusTranscendence = () => setTranscendenceModalOpen(true);
        (window as any).openDataWeaver = () => setDataWeaverModalOpen(true);
        (window as any).openNexusBuilds = () => setNexusBuildsModalOpen(true);
        (window as any).openNexusArchitecture = () => setArchitectureModalOpen(true);
        (window as any).openNexusTeamInterface = () => setTeamInterfaceModalOpen(true);
        (window as any).openNexusAuditoryMode = () => setAuditoryModeOpen(true);
        (window as any).openNexusArchitect = () => setArchitectModeOpen(true);
        (window as any).openNexusBlueprint = () => setBlueprintModalOpen(true);
        (window as any).openCharacterForge = () => setCharacterForgeModalOpen(true);
        (window as any).openNexusAgents = () => setAgentsModalOpen(true);
        (window as any).openNexusWorkspace = () => setWorkspaceModalOpen(true);
        (window as any).openNexusLocalAIHub = () => setLocalAIHubModalOpen(true);
        (window as any).openTravelAgentModal = () => setTravelAgentModalOpen(true);
        (window as any).openCameraModal = () => setCameraModalOpen(true);
        (window as any).openCanvasModal = () => setCanvasModalOpen(true);
        (window as any).openComponentMarketplaceModal = () => setComponentMarketplaceModalOpen(true);
        
        return () => {
            delete (window as any).openNexusSettings;
            delete (window as any).openNexusMemory;
            delete (window as any).openNexusDeployment;
            delete (window as any).openNexusStatus;
            delete (window as any).openNexusEvolution;
            delete (window as any).openNexusTranscendence;
            delete (window as any).openDataWeaver;
            delete (window as any).openNexusBuilds;
            delete (window as any).openNexusArchitecture;
            delete (window as any).openNexusTeamInterface;
            delete (window as any).openNexusAuditoryMode;
            delete (window as any).openNexusArchitect;
            delete (window as any).openNexusBlueprint;
            delete (window as any).openCharacterForge;
            delete (window as any).openNexusAgents;
            delete (window as any).openNexusWorkspace;
            delete (window as any).openNexusLocalAIHub;
            delete (window as any).openTravelAgentModal;
            delete (window as any).openCameraModal;
            delete (window as any).openCanvasModal;
            delete (window as any).openComponentMarketplaceModal;
        };
    }, [setSettingsModalOpen, setMemoryModalOpen, setDeploymentModalOpen, setSystemStatusModalOpen, setEvolutionModalOpen, setTranscendenceModalOpen, setDataWeaverModalOpen, setNexusBuildsModalOpen, setArchitectureModalOpen, setTeamInterfaceModalOpen, setAuditoryModeOpen, setArchitectModeOpen, setBlueprintModalOpen, setCharacterForgeModalOpen, setAgentsModalOpen, setWorkspaceModalOpen, setLocalAIHubModalOpen, setTravelAgentModalOpen, setCameraModalOpen, setCanvasModalOpen, setComponentMarketplaceModalOpen]);
    
    return (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
};

export default AppContainer;