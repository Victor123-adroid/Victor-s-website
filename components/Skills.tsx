import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { SKILLS_DATA } from '../constants';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

export const Skills: React.FC = () => {
  return (
    <SectionWrapper
      title="Skills & Talents"
      subtitle="A visualization of my technical proficiency and soft skills balance."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Chart Area */}
        <div className="h-[400px] bg-slate-900 rounded-2xl border border-slate-800 p-4 relative">
          <h3 className="absolute top-4 left-6 text-lg font-bold text-white z-10">Skill Radar</h3>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILLS_DATA}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Proficiency"
                dataKey="level"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.4}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                itemStyle={{ color: '#3b82f6' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* List Area */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white mb-6">Detailed Breakdown</h3>
          {SKILLS_DATA.map((skill) => (
            <div key={skill.name} className="group">
              <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-slate-200">{skill.name}</span>
                <span className="text-sm font-medium text-slate-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-primary to-purple-500 h-2.5 rounded-full transition-all duration-1000 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
          
          <div className="mt-8 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
             <h4 className="font-bold text-primary mb-2">Hobbies & Interests</h4>
             <p className="text-slate-400 text-sm">
               Beyond coding, I enjoy <strong>Digital Photography</strong>, <strong>Playing Guitar</strong>, and <strong>Hiking</strong>. 
               These activities keep me grounded and fuel my creativity for technical projects.
             </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};