import React from 'react';
import { Trophy, Crown, Medal, Award, Zap, Target } from 'lucide-react';

export const Achievements: React.FC = () => {
  const achievements = [
    {
      title: 'Top 1% Global Performer',
      category: 'Competition',
      description: 'Achieved top 1% performance in JPMorgan Chase & Deloitte global virtual programs',
      icon: Trophy,
      color: 'neon-blue',
      year: '2024',
      rarity: 'Legendary'
    },
    {
      title: 'IITM Paradox Esports Champion',
      category: 'Gaming',
      description: 'Champion at IIT Madras Paradox 2024-25 with data-driven strategic gameplay analysis',
      icon: Crown,
      color: 'neon-purple',
      year: '2024-2025',
      rarity: 'Epic'
    },
    {
      title: 'Chess Elo 2030',
      category: 'Strategy',
      description: 'Achieved Chess Elo rating of ~2030, reflecting advanced strategic thinking and competitive mindset',
      icon: Target,
      color: 'neon-blue',
      year: '2024',
      rarity: 'Rare'
    },
    {
      title: 'IITM Hackathon Finalist',
      category: 'Competition',
      description: 'Reached finals in IIT Madras AI Hackathons (2023-24) with innovative AI solutions',
      icon: Medal,
      color: 'neon-purple',
      year: '2023-2024',
      rarity: 'Epic'
    },
    {
      title: '25+ Certifications',
      category: 'Learning',
      description: 'ML, AI, NLP, TensorFlow, Deep Learning, Microsoft AI, IBM ML, and more across multiple domains',
      icon: Award,
      color: 'neon-blue',
      year: '2021-2024',
      rarity: 'Legendary'
    },
    {
      title: 'Quad-Degree Scholar',
      category: 'Innovation',
      description: 'One of the very few students globally pursuing four degrees simultaneously - unprecedented academic achievement',
      icon: Zap,
      color: 'neon-purple',
      year: '2021-2027',
      rarity: 'Mythic'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Mythic': return 'from-yellow-400 to-orange-500';
      case 'Legendary': return 'from-purple-400 to-pink-500';
      case 'Epic': return 'from-blue-400 to-purple-500';
      case 'Rare': return 'from-green-400 to-blue-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            Elite Achievement Vault
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Legendary achievements spanning academics, competition, entrepreneurship, and strategic gaming.
          </p>
        </div>

        {/* Achievement Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`group relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-${achievement.color}/20 hover:border-${achievement.color}/40 transition-all duration-300 hover:scale-105 overflow-hidden`}
            >
              {/* Rarity Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getRarityColor(achievement.rarity)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Rarity Badge */}
              <div className={`absolute top-4 right-4 px-2 py-1 bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white text-xs font-bold rounded-full`}>
                {achievement.rarity}
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${achievement.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <achievement.icon className={`w-8 h-8 text-${achievement.color} group-hover:animate-pulse`} />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className={`text-lg font-bold text-${achievement.color} mb-2`}>
                    {achievement.title}
                  </h3>
                  
                  <div className={`inline-block px-3 py-1 bg-${achievement.color}/10 text-${achievement.color} text-xs font-semibold rounded-full mb-3`}>
                    {achievement.category}
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {achievement.description}
                  </p>
                  
                  <div className="text-gray-400 text-xs font-mono">
                    {achievement.year}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className={`text-${achievement.color} animate-ping`}>
                    <achievement.icon className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Stats */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20 mb-16">
          <h3 className="text-2xl font-bold text-center text-neon-blue mb-8">
            Achievement Statistics
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <Crown className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="text-2xl font-bold text-yellow-500 mb-2">1</div>
              <div className="text-gray-400 text-sm">Mythic</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-purple-500" />
              </div>
              <div className="text-2xl font-bold text-purple-500 mb-2">2</div>
              <div className="text-gray-400 text-sm">Legendary</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-blue/20 flex items-center justify-center">
                <Medal className="w-8 h-8 text-neon-blue" />
              </div>
              <div className="text-2xl font-bold text-neon-blue mb-2">2</div>
              <div className="text-gray-400 text-sm">Epic</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                <Award className="w-8 h-8 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-green-500 mb-2">1</div>
              <div className="text-gray-400 text-sm">Rare</div>
            </div>
          </div>
        </div>

        {/* Recognition Timeline */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-purple/20">
          <h3 className="text-2xl font-bold text-center text-neon-purple mb-8">
            Championship Timeline
          </h3>
          
          <div className="space-y-4">
            {[
              { year: '2025', event: 'Founded Sree Connect - AI for Underserved Communities' },
              { year: '2024-25', event: 'IITM Paradox Esports Champion - Strategic Analytics' },
              { year: '2024', event: 'Top 1% Performance in JPMorgan Virtual Experience' },
              { year: '2024', event: 'Top 1% Performance in Deloitte Virtual Experience' },
              { year: '2024', event: 'Chess Rating Milestone - Elo 2030 Achieved' },
              { year: '2023-24', event: 'IITM Hackathon Finalist - AI Innovation Track' },
              { year: '2021', event: 'Began Unprecedented Quad-Degree Journey' }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" />
                <div className="text-neon-purple font-semibold">{item.year}</div>
                <div className="text-gray-300">{item.event}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};