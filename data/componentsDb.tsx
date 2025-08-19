import React, { useState } from 'react';
import { MarketplaceComponent } from '../types';

// --- Preview Components ---

const PreviewStyledButton = () => (
  <button className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-colors">
    Click Me
  </button>
);

const PreviewInfoCard = () => (
    <div className="max-w-sm rounded-lg border border-slate-700 bg-slate-800/50 p-6 shadow-lg text-white transform scale-75">
        <h3 className="text-xl font-bold text-cyan-400 mb-2">Component Card</h3>
        <p className="text-slate-300">This is a responsive card component with a title and descriptive text. Perfect for showcasing features or information.</p>
    </div>
);

const PreviewInputField = () => (
    <div className="w-full max-w-sm">
        <label htmlFor="preview-input" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
        <input 
            type="email" 
            id="preview-input" 
            placeholder="you@example.com"
            className="w-full bg-slate-900/70 border border-slate-600 rounded-md py-2 px-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
        />
    </div>
);

const PreviewNavbar = () => (
     <nav className="w-full bg-slate-800/50 border-b border-slate-700 p-4 flex justify-between items-center text-white">
        <div className="text-lg font-bold text-cyan-400">Logo</div>
        <div className="flex items-center gap-4 text-sm">
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>Home</a>
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>About</a>
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>Contact</a>
        </div>
    </nav>
);

const PreviewDataTable = () => {
    const data = [
        { id: 1, name: 'Cygnus X-1', type: 'Stellar Black Hole', distance: '6,070 ly' },
        { id: 2, name: 'Sagittarius A*', type: 'Supermassive BH', distance: '25,640 ly' },
        { id: 3, name: 'Ton 618', type: 'Ultramassive BH', distance: '18.2 B ly' },
    ];
    return (
        <div className="w-full max-w-md bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden transform scale-75">
            <table className="w-full text-sm text-left text-slate-300">
                <thead className="text-xs text-slate-200 uppercase bg-slate-700/50">
                    <tr>
                        <th scope="col" className="px-4 py-2">Object</th>
                        <th scope="col" className="px-4 py-2">Type</th>
                        <th scope="col" className="px-4 py-2">Distance</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={item.id} className="border-b border-slate-700">
                            <td className="px-4 py-2 font-medium text-white">{item.name}</td>
                            <td className="px-4 py-2">{item.type}</td>
                            <td className="px-4 py-2">{item.distance}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const PreviewModalDialog = () => {
    return (
        <div className="relative w-96 h-56 bg-slate-800/50 border border-slate-700 rounded-lg p-6 flex flex-col justify-between transform scale-75">
            <div>
                <h3 className="text-xl font-bold text-cyan-400">Modal Title</h3>
                <p className="mt-2 text-sm text-slate-300">This is the content of the modal. It can be used to confirm actions or display important information.</p>
            </div>
            <div className="flex justify-end gap-2">
                <button className="px-4 py-1.5 text-sm bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-md transition-colors">Cancel</button>
                <button className="px-4 py-1.5 text-sm bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-md transition-colors">Confirm</button>
            </div>
        </div>
    );
};

const PreviewLoadingSpinner = () => (
    <div className="w-16 h-16 border-4 border-slate-500 border-t-cyan-400 rounded-full animate-spin"></div>
);

const PreviewTooltip = () => (
    <div className="relative group flex justify-center">
        <button className="px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg">Hover Me</button>
        <div className="absolute bottom-full mb-2 w-max px-3 py-1.5 text-sm bg-black text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            This is a tooltip!
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-black"></div>
        </div>
    </div>
);

const PreviewTabs = () => {
    const [activeTab, setActiveTab] = useState('Profile');
    const tabs = ['Profile', 'Dashboard', 'Settings'];
    return (
        <div className="w-full max-w-sm transform scale-90">
            <div className="border-b border-slate-700">
                <nav className="-mb-px flex gap-6" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`shrink-0 border-b-2 px-1 pb-2 text-sm font-medium ${activeTab === tab ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-300'}`}>
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="py-4">
                 <p className="text-slate-300">Content for {activeTab}</p>
            </div>
        </div>
    );
};


// --- Component Data ---

export const components: MarketplaceComponent[] = [
  {
    id: 'styled-button',
    name: 'Styled Button',
    category: 'Buttons',
    description: 'A stylish, accessible button with hover and focus states. Easily customizable with Tailwind CSS.',
    preview: PreviewStyledButton,
    code: `
export const StyledButton = () => (
  <button className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-colors">
    Click Me
  </button>
);
    `,
  },
  {
    id: 'info-card',
    name: 'Information Card',
    category: 'Cards',
    description: 'A responsive card for displaying information. Features a clean design with a subtle shadow and border.',
    preview: PreviewInfoCard,
    code: `
export const InfoCard = () => (
    <div className="max-w-sm rounded-lg border border-slate-700 bg-slate-800/50 p-6 shadow-lg text-white">
        <h3 className="text-xl font-bold text-cyan-400 mb-2">Component Card</h3>
        <p className="text-slate-300">This is a responsive card component with a title and descriptive text. Perfect for showcasing features or information.</p>
    </div>
);
    `,
  },
  {
    id: 'input-field',
    name: 'Input Field',
    category: 'Forms',
    description: 'A themed input field with proper labeling and focus states, matching the NEXUS Architect UI.',
    preview: PreviewInputField,
    code: `
export const InputField = () => (
    <div className="w-full max-w-sm">
        <label htmlFor="email-input" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
        <input 
            type="email" 
            id="email-input" 
            placeholder="you@example.com"
            className="w-full bg-slate-900/70 border border-slate-600 rounded-md py-2 px-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
        />
    </div>
);
    `,
  },
  {
    id: 'navbar',
    name: 'Simple Navbar',
    category: 'Navigation',
    description: 'A clean and simple navigation bar component with a logo and links.',
    preview: PreviewNavbar,
    code: `
export const Navbar = () => (
     <nav className="w-full bg-slate-800/50 border-b border-slate-700 p-4 flex justify-between items-center text-white">
        <div className="text-lg font-bold text-cyan-400">Logo</div>
        <div className="flex items-center gap-4 text-sm">
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>Home</a>
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>About</a>
            <a href="#" className="hover:text-cyan-300" onClick={e => e.preventDefault()}>Contact</a>
        </div>
    </nav>
);
    `
  },
  {
    id: 'data-table',
    name: 'Data Table',
    category: 'Data Display',
    description: 'A responsive table for displaying tabular data with a clean header and row styling.',
    preview: PreviewDataTable,
    code: `
export const DataTable = () => {
    const data = [
        { id: 1, name: 'Cygnus X-1', type: 'Stellar Black Hole', distance: '6,070 ly', status: 'Active' },
        { id: 2, name: 'Sagittarius A*', type: 'Supermassive BH', distance: '25,640 ly', status: 'Active' },
        { id: 3, name: 'Ton 618', type: 'Ultramassive BH', distance: '18.2 B ly', status: 'Active' },
        { id: 4, name: 'M87*', type: 'Supermassive BH', distance: '53.5 M ly', status: 'Inactive' },
    ];
    return (
        <div className="w-full max-w-lg bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left text-slate-300">
                <thead className="text-xs text-slate-200 uppercase bg-slate-700">
                    <tr>
                        <th scope="col" className="px-6 py-3">Object Name</th>
                        <th scope="col" className="px-6 py-3">Type</th>
                        <th scope="col" className="px-6 py-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => (
                        <tr key={item.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                            <td className="px-6 py-4 font-medium text-white">{item.name}</td>
                            <td className="px-6 py-4">{item.type}</td>
                            <td className="px-6 py-4">
                                <span className={\`px-2 py-1 text-xs rounded-full \${item.status === 'Active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}\`}>
                                    {item.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};`
  },
  {
    id: 'modal-dialog',
    name: 'Modal Dialog',
    category: 'Overlays',
    description: 'A reusable modal dialog component that overlays the screen. Requires state management (e.g., useState) to control visibility.',
    preview: PreviewModalDialog,
    code: `
export const ModalDialog = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-md border border-slate-700" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-cyan-400">{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="text-slate-300 mb-6">{children}</div>
                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 text-sm bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-md transition-colors">Cancel</button>
                    <button onClick={onClose} className="px-4 py-2 text-sm bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-md transition-colors">Confirm</button>
                </div>
            </div>
        </div>
    );
};`
  },
  {
    id: 'loading-spinner',
    name: 'Loading Spinner',
    category: 'Feedback',
    description: 'A simple, elegant loading spinner using CSS animations. Ideal for indicating background processes.',
    preview: PreviewLoadingSpinner,
    code: `
export const LoadingSpinner = ({ size = '8' }) => (
    <div className={\`w-\${size} h-\${size} border-4 border-slate-500 border-t-cyan-400 rounded-full animate-spin\`}></div>
);
`
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'Feedback',
    description: 'A pure CSS tooltip that appears on hover. Useful for providing extra information without cluttering the UI.',
    preview: PreviewTooltip,
    code: `
export const Tooltip = ({ text, children }) => (
    <div className="relative group flex justify-center">
        {children}
        <div className="absolute bottom-full mb-2 w-max px-3 py-1.5 text-sm bg-black text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {text}
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-black"></div>
        </div>
    </div>
);
`
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Layout',
    description: 'A clean, accessible tab component for organizing content. Requires state management for active tab.',
    preview: PreviewTabs,
    code: `
export const Tabs = () => {
    const [activeTab, setActiveTab] = React.useState('Profile');
    const tabs = ['Profile', 'Dashboard', 'Settings', 'Integrations'];
    
    return (
        <div className="w-full max-w-lg">
            <div className="border-b border-slate-700">
                <nav className="-mb-px flex gap-6" aria-label="Tabs">
                    {tabs.map(tab => (
                        <button 
                            key={tab} 
                            onClick={() => setActiveTab(tab)} 
                            className={\`shrink-0 border-b-2 px-1 pb-3 text-sm font-medium \${activeTab === tab 
                                ? 'border-cyan-500 text-cyan-400' 
                                : 'border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-300'}\`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="py-4 text-slate-300">
                 <p>Content for {activeTab}</p>
                 {/* Add content for each tab here */}
            </div>
        </div>
    );
};
`
  }
];