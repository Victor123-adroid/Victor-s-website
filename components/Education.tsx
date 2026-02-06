import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { EDUCATION_EVENTS } from '../constants';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <SectionWrapper 
      title="Academic Journey" 
      subtitle="My path through formal education, highlighting key achievements and institutions."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        {EDUCATION_EVENTS.map((edu, idx) => (
          <div key={idx} className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-primary transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <GraduationCap size={32} />
              </div>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-medium text-slate-300 border border-slate-700">
                {edu.year}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{edu.title}</h3>
            <p className="text-slate-400 mb-6">{edu.description}</p>
            
            <div className="border-t border-slate-800 pt-4 mt-4">
              <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Key Focus</h4>
              <div className="flex gap-2 flex-wrap">
                {idx === 0 ? (
                  <>
                    <span className="flex items-center gap-1 text-xs bg-slate-800 px-2 py-1 rounded text-slate-400"><BookOpen size={12}/> Physics</span>
                    <span className="flex items-center gap-1 text-xs bg-slate-800 px-2 py-1 rounded text-slate-400"><BookOpen size={12}/> Math</span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1 text-xs bg-slate-800 px-2 py-1 rounded text-slate-400"><Award size={12}/> Algorithms</span>
                    <span className="flex items-center gap-1 text-xs bg-slate-800 px-2 py-1 rounded text-slate-400"><Award size={12}/> Web Dev</span>
                    <span className="flex items-center gap-1 text-xs bg-slate-800 px-2 py-1 rounded text-slate-400"><Award size={12}/> AI/ML</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Decorative Image */}
      <div className="mt-16 relative rounded-2xl overflow-hidden h-64 md:h-80 w-full border border-slate-800">
        <div className="absolute inset-0 bg-slate-950/60 z-10 flex items-center justify-center">
            <p className="text-2xl font-serif italic text-slate-300">"Education is not the filling of a pail, but the lighting of a fire."</p>
        </div>
        <img src="https://picsum.photos/1200/400" alt="Library" className="w-full h-full object-cover" />
      </div>
    </SectionWrapper>
  );
};