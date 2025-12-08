'use client'
import React, { useState } from 'react';
import { Code, Layout, Palette, RefreshCw, ShoppingCart, CreditCard, Plug, Database, BarChart, Zap, Bot, Workflow, GitBranch, Cloud, ArrowRight, CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Services', icon: <Zap className="w-4 h-4" /> },
    { id: 'web', label: 'Web & Digital', icon: <Code className="w-4 h-4" /> },
    { id: 'integration', label: 'Integrations', icon: <Plug className="w-4 h-4" /> },
    { id: 'automation', label: 'Automation', icon: <Bot className="w-4 h-4" /> }
  ];

  const services = [
    // Web & Digital Services
    {
      category: 'web',
      icon: <Code className="w-8 h-8" />,
      title: "Website Development",
      description: "We design and develop stunning websites using modern frameworks like Next.js and React. Fast, secure, and built to impress your customers.",
      features: [
        "Responsive Design",
        "SEO Optimized",
        "Fast Loading Speed",
        "Modern Frameworks"
      ],
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      category: 'web',
      icon: <Layout className="w-8 h-8" />,
      title: "Landing Pages",
      description: "Precision‑built landing pages designed to convert — perfect for marketing campaigns, promotions, and lead generation.",
      features: [
        "High Conversion Design",
        "A/B Testing Ready",
        "Mobile Optimized",
        "Analytics Integration"
      ],
      color: "purple",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      category: 'web',
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Intuitive, clean, and modern interfaces created with user‑experience principles for better engagement and retention.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Design Systems"
      ],
      color: "blue",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      category: 'web',
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Website Redesign",
      description: "We transform outdated websites into modern, high‑performing digital assets that reflect your brand's identity and goals.",
      features: [
        "Brand Refresh",
        "Performance Boost",
        "Modern Tech Stack",
        "Content Migration"
      ],
      color: "pink",
      gradient: "from-pink-400 to-purple-500"
    },
    {
      category: 'web',
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E‑Commerce Stores",
      description: "Professional online stores with product management, payment gateways, shipping logic, and marketing tools.",
      features: [
        "Product Management",
        "Payment Gateways",
        "Inventory System",
        "Marketing Tools"
      ],
      color: "green",
      gradient: "from-green-400 to-emerald-500"
    },
    // Integration Services
    {
      category: 'integration',
      icon: <CreditCard className="w-8 h-8" />,
      title: "Payment Integrations",
      description: "Secure and seamless payment gateways for e-commerce and service platforms.",
      features: [
        "Multiple Gateways",
        "Secure Processing",
        "Recurring Billing",
        "Fraud Detection"
      ],
      color: "orange",
      gradient: "from-orange-400 to-red-500"
    },
    {
      category: 'integration',
      icon: <Plug className="w-8 h-8" />,
      title: "API Integrations",
      description: "Custom API connections that link your apps and automate your operations.",
      features: [
        "RESTful APIs",
        "Webhook Setup",
        "Real-time Sync",
        "Custom Endpoints"
      ],
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      category: 'integration',
      icon: <Database className="w-8 h-8" />,
      title: "CRM Integrations",
      description: "Connect your website to HubSpot, Zoho, Salesforce, or any CRM to improve customer management.",
      features: [
        "HubSpot Integration",
        "Salesforce Sync",
        "Zoho Connect",
        "Custom CRM Setup"
      ],
      color: "purple",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      category: 'integration',
      icon: <BarChart className="w-8 h-8" />,
      title: "Dashboard Creation",
      description: "Custom dashboards for analytics, automation statuses, and business insights.",
      features: [
        "Real-time Analytics",
        "Custom Metrics",
        "Data Visualization",
        "Mobile Access"
      ],
      color: "blue",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      category: 'integration',
      icon: <Zap className="w-8 h-8" />,
      title: "Automation Triggers",
      description: "Automated systems that perform actions based on real‑time events.",
      features: [
        "Event-based Actions",
        "Conditional Logic",
        "Multi-step Workflows",
        "Error Handling"
      ],
      color: "pink",
      gradient: "from-pink-400 to-purple-500"
    },
    // Automation Services
    {
      category: 'automation',
      icon: <GitBranch className="w-8 h-8" />,
      title: "Zapier Automation",
      description: "Connect apps and automate tasks using powerful Zapier workflows.",
      features: [
        "5000+ App Connections",
        "Multi-step Zaps",
        "Custom Filters",
        "Schedule Triggers"
      ],
      color: "orange",
      gradient: "from-orange-400 to-red-500"
    },
    {
      category: 'automation',
      icon: <Workflow className="w-8 h-8" />,
      title: "Make.com Workflows",
      description: "Advanced workflow automation for business operations.",
      features: [
        "Visual Builder",
        "Complex Scenarios",
        "Data Processing",
        "Error Recovery"
      ],
      color: "cyan",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      category: 'automation',
      icon: <Bot className="w-8 h-8" />,
      title: "AI Workflows",
      description: "Integrate AI into your systems for content generation, chatbots, automation, and more.",
      features: [
        "GPT Integration",
        "Custom AI Models",
        "Chatbot Development",
        "Content Generation"
      ],
      color: "purple",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      category: 'automation',
      icon: <Cloud className="w-8 h-8" />,
      title: "Data Syncing",
      description: "Ensure your platforms stay updated with real‑time data synchronization.",
      features: [
        "Real-time Sync",
        "Bi-directional Updates",
        "Conflict Resolution",
        "Data Validation"
      ],
      color: "blue",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      category: 'automation',
      icon: <Zap className="w-8 h-8" />,
      title: "Business Automation Pipelines",
      description: "Complete automation systems that save you hours every week and reduce human error.",
      features: [
        "End-to-end Automation",
        "Process Optimization",
        "Time Tracking",
        "ROI Reports"
      ],
      color: "green",
      gradient: "from-green-400 to-emerald-500"
    }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const getColorClasses = (color) => {
    const colors = {
      cyan: "text-cyan-400 border-cyan-400/30",
      purple: "text-purple-400 border-purple-400/30",
      blue: "text-blue-400 border-blue-400/30",
      pink: "text-pink-400 border-pink-400/30",
      green: "text-green-400 border-green-400/30",
      orange: "text-orange-400 border-orange-400/30"
    };
    return colors[color];
  };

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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Badge */}
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl"></div>
              <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-sm font-mono text-cyan-300 tracking-wider">OUR SERVICES</span>
              </div>
            </div>
          </div>

          {/* Page Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Our Services
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-300 text-xl sm:text-2xl max-w-4xl mx-auto leading-relaxed mb-12">
            Powerful Digital Solutions Designed for Growth
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: "15+", label: "Services" },
              { value: "50+", label: "Projects" },
              { value: "98%", label: "Satisfaction" },
              { value: "24/7", label: "Support" }
            ].map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
              >
                <div className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-12 bg-[#000814]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'text-white scale-105'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeCategory === category.id && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 blur-lg opacity-50 rounded-xl"></div>
                  </>
                )}
                {activeCategory !== category.id && (
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl"></div>
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {category.icon}
                  {category.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-20 bg-[#000814]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Headers */}
          {['web', 'integration', 'automation'].map((cat) => {
            const categoryServices = services.filter(s => s.category === cat);
            if (activeCategory !== 'all' && activeCategory !== cat) return null;
            
            const categoryTitles = {
              web: 'Web & Digital Services',
              integration: 'Integrations',
              automation: 'Automation'
            };

            return (
              <div key={cat} className="mb-20">
                <div className="mb-12">
                  <h2 className="text-4xl font-extrabold text-white mb-3">
                    {categoryTitles[cat]}
                  </h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryServices.map((service, index) => {
                    const colorClasses = getColorClasses(service.color);
                    
                    return (
                      <div
                        key={index}
                        className="group relative"
                      >
                        {/* Glow effect */}
                        <div className={`absolute -inset-1 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`}></div>
                        
                        {/* Card */}
                        <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 group-hover:border-white/30 transition-all duration-500 overflow-hidden">
                          
                          {/* Scan line */}
                          <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.gradient} animate-scan-down blur-sm`}></div>
                          </div>

                          {/* Icon */}
                          <div className="relative mb-6">
                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border ${colorClasses} backdrop-blur-sm group-hover:scale-110 transition-transform duration-500`}>
                              <div className={colorClasses.split(' ')[0]}>
                                {service.icon}
                              </div>
                            </div>
                            
                            {/* Floating particle */}
                            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-r opacity-0 group-hover:opacity-100 animate-ping" style={{ background: `linear-gradient(to right, ${service.gradient})` }}></div>
                          </div>

                          {/* Title */}
                          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                            {service.title}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {service.description}
                          </p>

                          {/* Features List */}
                          <ul className="space-y-2 mb-6">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Learn More Link */}
                          <button className={`flex items-center gap-2 text-sm font-semibold ${colorClasses.split(' ')[0]} group-hover:gap-3 transition-all duration-300`}>
                            <span>Learn More</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                          </button>

                          {/* Bottom accent */}
                          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl`}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#000814] to-[#0A0F1F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-6">
            <span className="text-white">Ready to Get Started?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Let's discuss how our services can help transform your business.
          </p>
          <button className="relative px-10 py-5 font-bold text-lg text-white overflow-hidden rounded-2xl group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center justify-center gap-3">
              Get Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </section>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes scan-down {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(500px);
          }
        }

        .animate-scan-down {
          animation: scan-down 3s linear infinite;
        }
      `}</style>
    </div>
  );
}