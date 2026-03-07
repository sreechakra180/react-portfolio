import React from 'react';
import { GraduationCap, Award, Zap, BookOpen } from 'lucide-react';

export const Education: React.FC = () => {
  const educationData = [
    {
      institution: 'IIT Madras (Indian Institute of Technology)',
      degree: 'B.Sc. Data Science & Applications',
      cgpa: '7.55',
      period: '2023 - 2027',
      color: 'neon-blue',
      highlights: ['India\'s Premier Technical Institute', 'AI/ML Specialization', 'Advanced Data Science Research']
    },
    {
      institution: 'RGUKT R.K. Valley',
      degree: 'B.Tech Electronics & Communication Engineering',
      cgpa: '8.0',
      period: '2021 - 2027',
      color: 'neon-purple',
      highlights: ['Core Engineering Foundation', 'Signal Processing', 'Communication Systems']
    },
    {
      institution: 'RGUKT R.K. Valley',
      degree: 'B.Tech Artificial Intelligence & Machine Learning',
      cgpa: 'In Progress',
      period: '2021 - 2027',
      color: 'neon-blue',
      highlights: ['Advanced AI Algorithms', 'Deep Learning', 'Neural Network Architectures']
    },
    {
      institution: 'RGUKT R.K. Valley',
      degree: 'Minor in Quantum Technologies',
      cgpa: 'In Progress',
      period: '2025 - 2027',
      color: 'neon-purple',
      highlights: ['Quantum Computing', 'Quantum Algorithms', 'Future Tech Integration']
    }
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            Quad-Degree Scholar
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            One of the very few students globally pursuing four degrees simultaneously across India's top institutions.
          </p>
        </div>

        {/* Holographic University Logos */}
        <div className="flex justify-center items-center mb-16 space-x-16">
          <div className="relative group">
            <div className="w-24 h-24 bg-gradient-to-br from-neon-blue/30 to-transparent rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300">
              <GraduationCap className="w-12 h-12 text-neon-blue" />
            </div>
            <div className="absolute inset-0 rounded-full bg-neon-blue/20 animate-pulse" />
            <div className="text-center mt-4 text-neon-blue font-semibold">IIT Madras</div>
          </div>
          
          <div className="relative">
            <div className="w-2 h-24 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue animate-pulse" />
          </div>
          
          <div className="relative group">
            <div className="w-24 h-24 bg-gradient-to-br from-neon-purple/30 to-transparent rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300">
              <BookOpen className="w-12 h-12 text-neon-purple" />
            </div>
            <div className="absolute inset-0 rounded-full bg-neon-purple/20 animate-pulse" />
            <div className="text-center mt-4 text-neon-purple font-semibold">RGUKT Basar</div>
          </div>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-${edu.color}/20 hover:border-${edu.color}/40 transition-all duration-300 hover:scale-105 relative overflow-hidden group`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold text-${edu.color} mb-2`}>
                      {edu.institution}
                    </h3>
                    <p className="text-lg text-white font-medium mb-2">{edu.degree}</p>
                    <p className="text-gray-400">{edu.period}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-3xl font-bold text-${edu.color} mb-2`}>
                      {edu.cgpa}
                    </div>
                    <div className="text-sm text-gray-400">{edu.cgpa === 'In Progress' ? 'Status' : 'CGPA'}</div>
                  </div>
                </div>

                {/* CGPA Meter */}
                {edu.cgpa !== 'In Progress' && (
                <div className="mb-6">
                  <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r from-${edu.color} to-${edu.color}/60 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${(parseFloat(edu.cgpa) / 10) * 100}%` }}
                    >
                      <div className="w-full h-full bg-white/20 animate-pulse" />
                    </div>
                  </div>
                </div>
                )}

                {/* Highlights */}
                <div className="space-y-3">
                  {edu.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <Zap className={`w-4 h-4 text-${edu.color} animate-pulse`} />
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Special Badge */}
                {edu.degree.includes('Quantum') && (
                  <div className="mt-6 inline-flex items-center space-x-2 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-full px-4 py-2 border border-neon-blue/30">
                    <Award className="w-4 h-4 text-neon-blue" />
                    <span className="text-sm font-semibold text-neon-blue">Future Tech Pioneer</span>
                    <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quad Degree Visualization */}
        <div className="mb-16 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
          <h3 className="text-2xl font-bold text-center text-neon-blue mb-8">
            The Unprecedented Quad-Degree Journey
          </h3>
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-full px-8 py-4 border border-neon-blue/20">
              <span className="text-lg font-semibold text-neon-blue">Simultaneous Degrees:</span>
              <span className="text-3xl font-bold text-neon-purple">4</span>
              <span className="text-lg font-semibold text-neon-blue">Institutions:</span>
              <span className="text-3xl font-bold text-neon-purple">2</span>
            </div>
          </div>
          
          <p className="text-gray-300 text-center max-w-4xl mx-auto">
            This extraordinary academic journey represents one of the most ambitious educational pursuits globally. 
            Combining theoretical foundations from IIT Madras with practical engineering from RGUKT, while pioneering 
            the intersection of AI, Electronics, and Quantum Technologies.
          </p>
        </div>

        {/* Knowledge Graph Visualization */}
        <div className="mt-16 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
          <h3 className="text-2xl font-bold text-center text-neon-blue mb-8">
            Interactive Knowledge Graph
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { subject: 'Data Science', level: 95, color: 'neon-blue' },
              { subject: 'AI/ML Engineering', level: 92, color: 'neon-purple' },
              { subject: 'Electronics & Comm', level: 88, color: 'neon-blue' },
              { subject: 'Quantum Tech', level: 75, color: 'neon-purple' }
            ].map((subject, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 mx-auto rounded-full bg-${subject.color}/20 flex items-center justify-center mb-3 hover:scale-110 transition-all duration-300`}>
                  <div className={`w-8 h-8 rounded-full bg-${subject.color}/40 animate-pulse`} />
                </div>
                <div className="text-white font-semibold mb-2">{subject.subject}</div>
                <div className={`text-${subject.color} text-sm font-bold`}>{subject.level}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};