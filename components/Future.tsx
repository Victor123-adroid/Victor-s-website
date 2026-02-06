import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { FUTURE_GOALS } from '../constants';
import { Rocket, Globe, Code, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const getGoalIcon = (index: number) => {
  const icons = [<Rocket />, <Code />, <Globe />, <Heart />];
  return icons[index % icons.length];
};

export const Future: React.FC = () => {
  return (
    <SectionWrapper
      title="Future Aspirations"
      subtitle="My vision for the next chapter of my professional and personal life."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FUTURE_GOALS.map((goal, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-primary/50 transition-all cursor-default relative overflow-hidden group"
          >
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            
            <div className="mb-6 p-4 bg-slate-800 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              {getGoalIcon(index)}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3">Goal #{index + 1}</h3>
            <p className="text-slate-400 leading-relaxed">
              {goal}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold text-white mb-6">The 5-Year Roadmap</h3>
        <div className="flex flex-col md:flex-row justify-between items-center relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 transform -translate-y-1/2"></div>
          
          {['Graduate', 'First Job', 'Senior Dev', 'Tech Lead'].map((step, i) => (
            <div key={step} className="flex flex-col items-center bg-slate-950 p-4 z-10 w-full md:w-auto mb-4 md:mb-0">
               <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 ${i < 2 ? 'bg-primary border-primary' : 'bg-slate-800 border-slate-700'} mb-2`}>
                 <div className="w-2 h-2 bg-white rounded-full"></div>
               </div>
               <span className={`font-semibold ${i < 2 ? 'text-white' : 'text-slate-500'}`}>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};