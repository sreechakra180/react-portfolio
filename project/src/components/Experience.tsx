import React, { useState } from 'react';
import { Briefcase, TrendingUp, Cpu, Building, ChevronDown } from 'lucide-react';

export const Experience: React.FC = () => {
  const [expandedExperience, setExpandedExperience] = useState<number | null>(null);

  const experiences = [
    {
      company: 'Sree Connect',
      role: 'Founder & CEO',
      period: '2025 - Present',
      location: 'Hyderabad, India',
      color: 'neon-blue',
      icon: Building,
      highlights: [
        'Founded AI-driven digital solutions company for underserved communities',
        'Built Shop Management Software serving micro-businesses',
        'Developed Agricultural Equipment Rental Platform (P2P tool sharing)',
        'Created Digital Billing & Attendance Solutions for coaching centers',
        'Designed Voice-based interfaces for elderly rural users'
      ],
      achievement: 'Accessible AI Pioneer',
      techStack: ['Full-Stack Development', 'AI/ML', 'Voice Interfaces', 'Rural Tech Solutions']
    },
    {
      company: 'JPMorgan Chase & Co.',
      role: 'Software Engineer Virtual Experience - Top 1%',
      period: '2024',
      location: 'Global Virtual Program',
      color: 'neon-purple',
      icon: TrendingUp,
      highlights: [
        'Achieved Top 1% performance among global participants',
        'Optimized financial visualization system for live trading data',
        'Built React-based trading dashboard interfaces',
        'Implemented real-time data processing pipelines'
      ],
      achievement: 'Top 1% Performer',
      techStack: ['Python', 'React', 'Financial APIs', 'Real-time Analytics']
    },
    {
      company: 'Deloitte',
      role: 'Technology Consulting Virtual Experience (Australia) - Top 1%',
      period: '2024',
      location: 'Global Consulting Division',
      color: 'neon-blue',
      icon: Cpu,
      highlights: [
        'Achieved Top 1% performance in global program',
        'Contributed to GenAI pipeline designs for client prototypes',
        'Developed AI-powered business process automation solutions',
        'Created ML proof-of-concepts for client implementations',
        'Contributed to digital transformation strategy consulting'
      ],
      achievement: 'Top 1% Performer',
      techStack: ['GenAI', 'Python', 'Cloud Architecture', 'MLOps']
    },
    {
      company: 'Multiple Global Companies',
      role: 'AI/ML Virtual Intern',
      period: '2024',
      location: 'Global Programs',
      color: 'neon-purple',
      icon: TrendingUp,
      highlights: [
        'British Airways: +15% loyalty projections through customer satisfaction analysis',
        'Lloyds Banking: ML churn prediction model (ROC-AUC 0.81)',
        'Quantium: Customer segmentation boosting sales projections by 12%',
        'Tata iQ: GenAI-assisted predictive delinquency model',
        'CodSoft & CodeAlpha: Real-world AI/data engineering projects'
      ],
      achievement: 'Multi-Industry Excellence',
      techStack: ['Machine Learning', 'Data Analytics', 'GenAI', 'Business Intelligence']
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedExperience(expandedExperience === index ? null : index);
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            Entrepreneurial & Professional Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From founding Sree Connect to achieving top 1% performance in global programs.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue h-full" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-${exp.color} rounded-full border-4 border-quantum flex items-center justify-center z-10`}>
                  <exp.icon className="w-4 h-4 text-white" />
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className={`bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-${exp.color}/20 hover:border-${exp.color}/40 transition-all duration-300 hover:scale-105 cursor-pointer`}
                       onClick={() => toggleExpanded(index)}>
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className={`text-xl font-bold text-${exp.color} mb-2`}>
                          {exp.company}
                        </h3>
                        <p className="text-lg text-white font-medium mb-1">{exp.role}</p>
                        <p className="text-gray-400 text-sm">{exp.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-300 font-semibold">{exp.period}</div>
                        <ChevronDown 
                          className={`w-5 h-5 text-${exp.color} mt-2 transition-transform duration-300 ${
                            expandedExperience === index ? 'rotate-180' : ''
                          }`} 
                        />
                      </div>
                    </div>

                    {/* Achievement Badge */}
                    <div className={`inline-flex items-center space-x-2 bg-${exp.color}/20 rounded-full px-4 py-2 mb-4`}>
                      <div className={`w-2 h-2 bg-${exp.color} rounded-full animate-pulse`} />
                      <span className={`text-sm font-semibold text-${exp.color}`}>{exp.achievement}</span>
                    </div>

                    {/* Expanded Content */}
                    {expandedExperience === index && (
                      <div className="mt-6 space-y-4 animate-fadeIn">
                        <div>
                          <h4 className="text-white font-semibold mb-3">Key Highlights:</h4>
                          <ul className="space-y-2">
                            {exp.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start space-x-3">
                                <div className={`w-2 h-2 bg-${exp.color} rounded-full mt-2 flex-shrink-0`} />
                                <span className="text-gray-300 text-sm">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-white font-semibold mb-3">Tech Stack:</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.techStack.map((tech, idx) => (
                              <span
                                key={idx}
                                className={`px-3 py-1 bg-${exp.color}/10 border border-${exp.color}/30 rounded-full text-${exp.color} text-xs font-medium`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Company Logo Placeholder */}
                <div className={`hidden md:block w-2/12 ${index % 2 === 0 ? 'order-first' : 'order-last'}`}>
                  <div className={`w-16 h-16 mx-auto rounded-full bg-${exp.color}/20 flex items-center justify-center`}>
                    <Briefcase className={`w-8 h-8 text-${exp.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20">
            <div className="text-4xl font-bold text-neon-blue mb-2">8+</div>
            <div className="text-gray-400">Global Programs</div>
          </div>
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/20">
            <div className="text-4xl font-bold text-neon-purple mb-2">Top 1%</div>
            <div className="text-gray-400">Performance Tier</div>
          </div>
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20">
            <div className="text-4xl font-bold text-neon-blue mb-2">100%</div>
            <div className="text-gray-400">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};