'use client';

import { useEffect, useState, useRef } from 'react';

export default function About({ scrollY }) {
  const [isVisible, setIsVisible] = useState(false);
  const [skillProgress, setSkillProgress] = useState({});
  const sectionRef = useRef(null);

  const skills = [
    { name: 'JavaScript', level: 95, color: 'from-yellow-400 to-orange-500' },
    { name: 'React/Next.js', level: 90, color: 'from-blue-400 to-cyan-500' },
    { name: 'Node.js', level: 88, color: 'from-green-400 to-emerald-500' },
    { name: 'Python', level: 85, color: 'from-blue-500 to-indigo-600' },
    { name: 'TypeScript', level: 82, color: 'from-blue-600 to-purple-600' },
    { name: 'UI/UX Design', level: 78, color: 'from-pink-400 to-red-500' },
    { name: 'Database Design', level: 80, color: 'from-gray-400 to-gray-600' },
    { name: 'DevOps', level: 75, color: 'from-orange-400 to-red-500' }
  ];

  const achievements = [
    { number: '50+', label: 'Projects Completed', icon: '🚀' },
    { number: '3+', label: 'Years Experience', icon: '⏰' },
    { number: '15+', label: 'Happy Clients', icon: '😊' },
    { number: '100%', label: 'Success Rate', icon: '🎯' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skill bars
          setTimeout(() => {
            skills.forEach((skill, index) => {
              setTimeout(() => {
                setSkillProgress(prev => ({
                  ...prev,
                  [skill.name]: skill.level
                }));
              }, index * 200);
            });
          }, 300);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const parallaxOffset = scrollY * 0.1;

  return (
    <div ref={sectionRef} className="min-h-screen bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`
            text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6
            transition-all duration-1000 transform
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            About Me
          </h2>
          <div className={`
            w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full
            transition-all duration-1000 delay-300
            ${isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
          `} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - About Text */}
          <div className={`
            transition-all duration-1000 delay-500
            ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}
          `}>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Crafting Digital Solutions with Passion
            </h3>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with a keen eye for design and a love for 
              creating seamless digital experiences. My journey in tech started with curiosity 
              and has evolved into a mission to build solutions that make a difference.
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or sharing knowledge with the developer community. I believe 
              in the power of collaboration and continuous learning.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className={`
                    text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700
                    transition-all duration-1000 hover:scale-105 hover:shadow-lg
                    ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                  `}
                  style={{ transitionDelay: `${800 + index * 100}ms` }}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    {achievement.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Skills */}
          <div className={`
            transition-all duration-1000 delay-700
            ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}
          `}>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Skills & Expertise
            </h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {skillProgress[skill.name] || 0}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`
                        h-full bg-gradient-to-r ${skill.color} rounded-full
                        transition-all duration-1000 ease-out relative overflow-hidden
                        group-hover:shadow-lg
                      `}
                      style={{ 
                        width: `${skillProgress[skill.name] || 0}%`,
                        transitionDelay: `${index * 200}ms`
                      }}
                    >
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Personal Interests */}
            <div className="mt-12 p-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Beyond Code
              </h4>
              <div className="flex flex-wrap gap-3">
                {['🎵 Music', '📚 Reading', '🏃‍♂️ Running', '☕ Coffee', '🎮 Gaming', '📸 Photography'].map((interest, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-white dark:bg-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`
          text-center mt-16
          transition-all duration-1000 delay-1000
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          <button 
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-xl group"
          >
            See My Work
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}