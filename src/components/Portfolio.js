'use client'
import React, { useState } from 'react';
import { ExternalLink, Code, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      description: "Modern e-commerce solution with seamless checkout and inventory management",
      tags: ["Next.js", "Stripe", "TailwindCSS"],
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "cyan"
    },
    {
      id: 2,
      title: "AI Automation Dashboard",
      category: "automation",
      description: "Intelligent workflow automation system with AI-powered insights",
      tags: ["React", "AI/ML", "API Integration"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "purple"
    },
    {
      id: 3,
      title: "Corporate Website Redesign",
      category: "web",
      description: "Complete website transformation for a global consulting firm",
      tags: ["WordPress", "UI/UX", "SEO"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "blue"
    },
    {
      id: 4,
      title: "CRM Integration System",
      category: "integration",
      description: "Seamless HubSpot and Salesforce integration with custom workflows",
      tags: ["API", "Zapier", "CRM"],
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "pink"
    },
    {
      id: 5,
      title: "SaaS Landing Page",
      category: "web",
      description: "High-converting landing page with interactive animations",
      tags: ["React", "Framer Motion", "A/B Testing"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "green"
    },
    {
      id: 6,
      title: "Payment Gateway Integration",
      category: "integration",
      description: "Multi-gateway payment solution with fraud detection",
      tags: ["Stripe", "PayPal", "Security"],
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80",
      url: "https://github.com/red-devil002/YumYard",
      color: "orange"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'automation', label: 'Automation' },
    { id: 'integration', label: 'Integration' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const getColorClasses = (color) => {
    const colors = {
      cyan: "from-cyan-400 to-blue-500",
      purple: "from-purple-400 to-pink-500",
      blue: "from-blue-400 to-cyan-500",
      pink: "from-pink-400 to-purple-500",
      green: "from-green-400 to-cyan-500",
      orange: "from-orange-400 to-pink-500"
    };
    return colors[color];
  };

  return (
    <section className="relative py-24 bg-linear-to-b from-[#000814] via-[#0A0F1F] to-[#000814] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-400/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Noise texture */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-sm font-mono text-blue-400">PORTFOLIO</span>
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Recent Projects &
            </span>
            <br />
            <span className="text-white">Client Success Stories</span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Here are some of the digital experiences we've created — from websites to automation pipelines. Each project reflects our commitment to design, performance, and seamless user experience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`relative px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {activeFilter === filter.id && (
                <>
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-purple-600 rounded-full"></div>
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-lg opacity-50 rounded-full"></div>
                </>
              )}
              {activeFilter !== filter.id && (
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full"></div>
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card */}
              <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500 hover:scale-[1.02] cursor-pointer">
                
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  {/* linear overlay */}
                  <div className={`absolute inset-0 bg-linear-to-br ${getColorClasses(project.color)} opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10`}></div>
                  
                  {/* Image */}
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay icons */}
                  <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link href={project.url} target="_blank">
                      <div className="p-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/20 hover:bg-black/70 transition-colors">
                        <ExternalLink className="w-4 h-4 text-white" />
                      </div>
                    </Link>

                    <Link href={project.url} target="_blank">
                      <div className="p-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/20 hover:bg-black/70 transition-colors">
                        <Code className="w-4 h-4 text-white" />
                      </div>
                    </Link>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <div className={`px-3 py-1 rounded-full bg-linear-to-r ${getColorClasses(project.color)} text-white text-xs font-bold backdrop-blur-sm`}>
                      {project.category.toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Project Link */}
                  <Link href={project.url} target="_blank">
                    <div className={`flex items-center gap-2 text-sm font-semibold bg-linear-to-r ${getColorClasses(project.color)} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300 cursor-pointer`}>
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </Link>
                </div>

                {/* Bottom glow line */}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r ${getColorClasses(project.color)} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <Link href="/portfolio">
        <div className="text-center mt-16">
          <button className="relative px-8 py-4 font-bold text-white overflow-hidden rounded-lg group">
            <div className="absolute inset-0 bg-linear-to-r from-blue-500 via-cyan-500 to-purple-600"></div>
            <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-500 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </div>
            <span className="relative z-10 flex items-center justify-center gap-2">
              View All Projects
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
          </button>
        </div>
        </Link>
      </div>
    </section>
  );
}