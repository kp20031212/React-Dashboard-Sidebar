
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import useDarkMode from './hooks/useDarkMode';

const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  useEffect(() => {
    // This is to handle the initial render theme flash
    const body = document.body;
    body.classList.add('transition-colors', 'duration-500');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      body.classList.add('dark:bg-slate-900', 'bg-gray-50');
    } else {
      document.documentElement.classList.remove('dark');
      body.classList.remove('dark:bg-slate-900');
      body.classList.add('bg-gray-50');
    }
  }, [isDarkMode]);
  
  return (
    <div className={`flex min-h-screen font-sans ${isDarkMode ? 'dark' : ''}`}>
      <Sidebar 
        isExpanded={isSidebarExpanded} 
        setIsExpanded={setIsSidebarExpanded} 
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <main className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300 ease-in-out ${isSidebarExpanded ? 'ml-64' : 'ml-20'}`}>
        <div className="w-full max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">Welcome to your dashboard. Here's a placeholder for your main content.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-2">Analytics Overview</h2>
              <p className="text-slate-500 dark:text-slate-400">Content for analytics goes here.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-2">Recent Documents</h2>
              <p className="text-slate-500 dark:text-slate-400">List of recent documents...</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
