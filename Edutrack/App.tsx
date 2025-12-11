import React, { useState } from 'react';
import { Role, User, ViewState } from './types';
import { MOCK_USERS } from './constants';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AttendanceModule } from './components/AttendanceModule';
import { ReportsModule } from './components/ReportsModule';
import { Menu, X } from 'lucide-react';

const LoginScreen = ({ onLogin }: { onLogin: (user: User) => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-white flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-900">EduTrack Pro</h1>
          <p className="text-gray-500 mt-2">Select a role to explore the demo</p>
        </div>
        <div className="space-y-4">
          {MOCK_USERS.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="w-full p-4 flex items-center gap-4 border border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
            >
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
              <div className="text-left">
                <h3 className="font-semibold text-gray-800 group-hover:text-indigo-700">{user.name}</h3>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{user.role}</p>
              </div>
            </button>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-gray-400">
          Secure School Management System v1.0
        </p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('DASHBOARD');
  };

  if (!currentUser) {
    return <LoginScreen onLogin={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <Sidebar 
        role={currentUser.role} 
        currentView={currentView} 
        setView={setCurrentView}
        onLogout={handleLogout}
      />

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setMobileMenuOpen(false)}>
           <div className="w-64 h-full bg-white shadow-xl" onClick={e => e.stopPropagation()}>
             <Sidebar 
                role={currentUser.role} 
                currentView={currentView} 
                setView={(v) => { setCurrentView(v); setMobileMenuOpen(false); }}
                onLogout={handleLogout}
              />
           </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 transition-all duration-300">
        {/* Header */}
        <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <div className="ml-auto flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-semibold text-gray-800">{currentUser.name}</p>
               <p className="text-xs text-gray-500">{currentUser.role}</p>
             </div>
             <img src={currentUser.avatar} alt="Profile" className="w-9 h-9 rounded-full border border-gray-200" />
          </div>
        </header>

        {/* View Content */}
        <main className="p-6">
          {currentView === 'DASHBOARD' && <Dashboard user={currentUser} />}
          {currentView === 'ATTENDANCE' && <AttendanceModule role={currentUser.role} />}
          {currentView === 'REPORTS' && <ReportsModule />}
        </main>
      </div>
    </div>
  );
};

export default App;