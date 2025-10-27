import React from 'react';

export interface SubMenuItemType {
  text: string;
}

export interface MenuItemType {
  text: string;
  icon: React.ReactNode;
  active?: boolean;
  subItems?: SubMenuItemType[];
}
