'use client'
import React from 'react';
import { Zap, DollarSign, Rocket, Globe2, Bot, Headphones } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Fast Delivery",
      description: "We deliver projects quickly without compromising quality.",
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500",
      bgGlow: "from-cyan-500/10 to-blue-500/10"
    },
    {
      icon: <DollarSign className="w-7 h-7" />,
      title: "Budget-Friendly",
      description: "Quality technology solutions priced for growing businesses.",
      color: "green",
      gradient: "from-green-400 to-emerald-500",
      bgGlow: "from-green-500/10 to-emerald-500/10"
    },
    {
      icon: <Rocket className="w-7 h-7" />,
      title: "Future-Ready Systems",
      description: "Scalable systems that grow with your company.",
      color: "purple",
      gradient: "from-purple-400 to-pink-500",
      bgGlow: "from-purple-500/10 to-pink-500/10"
    },
    {
      icon: <Globe2 className="w-7 h-7" />,
      title: "International Service",
      description: "We work with clients worldwide — no borders, no limits.",
      color: "blue",
      gradient: "from-blue-400 to-cyan-500",
      bgGlow: "from-blue-500/10 to-cyan-500/10"
    },
    {
      icon: <Bot className="w-7 h-7" />,
      title: "Automation Experts",
      description: "AI, workflows, and automations that save hours every week.",
      color: "pink",
      gradient: "from-pink-400 to-purple-500",
      bgGlow: "from-pink-500/10 to-purple-500/10"
    },
    {
      icon: <Headphones className="w-7 h-7" />,
      title: "Dedicated Support",
      description: "We provide ongoing support for every client.",
      color: "orange",
      gradient: "from-orange-400 to-red-500",
      bgGlow: "from-orange-500/10 to-red-500/10"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: "text-cyan-400 border-cyan-400/40",
      green: "text-green-400 border-green-400/40",
      purple: "text-purple-400 border-purple-400/40",
      blue: "text-blue-400 border-blue-400/40",
      pink: "text-pink-400 border-pink-400/40",
      orange: "text-orange-400 border-orange-400/40"
    };
    return colors[color];
  };

  return (
    <section className="relative py-32 bg-[#000814] overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(10, 239, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridMove 20s linear infinite'
        }}></div>
      </div>

      {/* Large floating orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[150px] animate-float-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[150px] animate-float-slow-delayed"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl"></div>
              <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-400/30 backdrop-blur-md">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
                <span className="text-sm font-mono text-purple-300 tracking-wider">WHY CHOOSE US</span>
              </div>
            </div>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
            <span className="text-white">Built for </span>
            <br className="hidden sm:inline" />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Your Success
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 blur-sm"></div>
            </span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            We combine speed, quality, and innovation to deliver digital solutions that help your business thrive in the modern world.
          </p>
        </div>

        {/* Features Grid - Enhanced */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {features.map((feature, index) => {
            const colorClasses = getColorClasses(feature.color);
            
            return (
              <div
                key={index}
                className="group relative transform hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Outer glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`}></div>
                
                {/* Card */}
                <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 group-hover:border-white/30 transition-all duration-500 overflow-hidden">
                  
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                  
                  {/* Top corner accent */}
                  <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-all duration-700`}></div>
                  
                  {/* Animated scan line */}
                  <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.gradient} animate-scan-down blur-sm`}></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon container - Enhanced */}
                    <div className="relative mb-6">
                      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.bgGlow} border ${colorClasses} backdrop-blur-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                        <div className={colorClasses.split(' ')[0]}>
                          {feature.icon}
                        </div>
                      </div>
                      
                      {/* Orbiting particles */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient} animate-ping`}></div>
                        <div className={`absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient} animate-ping`} style={{ animationDelay: '0.5s' }}></div>
                      </div>

                      {/* Glow effect behind icon */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full`}></div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-500">
                      {feature.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                  
                  {/* Corner decorations */}
                  <div className={`absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 ${colorClasses.split(' ')[1]} rounded-tl-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                  <div className={`absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 ${colorClasses.split(' ')[1]} rounded-br-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section - Completely Redesigned */}
        <div className="relative">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl blur-2xl"></div>
          
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10">
            {[
              { value: "50+", label: "Projects Delivered", icon: "🚀", color: "from-cyan-400 to-blue-500" },
              { value: "98%", label: "Client Satisfaction", icon: "⭐", color: "from-purple-400 to-pink-500" },
              { value: "24/7", label: "Support Available", icon: "🛟", color: "from-blue-400 to-cyan-500" },
              { value: "15+", label: "Countries Served", icon: "🌍", color: "from-pink-400 to-orange-500" }
            ].map((stat, index) => (
              <div
                key={index}
                className="relative group text-center cursor-pointer"
              >
                {/* Hover glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}></div>
                
                <div className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/5 group-hover:border-white/20 group-hover:bg-white/[0.05] transition-all duration-500">
                  {/* Animated scan line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-scan-horizontal"></div>
                  
                  {/* Icon emoji */}
                  <div className="text-4xl mb-3 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                    {stat.icon}
                  </div>
                  
                  {/* Value */}
                  <div className={`text-5xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-500`}>
                    {stat.value}
                  </div>
                  
                  {/* Label */}
                  <div className="text-gray-400 text-sm font-medium group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </div>

                  {/* Bottom glow line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-30px) translateX(20px);
          }
        }

        @keyframes float-slow-delayed {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-40px) translateX(-20px);
          }
        }

        @keyframes scan-horizontal {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes scan-down {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(500px);
          }
        }

        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }

        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }

        .animate-float-slow-delayed {
          animation: float-slow-delayed 15s ease-in-out infinite;
        }

        .animate-scan-horizontal {
          animation: scan-horizontal 2s linear infinite;
        }

        .animate-scan-down {
          animation: scan-down 3s linear infinite;
        }
      `}</style>
    </section>
  );
}