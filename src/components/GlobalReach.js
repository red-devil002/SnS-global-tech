'use client'
import React, { useState } from 'react';
import { Globe2, MapPin, Users, Zap, TrendingUp } from 'lucide-react';

export default function GlobalReach() {
  const [activeRegion, setActiveRegion] = useState(null);

  const regions = [
    {
      name: "North America",
      countries: "USA, Canada, Mexico",
      projects: "25+",
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500",
      position: { top: "30%", left: "20%" }
    },
    {
      name: "Europe",
      countries: "UK, Germany, France, Spain",
      projects: "18+",
      color: "purple",
      gradient: "from-purple-400 to-pink-500",
      position: { top: "25%", left: "50%" }
    },
    {
      name: "Asia Pacific",
      countries: "Australia, Singapore, Japan",
      projects: "15+",
      color: "blue",
      gradient: "from-blue-400 to-cyan-500",
      position: { top: "45%", left: "75%" }
    },
    {
      name: "Middle East",
      countries: "UAE, Saudi Arabia",
      projects: "8+",
      color: "orange",
      gradient: "from-orange-400 to-red-500",
      position: { top: "40%", left: "55%" }
    }
  ];

  const stats = [
    { icon: <Globe2 className="w-6 h-6" />, value: "15+", label: "Countries", color: "from-cyan-400 to-blue-500" },
    { icon: <Users className="w-6 h-6" />, value: "100+", label: "Clients", color: "from-purple-400 to-pink-500" },
    { icon: <Zap className="w-6 h-6" />, value: "50+", label: "Projects", color: "from-blue-400 to-cyan-500" },
    { icon: <TrendingUp className="w-6 h-6" />, value: "98%", label: "Satisfaction", color: "from-pink-400 to-orange-500" }
  ];

  return (
    <section className="relative py-32 bg-gradient-to-b from-[#0A0F1F] via-[#000814] to-[#0A0F1F] overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(10, 239, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl"></div>
              <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-400/30 backdrop-blur-md">
                <Globe2 className="w-4 h-4 text-blue-400 animate-spin-slow" />
                <span className="text-sm font-mono text-blue-300 tracking-wider">GLOBAL REACH</span>
              </div>
            </div>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Serving Clients
            </span>
            <br />
            <span className="text-white">Across the Globe</span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            S & S Global Tech proudly supports businesses in multiple countries. Our global-first approach ensures you receive world‑class digital services, no matter where you are located.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - 3D Globe Visualization */}
          <div className="relative">
            {/* Main globe container */}
            <div className="relative aspect-square max-w-xl mx-auto">
              
              {/* Outer rotating rings */}
              <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '30s' }}>
                <div className="absolute inset-8 rounded-full border-2 border-dashed border-cyan-400/20"></div>
              </div>
              <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '40s' }}>
                <div className="absolute inset-16 rounded-full border border-purple-400/15"></div>
              </div>

              {/* Main globe sphere */}
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-cyan-500/5 via-blue-500/10 to-purple-600/5 backdrop-blur-xl border border-cyan-400/20 overflow-hidden group">
                
                {/* Wireframe lines */}
                <div className="absolute inset-0">
                  {/* Latitude lines */}
                  {[...Array(8)].map((_, i) => {
                    const pos = (i * 100) / 7;
                    const scale = 1 - Math.abs(50 - pos) / 50;
                    return (
                      <div
                        key={`lat-${i}`}
                        className="absolute left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
                        style={{ 
                          top: `${pos}%`,
                          width: `${scale * 100}%`
                        }}
                      />
                    );
                  })}
                  
                  {/* Longitude lines */}
                  <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '35s' }}>
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={`long-${i}`}
                        className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-purple-400/30 to-transparent"
                        style={{ left: `${(i * 100) / 12}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Central glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 blur-3xl rounded-full animate-pulse"></div>
                    <Globe2 className="relative w-32 h-32 text-cyan-400/60" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Region markers on globe */}
                {regions.map((region, index) => (
                  <div
                    key={index}
                    className="absolute cursor-pointer group/marker"
                    style={{ top: region.position.top, left: region.position.left }}
                    onMouseEnter={() => setActiveRegion(index)}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Pulsing dot */}
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${region.gradient} animate-pulse`}></div>
                      <div className={`absolute inset-0 w-4 h-4 rounded-full bg-gradient-to-r ${region.gradient} animate-ping`}></div>
                    </div>

                    {/* Connection line */}
                    <div className={`absolute top-1/2 left-1/2 w-px h-12 bg-gradient-to-b ${region.gradient} opacity-50`}></div>

                    {/* Info popup */}
                    {activeRegion === index && (
                      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-48 p-4 rounded-xl bg-black/90 backdrop-blur-xl border border-white/20 shadow-2xl z-50 animate-fade-in">
                        <div className={`text-sm font-bold bg-gradient-to-r ${region.gradient} bg-clip-text text-transparent mb-2`}>
                          {region.name}
                        </div>
                        <div className="text-xs text-gray-400 mb-2">
                          {region.countries}
                        </div>
                        <div className="text-xs text-cyan-400 font-mono">
                          {region.projects} Projects
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Scan effect */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-cyan-400/50 to-transparent animate-scan-vertical blur-sm"></div>
                </div>
              </div>

              {/* Orbiting satellites */}
              <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '20s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/50"></div>
              </div>
              <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '25s' }}>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 shadow-lg shadow-purple-400/50"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Regions & Stats */}
          <div className="space-y-8">
            
            {/* Region Cards */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-6">Our Global Presence</h3>
              
              {regions.map((region, index) => (
                <div
                  key={index}
                  className="group relative p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-500 cursor-pointer"
                  onMouseEnter={() => setActiveRegion(index)}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  {/* Hover glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${region.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-500`}></div>
                  
                  <div className="relative flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`p-3 rounded-lg bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
                        <MapPin className={`w-5 h-5 bg-gradient-to-r ${region.gradient} bg-clip-text text-transparent`} />
                      </div>
                      
                      <div>
                        <h4 className={`text-lg font-bold text-white mb-1 group-hover:bg-gradient-to-r group-hover:${region.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}>
                          {region.name}
                        </h4>
                        <p className="text-sm text-gray-400 mb-2">
                          {region.countries}
                        </p>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${region.gradient} bg-opacity-10 border border-white/10`}>
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${region.gradient} animate-pulse`}></div>
                          <span className="text-xs font-mono text-gray-300">{region.projects} Projects</span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <div className={`text-gray-400 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300`}>
                      →
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${region.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl`}></div>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="relative group p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 text-center cursor-pointer hover:scale-105"
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-500`}></div>
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className="inline-flex justify-center mb-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color} bg-opacity-10 text-white group-hover:scale-110 transition-transform duration-300`}>
                        {stat.icon}
                      </div>
                    </div>
                    
                    {/* Value */}
                    <div className={`text-3xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                      {stat.value}
                    </div>
                    
                    {/* Label */}
                    <div className="text-sm text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes scan-vertical {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500px); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translate(-50%, 10px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }

        .animate-reverse-spin {
          animation: reverse-spin 40s linear infinite;
        }

        .animate-scan-vertical {
          animation: scan-vertical 4s linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}