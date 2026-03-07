import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Car, Crown, Zap, Calendar } from 'lucide-react';

export const Vision: React.FC = () => {
  const [countdownValues, setCountdownValues] = useState({
    revenue: 0,
    ranking: 100,
    age: 23
  });

  const goals = [
    {
      title: '₹10 Crore Revenue',
      description: 'Financial independence through innovative AI solutions and Sree Connect scaling',
      icon: TrendingUp,
      color: 'neon-blue',
      target: 10,
      current: 0.1,
      unit: 'Crore',
      deadline: '2025'
    },
    {
      title: 'Top 0.01% Global',
      description: 'Elite tier among world\'s most influential AI/Data Scientists and tech innovators',
      icon: Crown,
      color: 'neon-purple',
      target: 0.01,
      current: 0.5,
      unit: '%',
      deadline: '2027'
    },
    {
      title: 'BMW M4 Acquisition',
      description: 'BMW M4 Competition - earned through grit, innovation, and relentless execution',
      icon: Car,
      color: 'neon-blue',
      target: 100,
      current: 25,
      unit: '%',
      deadline: '2025'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdownValues(prev => ({
        revenue: Math.min(prev.revenue + Math.random() * 0.01, 10),
        ranking: Math.max(prev.ranking - Math.random() * 0.01, 0.01),
        age: 19 + (new Date().getTime() - new Date('2005-01-01').getTime()) / (365.25 * 24 * 60 * 60 * 1000)
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="vision" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            The 25-Year Master Plan
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Age 25 deadline for ₹10 Crore financial independence and top 0.01% global recognition.
          </p>
        </div>

        {/* Timeline Countdown */}
        <div className="mb-16 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-neon-blue mb-4">High-Stakes Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-neon-purple mb-2">
                  2190
                </div>
                <div className="text-gray-400">Days to Age 25</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-neon-blue mb-2">
                  2025
                </div>
                <div className="text-gray-400">Financial Freedom Year</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-neon-purple mb-2">
                  100x
                </div>
                <div className="text-gray-400">Output Multiplier</div>
              </div>
            </div>
          </div>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {goals.map((goal, index) => (
            <div
              key={index}
              className={`group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-${goal.color}/20 hover:border-${goal.color}/40 transition-all duration-300 hover:scale-105 relative overflow-hidden`}
            >
              {/* Background Animation */}
              <div className="absolute inset-0 opacity-5">
                <div className={`w-full h-full bg-gradient-to-br from-${goal.color}/20 to-transparent`} />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-full bg-${goal.color}/20 flex items-center justify-center`}>
                    <goal.icon className={`w-6 h-6 text-${goal.color}`} />
                  </div>
                  <div className={`text-xs px-2 py-1 bg-${goal.color}/10 text-${goal.color} rounded-full font-semibold`}>
                    {goal.deadline}
                  </div>
                </div>

                <h3 className={`text-xl font-bold text-${goal.color} mb-3`}>
                  {goal.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  {goal.description}
                </p>

                {/* Progress Visualization */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400 text-xs">Progress</span>
                    <span className={`text-${goal.color} text-sm font-bold`}>
                      {((goal.current / goal.target) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${goal.color} to-${goal.color}/60 transition-all duration-1000 ease-out`}
                      style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                    >
                      <div className="w-full h-full bg-white/20 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Current Status */}
                <div className="text-center">
                  <div className={`text-2xl font-bold text-${goal.color} mb-1`}>
                    {goal.current}{goal.unit}
                  </div>
                  <div className="text-gray-400 text-xs">Current Status</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Vision Statement */}
        <div className="bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-xl p-8 border border-neon-blue/20 mb-16">
          <div className="text-center">
            <Target className="w-12 h-12 text-neon-blue mx-auto mb-6 animate-pulse" />
            <h3 className="text-2xl font-bold text-white mb-6">The Ultimate Vision</h3>
            <blockquote className="text-lg text-gray-300 italic leading-relaxed max-w-4xl mx-auto">
              "I work with the output of 100 people and treat life in my 20s as a high-stakes gamble. Build everything perfectly and deploy in 6 months. By age 25, 
              I will achieve ₹10 crore financial independence, enter the top 0.01% of AI/Data Scientists globally, 
              and build AI products that feel alive, emotional, and human-like. This isn't just ambition—it's a 
              systematic approach to redefining what's possible when extreme dedication meets innovative thinking."
            </blockquote>
            <div className="mt-6">
              <div className="text-neon-blue font-semibold">— O. Sree Chakra Reddy</div>
              <div className="text-gray-400 text-sm">Founder & CEO @ Sree Connect | Quad-Degree Scholar</div>
            </div>
          </div>
        </div>

        {/* Strategic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { 
              title: 'Build', 
              description: 'AI products that feel alive',
              icon: Zap,
              color: 'neon-blue'
            },
            { 
              title: 'Scale', 
              description: 'Sree Connect global reach',
              icon: TrendingUp,
              color: 'neon-purple'
            },
            { 
              title: 'Achieve', 
              description: '₹10 Cr by age 25',
              icon: Target,
              color: 'neon-blue'
            },
            { 
              title: 'Elite', 
              description: 'Top 0.01% globally',
              icon: Crown,
              color: 'neon-purple'
            }
          ].map((pillar, index) => (
            <div
              key={index}
              className={`text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-${pillar.color}/20 hover:border-${pillar.color}/40 transition-all duration-300 hover:scale-105`}
            >
              <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-${pillar.color}/20 flex items-center justify-center`}>
                <pillar.icon className={`w-6 h-6 text-${pillar.color}`} />
              </div>
              <h4 className={`text-lg font-bold text-${pillar.color} mb-2`}>
                {pillar.title}
              </h4>
              <p className="text-gray-400 text-sm">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};