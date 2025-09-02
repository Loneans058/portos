'use client';

import { useEffect, useState } from 'react';

export default function Hero({ scrollY }) {
  const [mounted, setMounted] = useState(false);
  const [currentRole, setCurrentRole] = useState(0);
  
  const roles = [
    'Full-Stack Developer',
    'UI/UX Designer',
    'Automation Engineer',
    'Problem Solver'
  ];

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const parallaxOffset = scrollY * 0.5;
  const fadeOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ 
          transform: `translateY(${parallaxOffset}px)`,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      />
      
      {/* Animated background shapes */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px)`,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
        style={{ 
          opacity: fadeOpacity,
          transform: `translateY(${scrollY * 0.1}px)`
        }}
      >
        {/* Profile image with floating effect */}
        <div className="mb-8 relative">
          <div 
            className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-purple-600 p-1 shadow-2xl"
            style={{ 
              transform: `translateY(${Math.sin(scrollY * 0.01) * 10}px)`,
              animation: mounted ? 'float 6s ease-in-out infinite' : 'none'
            }}
          >
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-4xl sm:text-5xl text-white font-bold">
              JD
            </div>
          </div>
          
          {/* Floating particles around profile */}
          {mounted && [...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/60 rounded-full"
              style={{
                left: `${50 + 25 * Math.cos(i * Math.PI / 4)}%`,
                top: `${50 + 25 * Math.sin(i * Math.PI / 4)}%`,
                transform: `translate(-50%, -50%) rotate(${scrollY * 0.5 + i * 45}deg) translateX(60px)`,
                animation: `orbit 8s linear infinite ${i * 1}s`
              }}
            />
          ))}
        </div>

        {/* Name and title */}
        <div className="mb-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            <span className="inline-block animate-fade-in-up">John</span>{' '}
            <span className="inline-block animate-fade-in-up delay-200">Doe</span>
          </h1>
          
          <div className="text-xl sm:text-2xl lg:text-3xl text-white/90 font-light min-h-[2em] flex items-center justify-center">
            <span className="typing-animation">
              {mounted && roles[currentRole]}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-8 leading-relaxed animate-fade-in-up delay-400">
          Passionate about creating exceptional digital experiences through innovative code, 
          elegant design, and seamless automation solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-600">
          <button 
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute inset-0 group-hover:text-white z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View My Work
            </span>
          </button>
          
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-gray-900 hover:scale-105"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="mt-12 flex justify-center space-x-6 animate-fade-in-up delay-800">
          {[
            { icon: '💼', label: 'LinkedIn', href: '#' },
            { icon: '🐙', label: 'GitHub', href: '#' },
            { icon: '📧', label: 'Email', href: '#' },
            { icon: '📱', label: 'Twitter', href: '#' }
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl transition-all duration-300 hover:bg-white/20 hover:scale-110"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          style={{ opacity: fadeOpacity }}
        >
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes orbit {
          from { transform: translate(-50%, -50%) rotate(0deg) translateX(60px); }
          to { transform: translate(-50%, -50%) rotate(360deg) translateX(60px); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .delay-200 {
          animation-delay: 0.2s;
        }
        
        .delay-400 {
          animation-delay: 0.4s;
        }
        
        .delay-600 {
          animation-delay: 0.6s;
        }
        
        .delay-800 {
          animation-delay: 0.8s;
        }
        
        .typing-animation {
          display: inline-block;
          border-right: 2px solid white;
          animation: blink 1s infinite;
        }
        
        @keyframes blink {
          0%, 50% { border-color: white; }
          51%, 100% { border-color: transparent; }
        }
      `}</style>
    </div>
  );
}