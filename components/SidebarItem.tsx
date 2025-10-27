import React, { useState, useEffect } from 'react';
import { MenuItemType } from '../types';
import { ChevronDown } from '../constants/icons';

interface SidebarItemProps extends MenuItemType {
  expanded: boolean;
  activeItem: string;
  setActiveItem: (text: string) => void;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  text,
  subItems,
  expanded,
  activeItem,
  setActiveItem,
  onClick,
}) => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const hasSubItems = subItems && subItems.length > 0;

  const isParentActive = activeItem === text || subItems?.some(sub => activeItem === sub.text);

  useEffect(() => {
    // Automatically open the submenu if one of its children is active
    if (isParentActive && hasSubItems) {
      setIsSubMenuOpen(true);
    }
  }, [isParentActive, hasSubItems]);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
    setActiveItem(text);
    if (hasSubItems) {
      setIsSubMenuOpen(prev => !prev);
    }
  };

  return (
    <>
      <li
        onClick={handleClick}
        className={`
          relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer
          transition-colors group
          ${
            isParentActive && !hasSubItems
              ? "bg-gradient-to-tr from-blue-200 to-blue-100 text-blue-800 dark:from-blue-800 dark:to-blue-700 dark:text-white"
              : "hover:bg-blue-50 text-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
          }
      `}
      >
        {icon}
        <span className={`overflow-hidden transition-all flex-1 ${expanded ? "w-40 ml-3" : "w-0"}`}>
          {text}
        </span>
        {hasSubItems && expanded && (
          <ChevronDown
            className={`w-4 h-4 transition-transform ${isSubMenuOpen ? 'rotate-180' : ''}`}
          />
        )}
        {!expanded && (
          <div
            className={`
              absolute left-full rounded-md px-2 py-1 ml-6
              bg-blue-100 text-blue-800 text-sm
              invisible opacity-20 -translate-x-3 transition-all
              group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
              dark:bg-slate-700 dark:text-slate-200
            `}
          >
            {text}
          </div>
        )}
      </li>
      {hasSubItems && expanded && (
        <div className={`transition-max-height duration-300 ease-in-out overflow-hidden ${isSubMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
          <ul className="pl-8 pr-3 text-sm">
            {subItems.map(subItem => (
              <li
                key={subItem.text}
                onClick={() => setActiveItem(subItem.text)}
                className={`py-2 px-3 my-1 rounded-md cursor-pointer transition-colors ${
                  activeItem === subItem.text
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-slate-700'
                }`}
              >
                {subItem.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default SidebarItem;
