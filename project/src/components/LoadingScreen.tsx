import React, { useEffect, useState } from 'react';

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('INITIALIZING QUANTUM CORE...');

  useEffect(() => {
    const textSequence = [
      'INITIALIZING QUANTUM CORE...',
      'LOADING NEURAL MATRICES...',
      'CALIBRATING AI SYSTEMS...',
      'QUANTUM COLLAPSE COMPLETE'
    ];

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 3;
      });
    }, 50);

    const textInterval = setInterval(() => {
      setText(textSequence[Math.floor(Math.random() * textSequence.length)]);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-quantum flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple animate-pulse">
            O.S.C.R
          </div>
          <div className="absolute inset-0 text-6xl font-bold text-neon-blue opacity-20 animate-ping">
            O.S.C.R
          </div>
        </div>
        
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="text-sm text-neon-blue font-mono tracking-wider animate-pulse">
          {text}
        </div>
        
        <div className="mt-8 flex justify-center space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-neon-purple rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};