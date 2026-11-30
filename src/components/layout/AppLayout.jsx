import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import MedicalDisclaimer from '../common/MedicalDisclaimer';

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-healthBg text-slate-800 flex flex-col">
      {/* Sidebar for Desktop & Mobile */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex-1 flex flex-col transition-all duration-300">
        <Navbar 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          isSidebarOpen={isSidebarOpen} 
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Medical Disclaimer Banner at the top of every dashboard view */}
          <MedicalDisclaimer compact={true} />
          
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
