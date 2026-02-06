import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-primary font-semibold mb-6">
            Welcome to my Portfolio
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">{PERSONAL_INFO.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-400 mb-8">
            {PERSONAL_INFO.role}
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-lg">
            {PERSONAL_INFO.bio}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              to="/childhood"
              className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-all hover:translate-x-1"
            >
              Start My Journey <ArrowRight size={20} />
            </Link>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg font-semibold flex items-center gap-2 transition-all"
            >
              View GitHub <Download size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-square w-full max-w-md mx-auto">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-600 rounded-2xl rotate-6 opacity-50 blur-lg"></div>
             <img
               src="https://picsum.photos/600/600"
               alt="Profile"
               className="relative rounded-2xl shadow-2xl w-full h-full object-cover border-4 border-slate-900"
             />
          </div>
        </motion.div>
      </div>
    </div>
  );
};