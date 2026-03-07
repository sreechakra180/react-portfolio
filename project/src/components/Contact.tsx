import React, { useState } from 'react';
import { Mail, MessageSquare, Zap, Github, Linkedin, ExternalLink, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: '#',
      color: 'neon-blue',
      description: 'Professional networking and updates'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: '#',
      color: 'neon-purple',
      description: 'Open source projects and contributions'
    },
    {
      name: 'Portfolio',
      icon: ExternalLink,
      url: '#',
      color: 'neon-blue',
      description: 'Complete project showcase'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            Neural Link Portal
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Establish quantum communication through secure channels. Ready to collaborate on the next breakthrough?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Quantum Communication Interface */}
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20">
              <h3 className="text-2xl font-bold text-neon-blue mb-6 flex items-center">
                <Zap className="w-6 h-6 mr-3 animate-pulse" />
                Quantum Communication
              </h3>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                Ready to build something extraordinary? Whether you're looking to collaborate on cutting-edge AI projects, 
                discuss quantum computing applications, or explore innovative business solutions, let's connect through 
                secure neural channels.
              </p>

              <button
                onClick={() => setIsModalOpen(true)}
                className="group w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold py-4 px-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-neon-blue/25 flex items-center justify-center space-x-3"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Initialize Neural Link</span>
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
              </button>

              <div className="mt-6 text-center text-gray-400 text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>Quantum channels operational</span>
                </div>
              </div>
            </div>

            {/* Response Time Stats */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/20">
              <h4 className="text-lg font-bold text-neon-purple mb-4">Response Metrics</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-blue mb-1">&lt;4h</div>
                  <div className="text-gray-400 text-xs">Average Response</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-purple mb-1">100%</div>
                  <div className="text-gray-400 text-xs">Encryption Level</div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Orbs */}
          <div className="relative">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-neon-purple mb-4">Quantum Social Orbs</h3>
              <p className="text-gray-300">Connect through multiple dimensional portals</p>
            </div>

            <div className="space-y-6">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-${link.color}/20 hover:border-${link.color}/40 transition-all duration-300 hover:scale-105`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-full bg-${link.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <link.icon className={`w-8 h-8 text-${link.color} group-hover:animate-pulse`} />
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-lg font-bold text-${link.color} mb-1`}>
                        {link.name}
                      </h4>
                      <p className="text-gray-400 text-sm">{link.description}</p>
                    </div>
                    <ExternalLink className={`w-5 h-5 text-${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  </div>
                </a>
              ))}
            </div>

            {/* Security Notice */}
            <div className="mt-8 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-xl p-6 border border-neon-blue/20">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Secure Communication</h4>
                  <p className="text-gray-300 text-sm">
                    All communications are quantum-encrypted. No personal data is exposed. 
                    Professional inquiries only through verified channels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <div className="relative bg-quantum/95 backdrop-blur-lg rounded-xl p-8 border border-neon-blue/30 max-w-md w-full mx-4">
              <h3 className="text-2xl font-bold text-neon-blue mb-6 text-center">
                Neural Link Interface
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Identity Vector
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-colors"
                    placeholder="Enter your identifier..."
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Quantum Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-colors"
                    placeholder="quantum@domain.com"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message Protocol
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-colors resize-none"
                    placeholder="Describe your quantum collaboration proposal..."
                    required
                  />
                </div>
                
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 bg-gray-600/50 text-gray-300 font-semibold rounded-lg hover:bg-gray-600/70 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold py-3 px-6 rounded-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};