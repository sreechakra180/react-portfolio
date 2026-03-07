import React from 'react';
import { Gamepad2, Dumbbell, Palette, Brain } from 'lucide-react';

export const BeyondTech: React.FC = () => {
  const interests = [
    {
      title: 'IITM Paradox Champion',
      icon: Gamepad2,
      color: 'neon-blue',
      description: 'Esports champion at IIT Madras Paradox (2024-25) with data-driven strategic gameplay analysis',
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400',
      achievements: ['IITM Paradox Champion 2024-25', '18% Win Rate Improvement', 'Strategic Analytics Dashboard'],
      quote: 'Every game is an algorithm waiting to be optimized'
    },
    {
      title: 'Chess Elo ~2030',
      icon: Brain,
      color: 'neon-purple',
      description: 'Advanced strategic thinking and competitive mindset reflected in chess mastery',
      image: 'https://images.pexels.com/photos/1040157/pexels-photo-1040157.jpeg?auto=compress&cs=tinysrgb&w=400',
      achievements: ['Chess Elo Rating ~2030', 'Strategic Pattern Recognition', 'Competitive Tournament Play'],
      quote: 'Chess teaches you to think 10 moves ahead in life'
    },
    {
      title: 'Fitness & Performance',
      icon: Dumbbell,
      color: 'neon-blue',
      description: 'Structured growth plan with supplements, badminton weekly, basketball occasionally',
      image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400',
      achievements: ['Structured Growth Plan', 'Weekly Badminton', 'Supplement Optimization'],
      quote: 'Optimizing the human machine for peak performance'
    },
    {
      title: 'Creative & Mindful',
      icon: Palette,
      color: 'neon-purple',
      description: 'Fashion, art, design, drawing, temple meditation, and 6000+ motivational reels for balance',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      achievements: ['Fashion & Art Interest', '6000+ Motivational Reels', 'Temple Meditation Practice', 'Quit Instagram for Focus'],
      quote: 'Creativity and mindfulness fuel innovation'
    }
  ];

  return (
    <section id="beyond" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            The Complete Human
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Champion mindset across esports, chess, fitness, and creative pursuits.
          </p>
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {interests.map((interest, index) => (
            <div
              key={index}
              className={`group bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-${interest.color}/20 hover:border-${interest.color}/40 transition-all duration-300 hover:scale-105`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={interest.image}
                  alt={interest.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-quantum via-transparent to-transparent" />
                <div className={`absolute top-4 right-4 w-12 h-12 bg-${interest.color}/20 backdrop-blur-sm rounded-full flex items-center justify-center`}>
                  <interest.icon className={`w-6 h-6 text-${interest.color}`} />
                </div>
              </div>

              <div className="p-6">
                <h3 className={`text-2xl font-bold text-${interest.color} mb-3`}>
                  {interest.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {interest.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Highlights:</h4>
                  <div className="space-y-2">
                    {interest.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 bg-${interest.color} rounded-full animate-pulse`} />
                        <span className="text-gray-400 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className={`bg-${interest.color}/10 rounded-lg p-4 border-l-4 border-${interest.color}/50`}>
                  <p className="text-gray-300 italic text-sm">
                    "{interest.quote}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
          <h3 className="text-3xl font-bold text-center text-neon-blue mb-8">
            Champion Mindset Philosophy
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-blue/20 flex items-center justify-center">
                <Gamepad2 className="w-8 h-8 text-neon-blue" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Strategic Gaming</h4>
              <p className="text-gray-300 text-sm">
                IITM Paradox champion with data-driven analytics. Chess Elo ~2030 
                reflecting advanced strategic thinking and competitive excellence.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-purple/20 flex items-center justify-center">
                <Dumbbell className="w-8 h-8 text-neon-purple" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Physical Excellence</h4>
              <p className="text-gray-300 text-sm">
                Structured fitness plan with supplements, weekly badminton, 
                and basketball. Physical optimization supports mental performance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-blue/20 flex items-center justify-center">
                <Palette className="w-8 h-8 text-neon-blue" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Creative Balance</h4>
              <p className="text-gray-300 text-sm">
                Fashion, art, design, and temple meditation provide creative balance 
                to intense technical work. Holistic approach to peak performance.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-full px-8 py-4 border border-neon-blue/20">
              <span className="text-lg font-semibold text-neon-blue">Champion Status:</span>
              <span className="text-2xl font-bold text-neon-purple">ELITE</span>
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};