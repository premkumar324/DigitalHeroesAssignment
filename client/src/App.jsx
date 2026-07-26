import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <footer className="w-full bg-slate-950 py-6 text-center border-t border-slate-800 z-50">
          <p className="text-slate-400 text-sm">
            Built for <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">Digital Heroes Training Task</a>
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
