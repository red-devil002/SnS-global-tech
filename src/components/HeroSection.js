'use client'
import React, { useEffect, useRef } from 'react';
import { Globe2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
    const canvasRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });
  
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
  
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
  
      // Particle system
      const particles = [];
      const particleCount = 50;
  
      class Particle {
        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 2 + 0.5;
          this.speedX = Math.random() * 0.5 - 0.25;
          this.speedY = Math.random() * 0.5 - 0.25;
          this.opacity = Math.random() * 0.5 + 0.2;
        }
  
        update() {
          this.x += this.speedX;
          this.y += this.speedY;
  
          if (this.x > canvas.width) this.x = 0;
          if (this.x < 0) this.x = canvas.width;
          if (this.y > canvas.height) this.y = 0;
          if (this.y < 0) this.y = canvas.height;
        }
  
        draw() {
          ctx.fillStyle = `rgba(10, 239, 255, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
  
      // Initialize particles
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
  
      // Grid lines
      function drawGrid() {
        ctx.strokeStyle = 'rgba(10, 239, 255, 0.1)';
        ctx.lineWidth = 1;
  
        const gridSize = 50;
        for (let x = 0; x < canvas.width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
  
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }
  
      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        drawGrid();
        
        particles.forEach(particle => {
          particle.update();
          particle.draw();
        });
  
        requestAnimationFrame(animate);
      }
  
      animate();
  
      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
  
      const handleMouseMove = (e) => {
        mousePos.current = { x: e.clientX, y: e.clientY };
      };
  
      window.addEventListener('resize', handleResize);
      window.addEventListener('mousemove', handleMouseMove);
  
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, []);
  
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-[#000814] via-[#0A0F1F] to-[#000814]">
        {/* Animated background canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-40"
        />
  
        {/* Noise texture overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-30"></div>
  
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 animate-fadeInUp">
              {/* Cyber scan line effect */}
              <div className="relative inline-block">
                <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-cyan-400 via-blue-500 to-purple-600 animate-pulse"></div>
                
                <div className="space-y-4">
                  {/* Main Heading */}
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
                    <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                      Transforming
                    </span>
                    <br />
                    <span className="text-white">Businesses with</span>
                    <br />
                    <span className="relative inline-block">
                      <span className="bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                        Intelligent
                      </span>
                      <Sparkles className="absolute -top-2 -right-8 w-6 h-6 text-cyan-400 animate-pulse" />
                    </span>
                    <br />
                    <span className="text-white">Digital Solutions</span>
                  </h1>
  
                  {/* Subheading with neon separator */}
                  <div className="flex items-center gap-3 text-cyan-400 font-mono text-sm sm:text-base">
                    <span className="tracking-wider">Web Development</span>
                    <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span className="tracking-wider">Automations</span>
                    <span className="w-1 h-1 rounded-full bg-purple-500 animate-pulse"></span>
                    <span className="tracking-wider">Integrations</span>
                  </div>
                </div>
              </div>
  
              {/* Description */}
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                At S & S Global Tech, we help businesses of all sizes grow with future-ready digital solutions. Whether you need a high‑performance website, advanced automation workflows, or seamless integrations, we deliver technology that drives results.
              </p>
  
              {/* Mission statement */}
              <div className="relative p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-cyan-400/20">
                <div className="absolute top-0 left-0 w-20 h-0.5 bg-linear-to-r from-cyan-400 to-transparent"></div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Our mission is simple — build smart digital systems that work, scale, and make your business easier to run.
                </p>
              </div>
  
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {/* Primary Button */}
                <button className="relative px-8 py-4 font-bold text-white overflow-hidden rounded-lg group">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-600"></div>
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </div>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get a Free Quote
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
  
                {/* Secondary Button */}
                <Link href="/services">
                  <button className="relative px-8 py-4 font-semibold text-cyan-400 overflow-hidden rounded-lg border-2 border-cyan-400/30 hover:border-cyan-400 group transition-all duration-300">
                    <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors duration-300"></div>
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Explore Services
                      <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </Link>
              </div>
            </div>
  
            {/* Right Side - Futuristic Digital Sphere */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-lg aspect-square">
                
                {/* Outer energy field */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-400/20 to-purple-500/20 blur-[120px] animate-pulse"></div>
                  <div className="absolute inset-0 rounded-full bg-linear-to-br from-blue-400/15 to-pink-500/15 blur-[100px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                </div>
  
                {/* Rotating outer rings */}
                <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '20s' }}>
                  <div className="absolute inset-4 rounded-full border-2 border-dashed border-cyan-400/30"></div>
                </div>
                <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '25s' }}>
                  <div className="absolute inset-12 rounded-full border border-purple-400/20"></div>
                </div>
  
                {/* Main digital sphere */}
                <div className="absolute inset-8 rounded-full overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-700">
                  
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-blue-500/5 to-purple-600/10 backdrop-blur-xl"></div>
                  
                  {/* Wireframe grid */}
                  <div className="absolute inset-0">
                    {/* Vertical lines */}
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '30s' }}>
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={`v-${i}`}
                          className="absolute top-0 bottom-0 w-px bg-linear-to-b from-transparent via-cyan-400/30 to-transparent"
                          style={{ left: `${(i * 100) / 12}%` }}
                        />
                      ))}
                    </div>
                    
                    {/* Horizontal lines with 3D perspective */}
                    <div className="absolute inset-0">
                      {[...Array(10)].map((_, i) => {
                        const pos = (i * 100) / 9;
                        const scale = 1 - Math.abs(50 - pos) / 50;
                        return (
                          <div
                            key={`h-${i}`}
                            className="absolute left-1/2 -translate-x-1/2 h-px bg-linear-to-r from-transparent via-purple-400/40 to-transparent"
                            style={{ 
                              top: `${pos}%`,
                              width: `${scale * 100}%`
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
  
                  {/* Digital particles network */}
                  <div className="absolute inset-0">
                    {/* Major nodes */}
                    <div className="absolute top-[25%] left-[30%] w-2 h-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-pulse"></div>
                    <div className="absolute top-[40%] left-[65%] w-2 h-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50 animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                    <div className="absolute top-[60%] left-[45%] w-2 h-2 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                    <div className="absolute top-[35%] left-[80%] w-2 h-2 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50 animate-pulse" style={{ animationDelay: '0.9s' }}></div>
                    <div className="absolute top-[70%] left-[25%] w-2 h-2 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/50 animate-pulse" style={{ animationDelay: '1.2s' }}></div>
                    <div className="absolute top-[50%] left-[20%] w-2 h-2 rounded-full bg-blue-300 shadow-lg shadow-blue-300/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                    
                    {/* Connection lines */}
                    <svg className="absolute inset-0 w-full h-full">
                      <defs>
                        <linearGradient id="connection1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(10, 239, 255, 0)" />
                          <stop offset="50%" stopColor="rgba(10, 239, 255, 0.6)" />
                          <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
                        </linearGradient>
                        <linearGradient id="connection2" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="rgba(168, 85, 247, 0)" />
                          <stop offset="50%" stopColor="rgba(96, 165, 250, 0.6)" />
                          <stop offset="100%" stopColor="rgba(236, 72, 153, 0)" />
                        </linearGradient>
                      </defs>
                      <line x1="30%" y1="25%" x2="65%" y2="40%" stroke="url(#connection1)" strokeWidth="1" className="animate-pulse" />
                      <line x1="65%" y1="40%" x2="45%" y2="60%" stroke="url(#connection2)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <line x1="80%" y1="35%" x2="65%" y2="40%" stroke="url(#connection1)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1s' }} />
                      <line x1="45%" y1="60%" x2="25%" y2="70%" stroke="url(#connection2)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
                      <line x1="30%" y1="25%" x2="20%" y2="50%" stroke="url(#connection1)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '2s' }} />
                    </svg>
  
                    {/* Traveling data packets */}
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '12s' }}>
                      <div className="absolute top-[30%] left-[50%] w-1.5 h-1.5 rounded-full bg-cyan-400 blur-sm"></div>
                    </div>
                    <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '15s' }}>
                      <div className="absolute top-[70%] left-[50%] w-1.5 h-1.5 rounded-full bg-purple-400 blur-sm"></div>
                    </div>
                  </div>
  
                  {/* Center digital core */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Pulsing core */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-linear-to-br from-cyan-400/30 to-purple-500/30 blur-xl animate-pulse"></div>
                      </div>
                      
                      {/* Main icon */}
                      <div className="relative">
                        <Globe2 className="w-32 h-32 text-cyan-400/70" strokeWidth={1.5} />
                        
                        {/* Rotating binary code ring */}
                        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '8s' }}>
                          <div className="text-[8px] font-mono text-cyan-400/40 absolute top-0 left-1/2 -translate-x-1/2">101</div>
                          <div className="text-[8px] font-mono text-purple-400/40 absolute bottom-0 left-1/2 -translate-x-1/2">010</div>
                          <div className="text-[8px] font-mono text-blue-400/40 absolute left-0 top-1/2 -translate-y-1/2">110</div>
                          <div className="text-[8px] font-mono text-pink-400/40 absolute right-0 top-1/2 -translate-y-1/2">011</div>
                        </div>
                      </div>
  
                      {/* Energy rings */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute inset-0 animate-ping-slow">
                          <div className="w-full h-full rounded-full border border-cyan-400/20"></div>
                        </div>
                      </div>
                    </div>
                  </div>
  
                  {/* Holographic scan effect */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-3 bg-linear-to-b from-cyan-400/40 to-transparent animate-scan-slow blur-sm"></div>
                  </div>
  
                  {/* Glass shine effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent rounded-full"></div>
                  
                  {/* Border glow */}
                  <div className="absolute inset-0 rounded-full border border-cyan-400/20 shadow-inner shadow-cyan-400/10"></div>
                </div>
  
                {/* Orbiting energy satellites */}
                <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '18s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-linear-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/50 blur-[1px]"></div>
                </div>
                <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '22s' }}>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-linear-to-br from-purple-400 to-pink-500 shadow-lg shadow-purple-400/50 blur-[1px]"></div>
                </div>
  
                {/* Enhanced info badges */}
                <div className="absolute -top-8 -left-8 group">
                  <div className="relative p-4 rounded-xl bg-linear-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md border border-cyan-400/30 shadow-lg shadow-cyan-400/20 animate-float hover:scale-110 transition-transform cursor-pointer">
                    <div className="absolute inset-0 bg-linear-to-br from-cyan-400/0 to-cyan-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">99.9%</div>
                    <div className="text-xs font-mono text-cyan-300/80 mt-1">Uptime</div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                  </div>
                </div>
                
                <div className="absolute -bottom-8 -right-8 group">
                  <div className="relative p-4 rounded-xl bg-linear-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-md border border-purple-400/30 shadow-lg shadow-purple-400/20 animate-float-delayed hover:scale-110 transition-transform cursor-pointer">
                    <div className="absolute inset-0 bg-linear-to-br from-purple-400/0 to-purple-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">24/7</div>
                    <div className="text-xs font-mono text-purple-300/80 mt-1">Support</div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-purple-400 animate-ping"></div>
                  </div>
                </div>
  
                <div className="absolute top-1/2 -translate-y-1/2 -left-12 group">
                  <div className="relative p-4 rounded-xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-md border border-blue-400/30 shadow-lg shadow-blue-400/20 animate-float hover:scale-110 transition-transform cursor-pointer" style={{ animationDelay: '0.5s' }}>
                    <div className="absolute inset-0 bg-linear-to-br from-blue-400/0 to-blue-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2">
                      <Globe2 className="w-5 h-5 text-blue-400" />
                      <div>
                        <div className="text-sm font-bold text-blue-400">Global</div>
                        <div className="text-xs font-mono text-blue-300/80">Reach</div>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="absolute top-1/2 -translate-y-1/2 -right-12 group">
                  <div className="relative p-4 rounded-xl bg-linear-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-md border border-pink-400/30 shadow-lg shadow-pink-400/20 animate-float-delayed hover:scale-110 transition-transform cursor-pointer">
                    <div className="absolute inset-0 bg-linear-to-br from-pink-400/0 to-pink-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-pink-400" />
                      <div>
                        <div className="text-sm font-bold text-pink-400">AI</div>
                        <div className="text-xs font-mono text-pink-300/80">Powered</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#000814] to-transparent"></div>
  
        {/* CSS Animations */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
  
          @keyframes spin-slow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
  
          @keyframes reverse-spin {
            from {
              transform: rotate(360deg);
            }
            to {
              transform: rotate(0deg);
            }
          }
  
          @keyframes scan {
            0% {
              transform: translateY(0);
            }
            100% {
              transform: translateY(500px);
            }
          }
  
          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }
  
          @keyframes float-delayed {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }
  
          @keyframes ping-slow {
            0% {
              transform: scale(1);
              opacity: 1;
            }
            75%, 100% {
              transform: scale(2);
              opacity: 0;
            }
          }
  
          @keyframes scan-slow {
            0% {
              transform: translateY(-100%);
            }
            100% {
              transform: translateY(500px);
            }
          }
  
          .animate-fadeInUp {
            animation: fadeInUp 1s ease-out;
          }
  
          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }
  
          .animate-reverse-spin {
            animation: reverse-spin 15s linear infinite;
          }
  
          .animate-scan {
            animation: scan 3s linear infinite;
          }
  
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
  
          .animate-float-delayed {
            animation: float-delayed 4s ease-in-out infinite;
          }
  
          .animate-ping-slow {
            animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
          }
  
          .animate-scan-slow {
            animation: scan-slow 4s linear infinite;
          }
        `}</style>
      </section>
    );
  }
  