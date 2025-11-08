import React, { useState } from 'react';
import { User, Settings, LogOut, Menu, X } from 'lucide-react';
import './index.css';

import Dashboard from './components/Dashboard';
import Interventions from './components/Interventions';
import Inventaire from './components/Inventaire';
import Techniciens from './components/Techniciens';
import Signalements from './components/Signalements';

function App() {
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    nom: 'Admin System',
    email: 'admin@company.com',
    role: 'admin',
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
    { id: 'interventions', label: 'Interventions', icon: '🔧' },
    { id: 'inventaire', label: 'Inventaire', icon: '📦' },
    { id: 'techniciens', label: 'Techniciens', icon: '👥' },
    { id: 'signalements', label: 'Signalements', icon: '⚠️' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'interventions':
        return <Interventions />;
      case 'inventaire':
        return <Inventaire />;
      case 'techniciens':
        return <Techniciens />;
      case 'signalements':
        return <Signalements />;
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      setCurrentUser(null);
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* 🔹 Bandeau avec ton nom */}
      <div className="bg-purple-600 text-white text-center py-2 text-sm font-semibold shadow-md">
        Application de gestion IT réalisée par Marya Ziane
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
        >
          <div className="flex items-center justify-between h-16 px-6 bg-blue-600 text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-semibold">Gestion IT</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white hover:text-gray-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="mt-6">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-gray-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {currentUser.nom}
                </p>
                <p className="text-xs text-gray-500">{currentUser.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex-1 lg:ml-0">
          <header className="bg-white shadow-sm border-b">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {
                      navigationItems.find((item) => item.id === activeTab)
                        ?.label
                    }
                  </h1>
                  <p className="text-sm text-gray-500">
                    {new Date().toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Connecté en tant que
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {currentUser.nom}
                </span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
