import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { exportToMarkdown, exportConversationsToJson, exportSingleConversationToJson, importFromMarkdown } from '../utils/export';
import { Conversation } from '../types';

const RenameIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);

export const ConversationManager: React.FC = () => {
    const { 
        conversations, 
        currentConversationId, 
        createNewConversation, 
        loadConversation, 
        deleteConversation, 
        renameConversation, 
        messages, 
        importConversations 
    } = useContext(AppContext);
    
    const [isOpen, setIsOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState('');
    
    const dropdownRef = useRef<HTMLDivElement>(null);
    const importFileInputRef = useRef<HTMLInputElement>(null);
    const importMarkdownInputRef = useRef<HTMLInputElement>(null);
    const renameInputRef = useRef<HTMLInputElement>(null);

    const sortedConversations = [...conversations].sort((a, b) => b.lastModified - a.lastModified);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (editingId && renameInputRef.current) {
            renameInputRef.current.focus();
            renameInputRef.current.select();
        }
    }, [editingId]);

    const handleCreateNew = () => {
        createNewConversation();
        setIsOpen(false);
    };

    const handleLoad = (id: string) => {
        if (editingId === id) return; // Don't switch convo while editing title
        loadConversation(id);
        setIsOpen(false);
    };
    
    const handleRenameStart = (conv: Conversation) => {
        setEditingId(conv.id);
        setEditingTitle(conv.title);
    };

    const handleRenameConfirm = () => {
        if (editingId && editingTitle.trim()) {
            renameConversation(editingId, editingTitle.trim());
        }
        setEditingId(null);
    };

    const handleRenameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleRenameConfirm();
        } else if (e.key === 'Escape') {
            setEditingId(null);
        }
    };


    const handleExport = () => {
        const currentTitle = conversations.find(c => c.id === currentConversationId)?.title || 'Untitled Conversation';
        exportToMarkdown(messages, currentTitle);
        setIsOpen(false);
    }

    const handleExportAll = () => {
        exportConversationsToJson(conversations);
        setIsOpen(false);
    };

    const handleJsonImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text !== 'string') throw new Error("File could not be read");
                
                const importedData = JSON.parse(text);
                const conversationsToImport: Conversation[] = Array.isArray(importedData) ? importedData : [importedData];

                if (conversationsToImport.every(c => c.id && c.title && c.messages)) {
                     importConversations(conversationsToImport);
                } else {
                    alert("Invalid conversation file format.");
                }
            } catch (error) {
                console.error("Failed to import conversations:", error);
                alert("Failed to import file. Please ensure it's a valid JSON export from NEXUS.");
            }
        };
        reader.readAsText(file);
        setIsOpen(false);
        if (event.target) event.target.value = ''; // Reset file input
    };
    
    const handleMarkdownImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text !== 'string') throw new Error("File could not be read");
                
                const newConversation = importFromMarkdown(text, file.name);

                if (newConversation.messages.length > 0) {
                     importConversations([newConversation]);
                     loadConversation(newConversation.id);
                } else {
                    alert("Could not find any valid messages in the Markdown file.");
                }
            } catch (error) {
                console.error("Failed to import from Markdown:", error);
                alert("Failed to import file. Please ensure it's a valid Markdown export from NEXUS.");
            }
        };
        reader.readAsText(file);
        setIsOpen(false);
        if (event.target) event.target.value = ''; // Reset file input
    };
    
    return (
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-300/70 hover:bg-slate-600/50 dark:hover:bg-slate-600/50 light:hover:bg-slate-400/70 transition-colors">
                <span>Sessions</span>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-72 bg-slate-800 dark:bg-slate-800 light:bg-white border border-slate-700 dark:border-slate-700 light:border-slate-300 rounded-lg shadow-2xl z-40 overflow-hidden">
                    <div className="p-2 space-y-1">
                         <button onClick={handleCreateNew} className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-100 transition-colors flex items-center gap-2">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                            New Session
                         </button>
                         <button onClick={handleExport} className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-100 transition-colors flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            Export Current as Markdown
                         </button>
                         <button onClick={handleExportAll} className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-100 transition-colors flex items-center gap-2">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M10.757 16.97l3.328-3.329a1 1 0 000-1.414l-3.328-3.329a1 1 0 00-1.414 1.414l1.62 1.62H5a1 1 0 100 2h5.963l-1.62 1.621a1 1 0 001.414 1.414zM16 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z" /></svg>
                            Export All to JSON
                         </button>
                         <input type="file" ref={importFileInputRef} onChange={handleJsonImport} className="hidden" accept=".json" />
                         <button onClick={() => importFileInputRef.current?.click()} className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-100 transition-colors flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.243 3.03l-3.328 3.329a1 1 0 000 1.414l3.328 3.329a1 1 0 001.414-1.414l-1.62-1.62H15a1 1 0 100-2H9.037l1.62-1.621a1 1 0 00-1.414-1.414zM4 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z" /></svg>
                            Import from JSON
                         </button>
                         <input type="file" ref={importMarkdownInputRef} onChange={handleMarkdownImport} className="hidden" accept=".md,.markdown,.txt" />
                         <button onClick={() => importMarkdownInputRef.current?.click()} className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-100 transition-colors flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.243 3.03l-3.328 3.329a1 1 0 000 1.414l3.328 3.329a1 1 0 001.414-1.414l-1.62-1.62H15a1 1 0 100-2H9.037l1.62-1.621a1 1 0 00-1.414-1.414zM4 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z" /></svg>
                            Import from Markdown
                         </button>
                    </div>
                    <hr className="border-slate-700 dark:border-slate-700 light:border-slate-200"/>
                    <div className="p-2 max-h-60 overflow-y-auto">
                        {sortedConversations.map(conv => (
                            <div key={conv.id} className={`group flex items-center justify-between p-2 rounded-md text-sm transition-colors ${currentConversationId === conv.id ? 'bg-cyan-600/50' : 'hover:bg-slate-700/80 dark:hover:bg-slate-700/80 light:hover:bg-slate-100'}`}>
                                {editingId === conv.id ? (
                                    <input
                                        ref={renameInputRef}
                                        type="text"
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        onBlur={handleRenameConfirm}
                                        onKeyDown={handleRenameKeyDown}
                                        className="flex-grow bg-slate-600 text-white p-1 -m-1 rounded-md text-sm outline-none ring-2 ring-cyan-500"
                                    />
                                ) : (
                                    <button onClick={() => handleLoad(conv.id)} className="flex-grow text-left truncate">
                                        {conv.title}
                                    </button>
                                )}
                                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button title="Rename Session" onClick={(e) => { e.stopPropagation(); handleRenameStart(conv); }} className="p-1 hover:text-white"><RenameIcon /></button>
                                    <button title="Export Session" onClick={(e) => { e.stopPropagation(); exportSingleConversationToJson(conv); }} className="p-1 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M10.757 16.97l3.328-3.329a1 1 0 000-1.414l-3.328-3.329a1 1 0 00-1.414 1.414l1.62 1.62H5a1 1 0 100 2h5.963l-1.62 1.621a1 1 0 001.414 1.414zM16 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1z" /></svg></button>
                                    <button title="Delete Session" onClick={(e) => { e.stopPropagation(); if(confirm('Are you sure you want to delete this session?')) { deleteConversation(conv.id); } }} className="p-1 hover:text-red-400"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};