import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Segments from './components/Segments';
import Pricing from './components/Pricing';
import Security from './components/Security';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Legal from './components/Legal';
import Footer from './components/Footer';
import Modal from './components/Modal';
import Toast from './components/Toast';
import Sidebar from './components/Sidebar';
import DashHeader from './components/DashHeader';
import DashboardTPO from './components/DashboardTPO';
import RecruiterCRM from './components/CRM';
import InboundIntents from './components/Intents';
import OutboundLinks from './components/Links';
import DriveManager from './components/Drives';
import Reports from './components/Reports';
import AdminFeed from './components/Feed';
import Settings from './components/Settings';
import './index.css';

function App() {
  // Global States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKind, setModalKind] = useState('login');
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // App Actions
  const openModal = (kind) => {
    setModalKind(kind);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    closeModal();
    showToast('Signed in as Admin');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView('dashboard');
    showToast('Logged out successfully');
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 🟦 Authenticated App Shell View
  if (isAuthenticated) {
    return (
      <div className={`app-shell ${sidebarOpen ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
        <Sidebar 
          activeView={activeView} 
          onViewChange={(v) => { setActiveView(v); setSidebarOpen(false); }} 
          onLogout={handleLogout}
          isOpen={sidebarOpen}
        />
        
        <main className="main-content">
          <DashHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          
          <div className="dash-view">
            {activeView === 'dashboard' && <DashboardTPO onShowToast={showToast} />}
            {activeView === 'crm' && <RecruiterCRM onShowToast={showToast} />}
            {activeView === 'intents' && <InboundIntents onShowToast={showToast} />}
            {activeView === 'links' && <OutboundLinks onShowToast={showToast} />}
            {activeView === 'drives' && <DriveManager onShowToast={showToast} />}
            {activeView === 'reports' && <Reports onShowToast={showToast} />}
            {activeView === 'feed' && <AdminFeed onShowToast={showToast} />}
            {activeView === 'settings' && <Settings onShowToast={showToast} />}
          </div>
        </main>

        <Toast message={toastMessage} isVisible={toastVisible} />
      </div>
    );
  }

  // 🟦 Public Landing Page View
  return (
    <div className="app-container">
      <Header onOpenModal={openModal} />
      
      <main className="wrap" role="main">
        <Hero onOpenModal={openModal} />
        <Features onOpenModal={openModal} />
        <Segments onOpenModal={openModal} />
        <Pricing onOpenModal={openModal} onShowToast={showToast} />
        <Security />
        <FAQ />
        <Contact onOpenModal={openModal} onShowToast={showToast} />
        <Legal />
      </main>

      <Footer />

      <Modal 
        isOpen={modalOpen} 
        kind={modalKind} 
        onClose={closeModal} 
        onOpenTrial={() => openModal('trial')}
        onShowToast={showToast}
        onLogin={handleLogin} // Passes the login simulation handler
      />

      <Toast message={toastMessage} isVisible={toastVisible} />
    </div>
  );
}

export default App;
