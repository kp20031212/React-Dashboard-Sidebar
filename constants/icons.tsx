import React from 'react';

// FIX: Explicitly type iconProps to ensure properties like strokeLinecap match the required SVG attribute types.
const iconProps: React.SVGProps<SVGSVGElement> = {
  className: "w-6 h-6 stroke-current",
  strokeWidth: "2",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const LayoutDashboard: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>
);

export const BarChart: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><line x1="12" x2="12" y1="20" y2="10"></line><line x1="18" x2="18" y1="20" y2="4"></line><line x1="6" x2="6" y1="20" y2="16"></line></svg>
);

export const Users: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

export const Calendar: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
);

export const Bell: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
);

export const FileText: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" x2="8" y1="13" y2="13"></line><line x1="16" x2="8" y1="17" y2="17"></line><line x1="10" x2="8" y1="9" y2="9"></line></svg>
);

export const UserCircle: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="10" r="3"></circle><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path></svg>
);

export const SunIcon: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
);

export const MoonIcon: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
);

export const ChevronLeft: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"></path></svg>
);

export const ChevronRight: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"></path></svg>
);

// FIX: Update ChevronDown to accept className and other SVG props to resolve type error in SidebarItem.
export const ChevronDown: React.FC<React.SVGProps<SVGSVGElement>> = ({ className, ...props }) => {
    // When a className is passed, it should be used, but "stroke-current" should be kept for styling consistency.
    const finalClassName = className ? `stroke-current ${className}` : iconProps.className;
    return <svg {...iconProps} {...props} className={finalClassName} viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"></path></svg>
};
