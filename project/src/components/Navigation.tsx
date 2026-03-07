import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

interface NavigationProps {
  currentSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ currentSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home', icon: '🚀' },
    { id: 'about', label: 'About', icon: '🧠' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'projects', label: 'Projects', icon: '🛸' },
    { id: 'achievements', label: 'Achievements', icon: '🏆' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'beyond', label: 'Beyond Tech', icon: '🎮' },
    { id: 'vision', label: 'Vision', icon: '🔮' },
    { id: 'contact', label: 'Contact', icon: '📡' }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-quantum/80 backdrop-blur-lg border-b border-neon-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-8 h-8 text-neon-blue animate-pulse" />
              <span className="text-xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                O.S.C.R
              </span>
            </div>
            
            <div className="hidden lg:flex space-x-8">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-neon-blue/10 hover:scale-105 ${
                    currentSection === item.id ? 'bg-neon-purple/20 text-neon-purple' : 'text-gray-300'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-neon-blue hover:text-neon-purple transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="fixed top-16 right-4 bg-quantum/95 backdrop-blur-lg border border-neon-blue/20 rounded-xl p-4 min-w-[200px]">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center space-x-3 w-full px-3 py-3 rounded-lg transition-all duration-300 hover:bg-neon-blue/10 ${
                  currentSection === item.id ? 'bg-neon-purple/20 text-neon-purple' : 'text-gray-300'
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};