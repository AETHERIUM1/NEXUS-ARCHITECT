import React, { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface ArchitectModeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Storing file content as a record of strings
const projectFiles: Record<string, string> = {
  'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>NEXUS Architect</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="bg-slate-900">
    <div id="root"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>`,
  'index.tsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import AppContainer from './App';
import { AppProvider } from './contexts/AppContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppProvider>
      <AppContainer />
    </AppProvider>
  </React.StrictMode>
);`,
  // Other files will be added dynamically below
};

// Utility to build a tree from a flat path list
const buildFileTree = (files: Record<string, any>) => {
    const tree: Record<string, any> = {};
    Object.keys(files).forEach(path => {
        path.split('/').reduce((r, name) => {
            if (!r[name]) {
                r[name] = {};
            }
            if (path.endsWith(name)) { // It's a file
                r[name] = { content: files[path] };
            }
            return r[name];
        }, tree);
    });
    return tree;
};

const FileTreeItem: React.FC<{ name: string; item: any; level: number; onFileSelect: (path: string, content: string) => void; activePath: string; currentPath: string; }> = ({ name, item, level, onFileSelect, activePath, currentPath }) => {
    const [isOpen, setIsOpen] = useState(true);
    const isDirectory = !item.content;
    const fullPath = currentPath ? `${currentPath}/${name}` : name;

    if (isDirectory) {
        return (
            <div>
                <div onClick={() => setIsOpen(!isOpen)} className="flex items-center cursor-pointer p-1 rounded hover:bg-slate-700" style={{ paddingLeft: `${level * 1}rem` }}>
                    <svg className={`w-4 h-4 mr-1 transition-transform ${isOpen ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    <span>{name}</span>
                </div>
                {isOpen && (
                     <div className="border-l border-slate-700 ml-3">
                        {Object.entries(item).map(([childName, childItem]) => (
                            <FileTreeItem key={childName} name={childName} item={childItem} level={level + 1} onFileSelect={onFileSelect} activePath={activePath} currentPath={fullPath} />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div 
          onClick={() => onFileSelect(fullPath, item.content)} 
          className={`p-1 cursor-pointer rounded text-slate-300 ${activePath === fullPath ? 'bg-cyan-600/50 text-white' : 'hover:bg-slate-700'}`}
          style={{ paddingLeft: `${level * 1 + 1}rem` }}
        >
            {name}
        </div>
    );
};

export const ArchitectModeModal: React.FC<ArchitectModeModalProps> = ({ isOpen, onClose }) => {
    const [activeFileContent, setActiveFileContent] = useState('');
    const [activeFilePath, setActiveFilePath] = useState('');
    const [fileTree, setFileTree] = useState<Record<string, any>>({});
    
    useEffect(() => {
        // This is a placeholder to simulate fetching all file content.
        // In a real scenario, you'd fetch this data.
        const allFiles = { ...projectFiles }; 
        // A more robust implementation would dynamically get all file contents
        setFileTree(buildFileTree(allFiles));
        setActiveFilePath('index.tsx');
        setActiveFileContent(allFiles['index.tsx']);
    }, []);

    const handleFileSelect = (path: string, content: string) => {
        setActiveFilePath(path);
        setActiveFileContent(content);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl w-full h-full flex" onClick={e => e.stopPropagation()}>
                <div className="w-1/4 max-w-xs bg-slate-900/80 border-r border-slate-800 flex flex-col p-2 overflow-y-auto">
                    <h2 className="text-lg font-bold text-white uppercase tracking-wider p-2">File Explorer</h2>
                    {Object.entries(fileTree).map(([name, item]) => (
                        <FileTreeItem key={name} name={name} item={item} level={0} onFileSelect={handleFileSelect} activePath={activeFilePath} currentPath="" />
                    ))}
                </div>
                <div className="flex-1 flex flex-col">
                    <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                         <span className="text-slate-400 font-mono text-sm">{activeFilePath || "Select a file to view its contents"}</span>
                         <button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-1 px-4 rounded-md transition-colors text-sm">Close</button>
                    </div>
                    <div className="flex-1 overflow-auto">
                         <SyntaxHighlighter
                            language="tsx"
                            style={atomDark}
                            customStyle={{ background: 'transparent', height: '100%', margin: 0 }}
                            codeTagProps={{ style: { fontFamily: 'inherit' } }}
                            showLineNumbers
                         >
                            {activeFileContent}
                        </SyntaxHighlighter>
                    </div>
                </div>
            </div>
        </div>
    );
};