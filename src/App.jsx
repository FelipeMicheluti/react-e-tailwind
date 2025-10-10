import { React } from 'react'
import { Routes, Route } from 'react-router-dom';

import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HomePage } from './pages/Home';
import { DashboardPage } from './pages/Dashboard';
import { BusSchedulePage } from './pages/BusSchedulePage';
import { SettingsPage } from './pages/Setting';

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/horarios" element={<BusSchedulePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
