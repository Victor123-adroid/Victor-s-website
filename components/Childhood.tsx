import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { CHILDHOOD_EVENTS } from '../constants';
import { motion } from 'framer-motion';
import { Baby, Monitor, Puzzle } from 'lucide-react';

const getIcon = (iconName?: string) => {
  switch (iconName) {
    case 'computer': return <Monitor className="w-6 h-6" />;
    case 'lego': return <Puzzle className="w-6 h-6" />;
    default: return <Baby className="w-6 h-6" />;
  }
};

export const Childhood: React.FC = () => {
  return (
    <SectionWrapper
      title="Childhood & Origins"
      subtitle="The formative years that sparked my curiosity and paved the way for a career in technology."
    >
      <div className="relative container mx-auto px-4 py-12">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-slate-800 rounded-full" />
        
        {CHILDHOOD_EVENTS.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`relative flex flex-col md:flex-row gap-8 mb-16 ${
              index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Content Side */}
            <div className="flex-1 ml-12 md:ml-0">
               <div className={`bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl hover:border-primary/50 transition-colors ${
                 index % 2 === 0 ? 'md:text-left' : 'md:text-right'
               }`}>
                 <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">
                   {event.year}
                 </span>
                 <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                 <p className="text-slate-400">{event.description}</p>
               </div>
            </div>

            {/* Icon Center */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-primary flex items-center justify-center text-white z-10">
              {getIcon(event.icon)}
            </div>

            {/* Empty Side for Balance */}
            <div className="hidden md:block flex-1" />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};