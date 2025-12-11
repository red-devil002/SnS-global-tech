'use client'
import React from 'react';
import { Code, Layout, ShoppingCart, Zap, Plug } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPreview() {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Website Development",
      description: "We craft modern, responsive, and high‑speed websites tailored to your brand and business goals. From corporate websites to personal portfolios, we build with clean design and powerful technology.",
      color: "cyan",
      linear: "from-cyan-400 to-blue-500"
    },
    {
      icon: <Layout className="w-8 h-8" />,
      title: "Landing Page Design",
      description: "Our high‑conversion landing pages help you drive sales, leads, and customer engagement. Perfect for ads, campaigns, product launches, and service promotions.",
      color: "purple",
      linear: "from-purple-400 to-pink-500"
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E‑Commerce Websites",
      description: "We build secure and scalable e‑commerce stores with intuitive shopping experiences, fast checkout flows, and seamless product management.",
      color: "blue",
      linear: "from-blue-400 to-cyan-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Automations (AI, Zapier, Make)",
      description: "Save time and eliminate manual work with automated workflows. We build AI‑powered systems and automation pipelines that streamline your operations.",
      color: "pink",
      linear: "from-pink-400 to-purple-500"
    },
    {
      icon: <Plug className="w-8 h-8" />,
      title: "Integrations (API, CRM, Payment)",
      description: "We connect your tools, apps, and platforms so your business runs smoothly. Payments, CRMs, dashboards, and custom API integrations — all in one place.",
      color: "cyan",
      linear: "from-cyan-400 to-purple-500"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: {
        border: "border-cyan-400/30",
        text: "text-cyan-400",
        glow: "group-hover:shadow-cyan-400/20",
        bg: "from-cyan-500/5 to-blue-500/5"
      },
      purple: {
        border: "border-purple-400/30",
        text: "text-purple-400",
        glow: "group-hover:shadow-purple-400/20",
        bg: "from-purple-500/5 to-pink-500/5"
      },
      blue: {
        border: "border-blue-400/30",
        text: "text-blue-400",
        glow: "group-hover:shadow-blue-400/20",
        bg: "from-blue-500/5 to-cyan-500/5"
      },
      pink: {
        border: "border-pink-400/30",
        text: "text-pink-400",
        glow: "group-hover:shadow-pink-400/20",
        bg: "from-pink-500/5 to-purple-500/5"
      }
    };
    return colors[color];
  };

  return (
    <section className="relative py-24 bg-linear-to-b from-[#000814] via-[#0A0F1F] to-[#000814] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-sm font-mono text-cyan-400">OUR SERVICES</span>
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Powerful Digital Solutions
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            From stunning websites to intelligent automation systems, we deliver technology solutions that drive real business results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const colorClasses = getColorClasses(service.color);
            
            return (
              <div
                key={index}
                className="group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 bg-linear-to-br ${colorClasses.bg} rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`}></div>
                
                {/* Card */}
                <div className={`relative h-full p-8 rounded-2xl bg-white/5 backdrop-blur-md border ${colorClasses.border} ${colorClasses.glow} shadow-lg transition-all duration-500 group-hover:scale-[1.02] group-hover:border-opacity-60 cursor-pointer overflow-hidden`}>
                  
                  {/* Animated linear line at top */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r ${service.linear} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Scan line effect */}
                  <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute top-0 left-0 right-0 h-px bg-linear-to-r ${service.linear} animate-scan-fast`}></div>
                  </div>

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`inline-flex p-4 rounded-xl bg-linear-to-br ${colorClasses.bg} border ${colorClasses.border} ${colorClasses.text} group-hover:scale-110 transition-transform duration-500`}>
                      {service.icon}
                    </div>
                    
                    {/* Floating particles */}
                    <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-linear-to-r ${service.linear} opacity-0 group-hover:opacity-100 animate-ping`}></div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed text-sm mb-6">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <Link href='/services'>
                    <div className={`flex items-center gap-2 ${colorClasses.text} font-semibold text-sm group-hover:gap-3 transition-all duration-300`}>
                      <span>Learn More</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Link href="/services">
        <div className="text-center mt-16">
          <button className="relative px-8 py-4 font-bold text-white overflow-hidden rounded-lg group">
            <div className="absolute inset-0 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-600"></div>
            <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </div>
            <span className="relative z-10 flex items-center justify-center gap-2">
              View All Services
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </Link>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes scan-fast {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(400px);
          }
        }

        .animate-scan-fast {
          animation: scan-fast 2s linear infinite;
        }
      `}</style>
    </section>
  );
}