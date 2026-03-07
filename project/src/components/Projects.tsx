import React, { useState } from 'react';
import { Rocket, Brain, Bot, Gamepad2, Filter, ExternalLink, Github } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'AI/ML', 'Automation', 'Analytics', 'Gaming'];

  const projects = [
    {
      title: 'Soul Echo AI',
      category: 'AI/ML',
      description: 'Full-stack AI companion platform with personas, long-term memory, emotion simulation, and real-time chat for 500+ users',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'TensorFlow', 'NLP', 'Real-time Chat', 'Emotion AI'],
      stats: { users: '500+', features: 'Memory' },
      color: 'neon-blue',
      icon: Brain,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'Automation OS',
      category: 'Automation',
      description: 'Over 500,000 lines of code enabling semi-automatic Chrome & Gmail automation, CV parsing, smart replies, and browser task orchestration',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'Chrome APIs', 'Gmail APIs', 'CV Parsing', 'Automation'],
      stats: { lines: '500K+', automation: 'Full' },
      color: 'neon-purple',
      icon: Bot,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'Churn Prediction System',
      category: 'Analytics',
      description: '92% accuracy churn prediction model that reduced false positives by 18% for financial services',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'Scikit-learn', 'XGBoost', 'Feature Engineering'],
      stats: { accuracy: '92%', improvement: '+18%' },
      color: 'neon-blue',
      icon: Brain,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'Esports Analytics Dashboard',
      category: 'Gaming',
      description: 'Heatmaps and strategy optimizers that boosted team win rate by 18% - contributed to IITM Paradox championship',
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React', 'D3.js', 'Gaming APIs', 'Strategy Analysis'],
      stats: { winrate: '+18%', champion: 'IITM' },
      color: 'neon-purple',
      icon: Gamepad2,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'SpaceX Launch Analysis',
      category: 'Analytics',
      description: '90% accuracy logistic regression model for predicting SpaceX launch success with comprehensive mission analysis',
      image: 'https://images.pexels.com/photos/586030/pexels-photo-586030.jpg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'Logistic Regression', 'Data Visualization', 'Predictive Modeling'],
      stats: { accuracy: '90%', missions: '200+' },
      color: 'neon-blue',
      icon: Rocket,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'COVID Stock Dashboard',
      category: 'Analytics',
      description: 'Anomaly detection on 3 years of Tesla & GameStop stock trends data',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'Anomaly Detection', 'Time Series', 'Financial Analysis'],
      stats: { timeframe: '3 Years', insights: 'Trends' },
      color: 'neon-purple',
      icon: Brain,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'BBC Sports Analytics',
      category: 'Analytics',
      description: 'ETL pipelines for 50,000+ financial records with comprehensive data processing',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'ETL Pipelines', 'Data Processing', 'Financial Analytics'],
      stats: { records: '50K+', automation: 'ETL' },
      color: 'neon-blue',
      icon: Brain,
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'FinDataTransformer',
      category: 'Automation',
      description: 'Automated GBP exchange rate ETL system that cut manual effort by 50%',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'ETL Automation', 'Exchange Rates', 'Process Optimization'],
      stats: { efficiency: '+50%', automation: 'Full' },
      color: 'neon-purple',
      icon: Bot,
      demoLink: '#',
      githubLink: '#'
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            30+ AI/ML Project Universe
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From 500K+ line automation systems to championship-winning esports analytics.
          </p>
        </div>

        {/* Filter System */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Filter className="w-6 h-6 text-neon-blue my-auto mr-4" />
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`group bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-${project.color}/20 hover:border-${project.color}/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-quantum via-transparent to-transparent" />
                <div className={`absolute top-4 right-4 w-12 h-12 bg-${project.color}/20 backdrop-blur-sm rounded-full flex items-center justify-center`}>
                  <project.icon className={`w-6 h-6 text-${project.color}`} />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-quantum/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <button className={`p-3 bg-${project.color}/20 backdrop-blur-sm rounded-full hover:bg-${project.color}/30 transition-all duration-300`}>
                    <ExternalLink className={`w-5 h-5 text-${project.color}`} />
                  </button>
                  <button className={`p-3 bg-${project.color}/20 backdrop-blur-sm rounded-full hover:bg-${project.color}/30 transition-all duration-300`}>
                    <Github className={`w-5 h-5 text-${project.color}`} />
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold text-${project.color} mb-2`}>
                      {project.title}
                    </h3>
                    <span className={`inline-block px-3 py-1 bg-${project.color}/10 text-${project.color} text-xs font-semibold rounded-full mb-3`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white/10 text-gray-300 text-xs rounded-full border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className={`text-xl font-bold text-${project.color} mb-1`}>
                        {value}
                      </div>
                      <div className="text-gray-400 text-xs uppercase tracking-wider">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Summary */}
        <div className="mt-16 text-center bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-neon-blue mb-2">30+</div>
              <div className="text-gray-400">AI/ML Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-purple mb-2">500K+</div>
              <div className="text-gray-400">Lines of Code</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-blue mb-2">500+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-purple mb-2">92%</div>
              <div className="text-gray-400">Best Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};