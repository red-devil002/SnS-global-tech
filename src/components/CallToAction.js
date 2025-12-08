'use client'
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Zap, Mail, Calendar } from 'lucide-react';

export default function CallToAction() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Particle system for background
    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * -1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.hue = Math.random() * 60 + 180; // Cyan to purple range
      }

      update() {
        this.y += this.speedY;
        if (this.y < 0) {
          this.reset();
          this.y = canvas.height;
        }
      }

      draw() {
        ctx.fillStyle = `hsla(${this.hue}, 100%, 60%, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative py-32 bg-linear-to-b from-[#0A0F1F] via-[#000814] to-[#000814] overflow-hidden">
      {/* Animated particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
      />

      {/* Large glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[150px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-400/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(10, 239, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Card */}
        <div className="relative">
          
          {/* Outer glow effect */}
          <div className="absolute -inset-4 bg-linear-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20 rounded-[3rem] blur-3xl"></div>
          
          {/* Main card */}
          <div className="relative rounded-[2.5rem] bg-linear-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 overflow-hidden shadow-2xl">
            
            {/* Animated linear border */}
            <div className="absolute inset-0 rounded-[2.5rem] p-0.5 bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-50">
              <div className="absolute inset-0.5 rounded-[2.4rem] bg-linear-to-br from-[#0A0F1F] to-[#000814]"></div>
            </div>

            {/* Animated corner accents */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-linear-to-br from-cyan-400/30 to-transparent rounded-tl-[2.5rem] blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-linear-to-tl from-purple-400/30 to-transparent rounded-br-[2.5rem] blur-2xl"></div>

            {/* Scan line effect */}
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent animate-scan-horizontal blur-sm"></div>
            </div>

            <div className="relative p-12 sm:p-16 text-center">
              
              {/* Badge */}
              <div className="inline-block mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400/20 to-purple-400/20 blur-xl"></div>
                  <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-md">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-sm font-mono text-cyan-300 tracking-wider">READY TO START?</span>
                    <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
                  </div>
                </div>
              </div>

              {/* Main Heading */}
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
                <span className="text-white">Let's Build Something</span>
                <br />
                <span className="relative inline-block">
                  <span className="bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-linear">
                    Extraordinary
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 blur-sm animate-pulse"></div>
                </span>
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-xl sm:text-2xl max-w-3xl mx-auto leading-relaxed mb-12">
                Start your project with a team that understands design, technology, and business. Tell us your idea — we'll turn it into a digital reality.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                
                {/* Primary Button */}
                <button className="group relative px-10 py-5 font-bold text-lg text-white overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105">
                  {/* Animated linear background */}
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-600"></div>
                  
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Shine effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                  
                  {/* Content */}
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Zap className="w-6 h-6" />
                    Get Free Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </button>

                {/* Secondary Button */}
                <button className="group relative px-10 py-5 font-semibold text-lg text-cyan-400 overflow-hidden rounded-2xl border-2 border-cyan-400/40 hover:border-cyan-400 transition-all duration-300 hover:scale-105">
                  <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors duration-300"></div>
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Calendar className="w-5 h-5" />
                    Schedule a Call
                  </span>
                </button>
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                {[
                  { icon: "✓", text: "Free Consultation" },
                  { icon: "✓", text: "Fast Turnaround" },
                  { icon: "✓", text: "Budget-Friendly" },
                  { icon: "✓", text: "24/7 Support" }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-300 group cursor-pointer"
                  >
                    <span className="text-cyan-400 font-bold group-hover:scale-125 transition-transform duration-300">
                      {feature.icon}
                    </span>
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="mt-12 pt-12 border-t border-white/10">
                <p className="text-gray-400 text-sm mb-4">
                  Or reach us directly at
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  
                  {/* Email */}
                  <a
                    href="mailto:hello@ssglobaltech.com"
                    className="group flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:scale-105"
                  >
                    <div className="p-2 rounded-lg bg-linear-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/30">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Email</div>
                      <div className="text-sm font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                        hello@ssglobaltech.com
                      </div>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="#"
                    className="group flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-green-400/30 transition-all duration-300 hover:scale-105"
                  >
                    <div className="p-2 rounded-lg bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-400/30">
                      <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">WhatsApp</div>
                      <div className="text-sm font-semibold text-green-400 group-hover:text-green-300 transition-colors">
                        Chat with us
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-6">Trusted by businesses worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-24 h-12 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10"></div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes scan-horizontal {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes linear {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-scan-horizontal {
          animation: scan-horizontal 3s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-linear {
          background-size: 200% auto;
          animation: linear 3s ease infinite;
        }
      `}</style>
    </section>
  );
}