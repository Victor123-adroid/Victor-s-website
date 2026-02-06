import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Childhood } from './components/Childhood';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Future } from './components/Future';
import { Contact } from './components/Contact';
import { AIChatBot } from './components/AIChatBot';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/childhood" element={<Childhood />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/future" element={<Future />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-200">
        <Navbar />
        <main className="pb-20">
          <AnimatedRoutes />
        </main>
        
        {/* Footer */}
        <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <div className="max-w-7xl mx-auto px-4">
            <p>© {new Date().getFullYear()} Victor Kipngetich. All rights reserved.</p>
            <p className="mt-2">Designed and Developed by Victor Kipngetich</p>
          </div>
        </footer>

        {/* AI Twin Chatbot */}
        <AIChatBot />
      </div>
    </Router>
  );
};

export default App;