import React, { useEffect, useState } from 'react';
import { ChevronDown, Zap, Brain, Target } from 'lucide-react';

export const Hero: React.FC = () => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Founder & CEO @ Sree Connect',
    'Quad-Degree Scholar (IIT Madras + RGUKT)',
    'AI/ML & GenAI Engineer',
    'Chess Elo ~2030 | Esports Champion',
    '₹10 Cr by Age 25 | Top 0.01% Vision'
  ];

  useEffect(() => {
    const currentString = titles[currentTitle];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentString) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentTitle((prev) => (prev + 1) % titles.length);
      } else if (isDeleting) {
        setDisplayText(currentString.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentString.substring(0, displayText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTitle, titles]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-quantum via-quantum/90 to-quantum/80" />
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }} />
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        {/* Holographic Portrait Effect */}
        <div className="mb-12 relative">
          <div className="w-48 h-48 mx-auto relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue/30 to-neon-purple/30 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                <Brain className="w-16 h-16 text-neon-blue animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/20 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
          
          {/* Floating Data Orbs */}
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-neon-blue/30 rounded-full animate-float" />
          <div className="absolute -top-8 right-8 w-6 h-6 bg-neon-purple/40 rounded-full animate-float-delayed" />
          <div className="absolute -bottom-2 -right-6 w-10 h-10 bg-neon-blue/25 rounded-full animate-float-slow" />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">
          <div className="bg-gradient-to-r from-neon-blue via-white to-neon-purple bg-clip-text text-transparent animate-gradient">
            O. SREE CHAKRA REDDY
          </div>
          <div className="text-xl md:text-2xl mt-4 font-light text-neon-blue leading-relaxed">
            AI/ML & GenAI ENGINEER | QUAD-DEGREE SCHOLAR (IIT MADRAS + RGUKT) | FOUNDER & CEO @ SREE CONNECT
          </div>
          <div className="text-lg md:text-xl mt-2 font-light text-neon-purple">
            ESPORTS CHAMPION | CHESS ELO ~2030 | TOP 0.01% VISION
          </div>
        </h1>

        {/* Dynamic Subtitle */}
        <div className="mb-12 h-16 flex items-center justify-center">
          <div className="text-xl md:text-2xl text-gray-300 font-mono">
            <span className="text-neon-purple">$</span> {displayText}
            <span className="animate-pulse text-neon-blue">|</span>
          </div>
        </div>

        {/* Stats Widget */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-center mb-3">
              <Target className="w-8 h-8 text-neon-blue" />
            </div>
            <div className="text-2xl font-bold text-neon-blue mb-2">30+</div>
            <div className="text-gray-400 text-sm">AI/ML Projects</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/20 hover:border-neon-purple/40 transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-center mb-3">
              <Zap className="w-8 h-8 text-neon-purple animate-pulse" />
            </div>
            <div className="text-2xl font-bold text-neon-purple mb-2">4</div>
            <div className="text-gray-400 text-sm">Concurrent Degrees</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-center mb-3">
              <Brain className="w-8 h-8 text-neon-blue" />
            </div>
            <div className="text-2xl font-bold text-neon-blue mb-2">25+</div>
            <div className="text-gray-400 text-sm">Certifications</div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={scrollToProjects}
          className="group relative inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-neon-blue to-neon-purple rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-neon-blue/25 mb-8"
        >
          <span className="relative z-10">Explore My Universe</span>
          <Zap className="ml-3 w-5 h-5 group-hover:animate-pulse" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        {/* Age Counter */}
        <div className="mb-8 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-neon-purple/20 inline-block">
          <div className="flex items-center space-x-4">
            <div className="text-neon-purple font-semibold">Age 19</div>
            <div className="w-1 h-6 bg-neon-purple/50" />
            <div className="text-gray-300">6 Years to ₹10 Cr Goal</div>
            <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-neon-blue" />
        </div>
      </div>
    </section>
  );
};