'use client'
import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechVision Inc.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      text: "S & S Global Tech transformed our outdated website into a modern, high-performance platform. Their attention to detail and technical expertise exceeded our expectations. The automation systems they built have saved us countless hours every week.",
      rating: 5,
      color: "cyan"
    },
    {
      name: "Michael Chen",
      role: "Founder",
      company: "E-Commerce Plus",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
      text: "Working with S & S Global Tech was a game-changer for our business. They built our e-commerce platform from scratch with seamless payment integration and inventory management. Our sales have increased by 150% since launch!",
      rating: 5,
      color: "purple"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director",
      company: "Global Solutions",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
      text: "The landing pages they designed for our campaigns have incredible conversion rates. Their team is professional, responsive, and truly understands what it takes to create digital experiences that convert visitors into customers.",
      rating: 5,
      color: "blue"
    },
    {
      name: "David Park",
      role: "Operations Manager",
      company: "Automation Pro",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
      text: "The automation workflows they implemented using Zapier and Make.com have revolutionized how we operate. Tasks that used to take hours now happen automatically. Their AI integration has been particularly impressive.",
      rating: 5,
      color: "pink"
    },
    {
      name: "Lisa Anderson",
      role: "CTO",
      company: "StartupHub",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
      text: "S & S Global Tech delivered our project ahead of schedule without compromising quality. Their API integrations are robust and their support is outstanding. They're not just developers—they're true technology partners.",
      rating: 5,
      color: "green"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getColorClasses = (color) => {
    const colors = {
      cyan: "from-cyan-400 to-blue-500",
      purple: "from-purple-400 to-pink-500",
      blue: "from-blue-400 to-cyan-500",
      pink: "from-pink-400 to-purple-500",
      green: "from-green-400 to-emerald-500"
    };
    return colors[color];
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative py-32 bg-[#000814] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-400/5 rounded-full blur-[150px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-400/5 rounded-full blur-[150px] animate-float-delayed"></div>
      </div>

      {/* Dotted pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle, rgba(10, 239, 255, 0.3) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl"></div>
              <div className="relative flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-md">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span className="text-sm font-mono text-cyan-300 tracking-wider">TESTIMONIALS</span>
                <Star className="w-4 h-4 text-purple-400 fill-purple-400" />
              </div>
            </div>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
            <span className="text-white">What Our </span>
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it — hear from the businesses we've helped grow with our digital solutions.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            
            {/* Large Quote Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-0">
              <Quote className={`w-32 h-32 bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} bg-clip-text text-transparent opacity-10`} />
            </div>

            {/* Testimonial Card */}
            <div className="relative p-12 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl">
              
              {/* Animated glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(currentTestimonial.color)} opacity-0 group-hover:opacity-5 rounded-3xl blur-2xl transition-opacity duration-700`}></div>
              
              {/* Top accent line */}
              <div className={`absolute top-0 left-1/4 right-1/4 h-1 bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} rounded-t-3xl`}></div>

              <div className="relative z-10">
                
                {/* Star Rating */}
                <div className="flex justify-center gap-2 mb-8">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-6 h-6 bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} bg-clip-text text-transparent fill-current`}
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-200 text-xl sm:text-2xl leading-relaxed text-center mb-12 font-light">
                  "{currentTestimonial.text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center justify-center gap-6">
                  {/* Avatar with glow */}
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} rounded-full blur-xl opacity-50`}></div>
                    <img 
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="relative w-20 h-20 rounded-full border-2 border-white/20 object-cover"
                    />
                    {/* Verified badge */}
                    <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} flex items-center justify-center border-2 border-[#000814]`}>
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  <div className="text-left">
                    <h4 className="text-xl font-bold text-white mb-1">
                      {currentTestimonial.name}
                    </h4>
                    <p className={`text-sm font-semibold bg-gradient-to-r ${getColorClasses(currentTestimonial.color)} bg-clip-text text-transparent`}>
                      {currentTestimonial.role}
                    </p>
                    <p className="text-sm text-gray-400">
                      {currentTestimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-12">
              <button
                onClick={prevTestimonial}
                className="group relative p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300"></div>
                <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors duration-300" />
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? `w-8 bg-gradient-to-r ${getColorClasses(currentTestimonial.color)}` 
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="group relative p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-purple-400/50 transition-all duration-300 hover:scale-110"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300"></div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Small Testimonial Grid Preview */}
        <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer hover:scale-105"
              onClick={() => setCurrentIndex(index)}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(testimonial.color)} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-500`}></div>
              
              <div className="relative">
                {/* Mini stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Truncated text */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  "{testimonial.text}"
                </p>

                {/* Mini client info */}
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border border-white/20 object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${getColorClasses(testimonial.color)} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-30px) translateX(20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-40px) translateX(-20px);
          }
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 12s ease-in-out infinite;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}