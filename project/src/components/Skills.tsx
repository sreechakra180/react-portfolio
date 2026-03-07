import React, { useState, useEffect } from 'react';
import { Code, Database, Brain, Cpu, Zap, Globe } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Core Tech');
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());

  const skillCategories = {
    'Core Tech': {
      icon: Code,
      color: 'neon-blue',
      skills: [
        { name: 'Python', level: 95, description: 'Primary language for AI/ML development' },
        { name: 'SQL', level: 92, description: 'Advanced database queries and optimization' },
        { name: 'R', level: 85, description: 'Statistical analysis and data science' },
        { name: 'JavaScript/HTML/CSS', level: 88, description: 'Web development and interfaces' }
      ]
    },
    'AI/ML': {
      icon: Brain,
      color: 'neon-purple',
      skills: [
        { name: 'Predictive Modeling', level: 92, description: 'Advanced ML model development' },
        { name: 'NLP & GenAI', level: 88, description: 'Natural language processing and LLMs' },
        { name: 'Deep Learning', level: 85, description: 'Neural networks and advanced architectures' },
        { name: 'Classification & Clustering', level: 90, description: 'Supervised and unsupervised learning' }
      ]
    },
    'Libraries': {
      icon: Cpu,
      color: 'neon-blue',
      skills: [
        { name: 'TensorFlow/Keras', level: 88, description: 'Deep learning frameworks' },
        { name: 'Scikit-learn', level: 92, description: 'Machine learning library' },
        { name: 'Pandas/NumPy', level: 95, description: 'Data manipulation and analysis' },
        { name: 'XGBoost', level: 85, description: 'Gradient boosting framework' }
      ]
    },
    'Visualization': {
      icon: Globe,
      color: 'neon-purple',
      skills: [
        { name: 'Tableau', level: 88, description: 'Advanced data visualization' },
        { name: 'Power BI', level: 90, description: 'Business intelligence dashboards' },
        { name: 'Plotly/Matplotlib', level: 92, description: 'Python visualization libraries' },
        { name: 'Streamlit', level: 85, description: 'Interactive web applications' }
      ]
    },
    'Concepts': {
      icon: Brain,
      color: 'neon-blue',
      skills: [
        { name: 'ETL Pipelines', level: 90, description: 'Data extraction and processing' },
        { name: 'Feature Engineering', level: 88, description: 'Advanced feature selection and creation' },
        { name: 'Model Deployment', level: 85, description: 'Production ML systems' },
        { name: 'Time Series Forecasting', level: 82, description: 'Temporal data analysis' }
      ]
    },
    'Tools': {
      icon: Globe,
      color: 'neon-purple',
      skills: [
        { name: 'Git', level: 92, description: 'Version control and collaboration' },
        { name: 'Supabase/Firebase', level: 85, description: 'Backend as a service platforms' },
        { name: 'IBM Watson', level: 80, description: 'AI and cloud services' },
        { name: 'REST APIs', level: 88, description: 'API development and integration' }
      ]
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentSkills = skillCategories[activeCategory as keyof typeof skillCategories].skills;
      const newAnimatedSkills = new Set<string>();
      currentSkills.forEach((skill, index) => {
        setTimeout(() => {
          setAnimatedSkills(prev => new Set([...prev, skill.name]));
        }, index * 200);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            Technical Arsenal
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive skillset spanning AI/ML, data science, and full-stack development.
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(skillCategories).map(([category, data]) => {
            const IconComponent = data.icon;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setAnimatedSkills(new Set());
                }}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? `bg-${data.color}/20 text-${data.color} border border-${data.color}/40 scale-105`
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Radial Visualization */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Center Core */}
              <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-white animate-pulse" />
              </div>

              {/* Skill Nodes */}
              {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => {
                const angle = (index * 90) - 90; // Distribute evenly
                const radius = 120;
                const x = Math.cos(angle * Math.PI / 180) * radius;
                const y = Math.sin(angle * Math.PI / 180) * radius;
                const isAnimated = animatedSkills.has(skill.name);
                
                return (
                  <div
                    key={skill.name}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                      isAnimated ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                    style={{
                      left: `50%`,
                      top: `50%`,
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`
                    }}
                  >
                    <div className={`w-16 h-16 rounded-full bg-${skillCategories[activeCategory as keyof typeof skillCategories].color}/20 border-2 border-${skillCategories[activeCategory as keyof typeof skillCategories].color}/40 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 group`}>
                      <div className={`w-8 h-8 rounded-full bg-${skillCategories[activeCategory as keyof typeof skillCategories].color}/60 flex items-center justify-center`}>
                        <div className="text-xs font-bold text-white">
                          {skill.level}
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-2 text-xs font-semibold text-gray-300">
                      {skill.name}
                    </div>
                    
                    {/* Connection Line */}
                    <div 
                      className={`absolute w-0.5 bg-${skillCategories[activeCategory as keyof typeof skillCategories].color}/30`}
                      style={{
                        height: `${radius - 40}px`,
                        left: '50%',
                        top: '50%',
                        transformOrigin: 'top center',
                        transform: `translateX(-50%) rotate(${angle + 180}deg)`
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skill Details */}
          <div className="space-y-6">
            <h3 className={`text-3xl font-bold text-${skillCategories[activeCategory as keyof typeof skillCategories].color} mb-8`}>
              {activeCategory} Mastery
            </h3>
            
            {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-${skillCategories[activeCategory as keyof typeof skillCategories].color}/20 transition-all duration-500 ${
                  animatedSkills.has(skill.name) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{skill.name}</h4>
                    <p className="text-gray-400 text-sm">{skill.description}</p>
                  </div>
                  <div className={`text-2xl font-bold text-${skillCategories[activeCategory as keyof typeof skillCategories].color}`}>
                    {skill.level}%
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r from-${skillCategories[activeCategory as keyof typeof skillCategories].color} to-${skillCategories[activeCategory as keyof typeof skillCategories].color}/60 transition-all duration-1000 ease-out`}
                    style={{ 
                      width: animatedSkills.has(skill.name) ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 150 + 300}ms`
                    }}
                  >
                    <div className="w-full h-full bg-white/20 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20">
            <Database className="w-12 h-12 text-neon-blue mx-auto mb-4" />
            <div className="text-3xl font-bold text-neon-blue mb-2">20+</div>
            <div className="text-gray-400">Core Technologies</div>
          </div>
          
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/20">
            <Brain className="w-12 h-12 text-neon-purple mx-auto mb-4" />
            <div className="text-3xl font-bold text-neon-purple mb-2">10+</div>
            <div className="text-gray-400">AI/ML Frameworks</div>
          </div>
          
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-blue/20">
            <Zap className="w-12 h-12 text-neon-blue mx-auto mb-4 animate-pulse" />
            <div className="text-3xl font-bold text-neon-blue mb-2">100x</div>
            <div className="text-gray-400">Output Multiplier</div>
          </div>
        </div>
      </div>
    </section>
  );
};