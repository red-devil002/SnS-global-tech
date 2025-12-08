'use client'
import React, { useState } from 'react';
import { Target, Eye, TrendingUp, Users, Award, Zap, Code, Palette, Rocket, Globe2, Heart, Sparkles, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const [activeYear, setActiveYear] = useState(3);

  const timeline = [
    {
      year: "2023",
      title: "Concept & Brand Planning",
      description: "S & S Global Tech was founded with a vision to deliver cutting-edge digital solutions.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      year: "2024",
      title: "First International Clients",
      description: "Expanded operations globally and served clients across multiple continents.",
      icon: <Globe2 className="w-6 h-6" />,
      color: "purple",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      year: "2025",
      title: "Full-Service Digital Solutions Provider",
      description: "Became a comprehensive technology partner offering web, automation, and integration services.",
      icon: <Award className="w-6 h-6" />,
      color: "blue",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      year: "Future",
      title: "Global Expansion & Technology Innovation",
      description: "Continuing to push boundaries with AI, advanced automation, and cutting-edge solutions.",
      icon: <Rocket className="w-6 h-6" />,
      color: "pink",
      gradient: "from-pink-400 to-purple-500"
    }
  ];

  const tools = [
    { name: "Next.js", logo: "⚛️", category: "Frontend" },
    { name: "React", logo: "⚛️", category: "Frontend" },
    { name: "Node.js", logo: "🟢", category: "Backend" },
    { name: "TailwindCSS", logo: "🎨", category: "Styling" },
    { name: "Zapier", logo: "⚡", category: "Automation" },
    { name: "Make.com", logo: "🔄", category: "Automation" },
    { name: "Figma", logo: "🎯", category: "Design" },
    { name: "Stripe", logo: "💳", category: "Payment" },
    { name: "AWS", logo: "☁️", category: "Cloud" },
    { name: "MongoDB", logo: "🍃", category: "Database" },
    { name: "PostgreSQL", logo: "🐘", category: "Database" },
    { name: "OpenAI", logo: "🤖", category: "AI/ML" }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation First",
      description: "We stay ahead of technology trends to deliver cutting-edge solutions.",
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Client-Centric",
      description: "Your success is our success. We build lasting partnerships.",
      color: "purple",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Speed & Quality",
      description: "Fast delivery without compromising on excellence.",
      color: "blue",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion Driven",
      description: "We love what we do and it shows in every project.",
      color: "pink",
      gradient: "from-pink-400 to-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-[#000814]">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#0A0F1F] to-[#000814] overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(10, 239, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Badge */}
          <div className="text-center mb-8">
            <div className="inline-block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl"></div>
                <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-md">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                  <span className="text-sm font-mono text-cyan-300 tracking-wider">ABOUT US</span>
                </div>
              </div>
            </div>
          </div>

          {/* Page Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              About S & S Global Tech
            </span>
          </h1>

          {/* Introduction */}
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-300 text-xl sm:text-2xl leading-relaxed text-center mb-12">
              S & S Global Tech is a modern digital services company dedicated to helping businesses elevate their digital presence through smart, powerful, and user‑centric solutions. We deliver websites, automations, and integrations that solve real business problems.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="relative py-24 bg-[#000814]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Mission */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative h-full p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/10 group-hover:border-cyan-400/30 transition-all duration-500">
                
                {/* Icon */}
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Target className="w-10 h-10 text-cyan-400" />
                </div>

                {/* Title */}
                <h2 className="text-4xl font-extrabold mb-6">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Our Mission
                  </span>
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed">
                  Our mission is to empower businesses with cutting‑edge digital tools that simplify operations, enhance customer experience, and support long-term scalability.
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-3xl"></div>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative h-full p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/10 group-hover:border-purple-400/30 transition-all duration-500">
                
                {/* Icon */}
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/30 mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Eye className="w-10 h-10 text-purple-400" />
                </div>

                {/* Title */}
                <h2 className="text-4xl font-extrabold mb-6">
                  <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    Our Vision
                  </span>
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed">
                  To become a trusted global digital partner known for delivering premium, futuristic, and user‑driven technology solutions.
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-24 bg-gradient-to-b from-[#000814] to-[#0A0F1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Our </span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              From concept to global digital solutions provider
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 transform -translate-x-1/2 hidden lg:block"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col`}
                  onMouseEnter={() => setActiveYear(index)}
                >
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:text-left'} text-center`}>
                    <div className="group relative inline-block w-full">
                      <div className={`absolute -inset-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`}></div>
                      
                      <div className={`relative p-8 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border ${
                        activeYear === index ? 'border-white/30' : 'border-white/10'
                      } transition-all duration-500 cursor-pointer`}>
                        
                        {/* Year badge */}
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${item.gradient} bg-opacity-10 border border-white/20 mb-4`}>
                          <span className="text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
                            {item.year}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-3">
                          {item.title}
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Bottom accent */}
                        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} transform ${
                          activeYear === index ? 'scale-x-100' : 'scale-x-0'
                        } transition-transform duration-500 origin-left rounded-b-2xl`}></div>
                      </div>
                    </div>
                  </div>

                  {/* Center icon */}
                  <div className="relative z-10 flex items-center justify-center w-16 h-16 my-4 lg:my-0">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-50 animate-pulse`}></div>
                    <div className={`relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${item.gradient} border-4 border-[#000814]`}>
                      <div className="text-white">
                        {item.icon}
                      </div>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-24 bg-[#000814]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Our </span>
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`}></div>
                
                <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 group-hover:border-white/30 transition-all duration-500 text-center">
                  
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <div className={`bg-gradient-to-r ${value.gradient} bg-clip-text text-transparent`}>
                      {value.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {value.description}
                  </p>

                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center rounded-b-2xl`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Technologies Section */}
      <section className="relative py-24 bg-gradient-to-b from-[#000814] to-[#0A0F1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Tools & </span>
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Technologies
              </span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              We leverage cutting-edge tools to build exceptional solutions
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-xl"></div>
                
                <div className="relative p-6 rounded-xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 group-hover:border-white/20 transition-all duration-500 text-center hover:scale-110">
                  
                  {/* Logo emoji */}
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                    {tool.logo}
                  </div>

                  {/* Name */}
                  <div className="text-sm font-semibold text-white mb-1">
                    {tool.name}
                  </div>

                  {/* Category */}
                  <div className="text-xs text-gray-500">
                    {tool.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Message Section */}
      <section className="relative py-24 bg-[#000814]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20 rounded-[3rem] blur-3xl"></div>
            
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 overflow-hidden p-12">
              
              {/* Quote icon */}
              <div className="absolute top-8 left-8 text-cyan-400/20">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
              </div>

              {/* Section Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Founder's Message
                  </span>
                </h2>
              </div>

              {/* Message */}
              <div className="relative z-10">
                <p className="text-gray-300 text-lg sm:text-xl leading-relaxed text-center mb-8">
                  S & S Global Tech was created with a passion for technology and a vision to deliver digital excellence. Our goal is to combine creativity, technology, and automation to help businesses grow globally.
                </p>

                <p className="text-gray-400 text-base leading-relaxed text-center">
                  We believe that every business deserves access to world-class digital solutions, regardless of size or location. That's why we've built a team dedicated to delivering innovation, quality, and results.
                </p>
              </div>

              {/* Signature */}
              <div className="mt-12 text-center">
                <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-1">
                  S & S Global Tech Team
                </div>
                <div className="text-sm text-gray-500">
                  Founders & Technology Leaders
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#0A0F1F] to-[#000814]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-6">
            <span className="text-white">Ready to Work </span>
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Together?
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Let's create something amazing for your business.
          </p>
          <button className="relative px-10 py-5 font-bold text-lg text-white overflow-hidden rounded-2xl group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center justify-center gap-3">
              Get in Touch
              <TrendingUp className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}