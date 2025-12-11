import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Github, ArrowRight, Heart, Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Contact', href: '/contact' }
    ],
    services: [
      { name: 'Web Development', href: '/services#web' },
      { name: 'E-Commerce', href: '/services#ecommerce' },
      { name: 'Automation', href: '/services#automation' },
      { name: 'Integrations', href: '/services#integrations' }
    ],
    resources: [
      { name: 'Blog', href: '/blog' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'FAQs', href: '/faq' },
      { name: 'Support', href: '/support' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' }
    ]
  };

  const socialLinks = [
    { 
      name: 'Facebook', 
      icon: <Facebook className="w-5 h-5" />, 
      href: '#',
      color: 'hover:text-blue-400'
    },
    { 
      name: 'Twitter', 
      icon: <Twitter className="w-5 h-5" />, 
      href: '#',
      color: 'hover:text-cyan-400'
    },
    { 
      name: 'LinkedIn', 
      icon: <Linkedin className="w-5 h-5" />, 
      href: '#',
      color: 'hover:text-blue-500'
    },
    { 
      name: 'Instagram', 
      icon: <Instagram className="w-5 h-5" />, 
      href: '#',
      color: 'hover:text-pink-400'
    },
  ];

  return (
    <footer className="relative bg-linear-to-b from-[#000814] to-[#0A0F1F] overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-linear(rgba(10, 239, 255, 0.2) 1px, transparent 1px),
            linear-linear(90deg, rgba(168, 85, 247, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            
            {/* Left Content */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-4">
                <span className="bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Stay Updated
                </span>
              </h3>
              <p className="text-gray-400 text-lg">
                Subscribe to our newsletter for the latest updates, tips, and exclusive offers.
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="relative">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 focus:border-cyan-400/50 focus:outline-none text-white placeholder-gray-500 transition-all duration-300"
                  />
                </div>
                <button className="relative px-8 py-4 font-bold text-white overflow-hidden rounded-xl group shrink-0">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-purple-600"></div>
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center gap-2">
                    Subscribe
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            
            {/* Company Info - Spans 2 columns */}
            <div className="col-span-2">
              {/* Logo */}
              <div className="mb-6">
                <div className="relative inline-block group">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                  <h2 className="relative text-2xl font-extrabold bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                    S&S Global Tech
                  </h2>
                  <div className="text-[10px] text-cyan-400/60 font-mono tracking-widest mt-0.5">
                    DIGITAL SOLUTIONS
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                Transforming businesses with intelligent digital solutions. We deliver websites, automations, and integrations that drive real results.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:hello@ssglobaltech.com" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors duration-300 group">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyan-400/30 transition-all duration-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-sm">snsglobal02@gmail.com</span>
                </a>

                <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors duration-300 group">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyan-400/30 transition-all duration-300">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-sm">+61 </span>
                </a>

                <div className="flex items-center gap-3 text-gray-400 group">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-sm">Global Services Worldwide</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Services
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              
              {/* Copyright */}
              <div className="text-gray-500 text-sm text-center md:text-left">
                <p className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                  © {currentYear} S&S Global Tech. All rights reserved. 
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-1">
                    Made with <Heart className="w-4 h-4 text-red-400 fill-red-400 animate-pulse" /> and <Zap className="w-4 h-4 text-cyan-400" />
                  </span>
                </p>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className={`group relative p-3 rounded-lg bg-white/5 border border-white/10 text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 hover:border-white/30`}
                  >
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-400/0 to-purple-400/0 group-hover:from-cyan-400/10 group-hover:to-purple-400/10 rounded-lg transition-all duration-300"></div>
                    <div className="relative">
                      {social.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Badges / Certifications (Optional) */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
              <div className="text-gray-600 text-xs font-mono">SSL SECURED</div>
              <div className="text-gray-600 text-xs font-mono">GDPR COMPLIANT</div>
              <div className="text-gray-600 text-xs font-mono">24/7 SUPPORT</div>
              <div className="text-gray-600 text-xs font-mono">99.9% UPTIME</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom linear Line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent"></div>
    </footer>
  );
}