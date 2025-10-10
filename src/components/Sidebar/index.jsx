import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, BarChartIcon, ClockIcon, SettingsIcon } from '../Icons';

const NavItem = ({ to, children }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex items-center justify-center w-12 h-12 rounded-lg transition-colors duration-200 ${
        isActive 
          ? 'bg-blue-500 text-white' 
          : 'text-gray-500 hover:bg-gray-200 hover:text-gray-800'
      }`
    }
  >
    {children}
  </NavLink>
);

export const Sidebar = () => {
  return (
    <aside className="bg-blue-300 w-20 flex-shrink-0 flex flex-col items-center py-4 space-y-6 border-r border-gray-200">
      <div className="w-10 h-10 bg-gray-500 rounded-full mb-4"></div>
      <nav className="flex flex-col items-center space-y-4">
        <NavItem to="/"><HomeIcon /></NavItem>
        <NavItem to="/dashboard"><BarChartIcon /></NavItem>
        <NavItem to="/horarios"><ClockIcon /></NavItem>
        <NavItem to="/settings"><SettingsIcon /></NavItem>
      </nav>
    </aside>
  );
};
