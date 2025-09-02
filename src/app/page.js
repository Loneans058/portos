'use client';

import { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'projects', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Navigation */}
      <Navigation 
        activeSection={activeSection} 
        onNavigate={scrollToSection}
        scrollY={scrollY}
      />

      {/* Hero Section */}
      <section id="home" className="relative">
        <Hero scrollY={scrollY} />
      </section>

      {/* About Section */}
      <section id="about" className="relative">
        <About scrollY={scrollY} />
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative">
        <Projects scrollY={scrollY} />
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative">
        <Experience scrollY={scrollY} />
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative">
        <Contact scrollY={scrollY} />
      </section>

      {/* Background Elements */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.05) 0%, transparent 50%)
          `,
          transform: `translateY(${scrollY * 0.1}px)`
        }}
      />
      
      {/* Floating particles */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-30"
        style={{
          transform: `translateY(${scrollY * -0.2}px)`
        }}
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
