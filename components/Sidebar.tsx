import React, { useState } from 'react';
import SidebarItem from './SidebarItem';
import { mainMenuItems, bottomMenuItems } from '../constants/menuItems';
import { SunIcon, MoonIcon, ChevronLeft, ChevronRight } from '../constants/icons';

interface SidebarProps {
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isExpanded, setIsExpanded, isDarkMode, toggleDarkMode }) => {
  const [activeItem, setActiveItem] = useState('Dashboard');

  return (
    <aside className={`fixed top-0 left-0 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 shadow-lg transition-all duration-300 ease-in-out z-10 ${isExpanded ? 'w-64' : 'w-20'}`}>
      <nav className="h-full flex flex-col">
        <div className="p-4 pb-2 flex justify-between items-center">
          <img src="https://picsum.photos/32/32" alt="Logo" className={`overflow-hidden transition-all ${isExpanded ? "w-8" : "w-0"}`}/>
          <button
            onClick={() => setIsExpanded(prev => !prev)}
            className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            {isExpanded ? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>

        <ul className="flex-1 px-3">
          {mainMenuItems.map((item, index) => (
            <SidebarItem
              key={index}
              {...item}
              expanded={isExpanded}
              activeItem={activeItem}
              setActiveItem={setActiveItem}
            />
          ))}
        </ul>

        <div className="border-t border-slate-200 dark:border-slate-700 p-3">
          <SidebarItem
              icon={isDarkMode ? <SunIcon /> : <MoonIcon />}
              text={isDarkMode ? "Light Mode" : "Dark Mode"}
              expanded={isExpanded}
              onClick={toggleDarkMode}
              activeItem={activeItem}
              setActiveItem={setActiveItem}
          />
          {bottomMenuItems.map((item, index) => (
             <SidebarItem
                key={index}
                {...item}
                expanded={isExpanded}
                activeItem={activeItem}
                setActiveItem={setActiveItem}
              />
          ))}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
