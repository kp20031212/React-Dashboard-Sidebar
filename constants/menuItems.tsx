import React from 'react';
import { MenuItemType } from '../types';
import {
  LayoutDashboard,
  BarChart,
  Users,
  Calendar,
  Bell,
  FileText,
  UserCircle,
} from './icons';

export const mainMenuItems: MenuItemType[] = [
  { icon: <LayoutDashboard />, text: "Dashboard" },
  {
    icon: <BarChart />,
    text: "Analytics",
    subItems: [{ text: "Reports" }, { text: "Insights" }, { text: "Create New" }],
  },
  {
    icon: <Users />,
    text: "Team",
    subItems: [{ text: "Members" }, { text: "Add Member" }],
  },
  {
    icon: <Calendar />,
    text: "Calendar",
    subItems: [{ text: "Schedule" }, { text: "New Event" }],
  },
  {
    icon: <Bell />,
    text: "Notification",
    subItems: [{ text: "Inbox" }, { text: "Settings" }],
  },
  {
    icon: <FileText />,
    text: "Documents",
    subItems: [{ text: "All Files" }, { text: "Upload New" }],
  },
];

export const bottomMenuItems: MenuItemType[] = [
    { icon: <UserCircle />, text: "Profile" },
];
