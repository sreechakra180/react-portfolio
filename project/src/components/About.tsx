import React from 'react';
import { Clock, Dna, Quote } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
            The Quad-Degree Phenomenon
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            One of the very few students globally pursuing four degrees simultaneously while building the future of AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - DNA Helix Visualization */}
          <div className="relative">
            <div className="w-full h-96 relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-32 h-80">
                  <Dna className="w-full h-full text-neon-blue animate-spin-slow opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/20 to-transparent animate-pulse" />
                </div>
              </div>
              
              {/* Floating Code Snippets */}
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-xs font-mono text-neon-blue border border-neon-blue/20 animate-float">
                {'def quantum_mind(): return ∞'}
              </div>
              <div className="absolute bottom-8 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-xs font-mono text-neon-purple border border-neon-purple/20 animate-float-delayed">
                {'while(alive) { innovate(); }'}
              </div>
              <div className="absolute top-1/2 right-8 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-xs font-mono text-neon-blue border border-neon-blue/20 animate-float-slow">
                {'AI.consciousness = true'}
              </div>
            </div>
            
            {/* Quantum Clock */}
            <div className="mt-8 flex justify-center">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/30">
                <div className="flex items-center space-x-4">
                  <Clock className="w-8 h-8 text-neon-purple animate-pulse" />
                  <div>
                    <div className="text-2xl font-bold text-neon-purple">Age 19</div>
                    <div className="text-gray-400">6 Years to ₹10 Cr Goal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-blue/20 hover:border-neon-blue/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-neon-blue mb-4">The 100x Output Protocol</h3>
              <p className="text-gray-300 mb-6">
                At 19, I work with the output of 100 people. Pursuing four degrees simultaneously while 
                founding Sree Connect, competing in esports, and building 30+ AI projects. Life in your 20s 
                is a high-stakes gamble - I'm all-in on becoming the catalyst that accelerates human consciousness.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-neon-blue">4</div>
                  <div className="text-sm text-gray-400">Concurrent Degrees</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-neon-purple">₹10Cr</div>
                  <div className="text-sm text-gray-400">By Age 25</div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-neon-purple/20 hover:border-neon-purple/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-neon-purple mb-4">Entrepreneurial Drive</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-neon-blue rounded-full animate-pulse" />
                  <div>
                    <div className="font-semibold text-white">Founder & CEO @ Sree Connect</div>
                    <div className="text-gray-400 text-sm">Building accessible AI tools for underserved communities</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-neon-purple rounded-full animate-pulse" />
                  <div>
                    <div className="font-semibold text-white">₹10 Crore by Age 25</div>
                    <div className="text-gray-400 text-sm">Financial independence through innovation</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-neon-blue rounded-full animate-pulse" />
                  <div>
                    <div className="font-semibold text-white">Top 0.01% Global Vision</div>
                    <div className="text-gray-400 text-sm">Elite tier of AI/Data Scientists worldwide</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Bubble */}
            <div className="relative bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-xl p-8 border border-neon-blue/20">
              <Quote className="absolute top-4 left-4 w-6 h-6 text-neon-blue opacity-50" />
              <div className="ml-10">
                <p className="text-lg font-medium text-white italic mb-4">
                  "I work with the output of 100 people, treat life in my 20s as a high-stakes gamble, 
                  and have set age 25 as a hard deadline to achieve financial and professional independence. 
                  Build everything perfectly and deploy in 6 months."
                </p>
                <div className="text-neon-purple font-semibold">— O. Sree Chakra Reddy</div>
                <div className="text-gray-400 text-sm mt-1">Founder & CEO @ Sree Connect</div>
              </div>
              <div className="absolute -bottom-2 left-8 w-4 h-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 transform rotate-45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};