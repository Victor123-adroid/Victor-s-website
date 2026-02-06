import React, { useState } from 'react';
import { SectionWrapper } from './SectionWrapper';
import { PERSONAL_INFO } from '../constants';
import { Mail, Github, Linkedin, MapPin, Send, Facebook, Youtube } from 'lucide-react';

// Custom TikTok Icon since it might not be in all versions of lucide-react yet
const TiktokIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, email, message } = formData;
    
    // Construct mailto link
    const subject = encodeURIComponent(`Portfolio Inquiry from ${firstName} ${lastName}`);
    const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    // Open default email client
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionWrapper
      title="Get In Touch"
      subtitle="Connect with me for collaborations, opportunities, or just to say hello."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email Me</p>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white hover:text-primary transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="text-white">Kirinyaga, Kutus</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase">Social Profiles</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <a 
                  href={PERSONAL_INFO.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-slate-800 hover:bg-slate-700 py-3 rounded-lg flex items-center justify-center text-white transition-colors gap-2"
                >
                  <Github size={18} /> <span className="text-sm font-medium">GitHub</span>
                </a>
                <a 
                  href={PERSONAL_INFO.linkedin}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-[#0077b5] hover:bg-[#006399] py-3 rounded-lg flex items-center justify-center text-white transition-colors gap-2"
                >
                  <Linkedin size={18} /> <span className="text-sm font-medium">LinkedIn</span>
                </a>
                <a 
                  href={PERSONAL_INFO.facebook}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-[#1877F2] hover:bg-[#166fe5] py-3 rounded-lg flex items-center justify-center text-white transition-colors gap-2"
                >
                  <Facebook size={18} /> <span className="text-sm font-medium">Facebook</span>
                </a>
                <a 
                  href={PERSONAL_INFO.tiktok}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-black hover:bg-slate-900 border border-slate-700 py-3 rounded-lg flex items-center justify-center text-white transition-colors gap-2"
                >
                  <TiktokIcon size={18} /> <span className="text-sm font-medium">TikTok</span>
                </a>
                <a 
                  href={PERSONAL_INFO.youtube}
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-[#FF0000] hover:bg-[#cc0000] py-3 rounded-lg flex items-center justify-center text-white transition-colors gap-2"
                >
                  <Youtube size={18} /> <span className="text-sm font-medium">YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Form */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" 
                  placeholder="John" 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" 
                  placeholder="Doe" 
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" 
                placeholder="john@example.com" 
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400">Message</label>
              <textarea 
                rows={4} 
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" 
                placeholder="Your message here..." 
                required
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Send size={18} /> Send Message via Email App
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
};