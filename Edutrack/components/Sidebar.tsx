import React from 'react';
import { LayoutDashboard, ClipboardCheck, BarChart3, Settings, LogOut, Users, School } from 'lucide-react';
import { Role, ViewState } from '../types';

interface SidebarProps {
  role: Role;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, currentView, setView, onLogout }) => {
  const navItemClass = (view: ViewState) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer ${
      currentView === view
        ? 'bg-indigo-600 text-white shadow-md'
        : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 hidden md:flex z-10">
      <div className="p-6 flex items-center gap-3 border-b border-gray-100">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <School className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-gray-800 text-lg">EduTrack Pro</h1>
          <p className="text-xs text-gray-500 font-medium tracking-wide">SCHOOL MANAGER</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <div onClick={() => setView('DASHBOARD')} className={navItemClass('DASHBOARD')}>
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-medium">Dashboard</span>
        </div>

        {(role === Role.ADMIN || role === Role.TEACHER) && (
          <div onClick={() => setView('ATTENDANCE')} className={navItemClass('ATTENDANCE')}>
            <ClipboardCheck className="w-5 h-5" />
            <span className="font-medium">Attendance</span>
          </div>
        )}

        <div onClick={() => setView('REPORTS')} className={navItemClass('REPORTS')}>
          <BarChart3 className="w-5 h-5" />
          <span className="font-medium">Analytics & AI</span>
        </div>

        {role === Role.ADMIN && (
          <div className="text-gray-600 px-4 py-3 flex items-center gap-3 opacity-50 cursor-not-allowed">
            <Users className="w-5 h-5" />
            <span className="font-medium">Staff & Users</span>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div 
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </div>
      </div>
    </div>
  );
};