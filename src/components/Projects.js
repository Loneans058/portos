'use client';

import { useEffect, useState, useRef } from 'react';

export default function Projects({ scrollY }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  const sectionRef = useRef(null);

  const filters = ['all', 'web', 'mobile', 'automation', 'design'];

  const projects = [
    {
      id: 1,
      title: 'Dynamic Screen Automation Tool',
      category: 'automation',
      description: 'A powerful utility that automatically detects screen elements, clicks buttons, and fills forms using Puppeteer and advanced automation techniques.',
      image: '/api/placeholder/400/300',
      tags: ['JavaScript', 'Puppeteer', 'React', 'Node.js'],
      demo: '#',
      github: '#',
      featured: true
    },
    {
      id: 2,
      title: 'E-Commerce Dashboard',
      category: 'web',
      description: 'Modern admin dashboard for e-commerce management with real-time analytics, inventory tracking, and customer insights.',
      image: '/api/placeholder/400/300',
      tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind'],
      demo: '#',
      github: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Mobile Fitness App',
      category: 'mobile',
      description: 'Cross-platform fitness tracking app with workout plans, progress tracking, and social features.',
      image: '/api/placeholder/400/300',
      tags: ['React Native', 'Firebase', 'Redux', 'Native Base'],
      demo: '#',
      github: '#',
      featured: false
    },
    {
      id: 4,
      title: 'AI-Powered Design System',
      category: 'design',
      description: 'Comprehensive design system with AI-generated components and automated accessibility testing.',
      image: '/api/placeholder/400/300',
      tags: ['Figma', 'React', 'Storybook', 'AI/ML'],
      demo: '#',
      github: '#',
      featured: true
    },
    {
      id: 5,
      title: 'Real-time Chat Application',
      category: 'web',
      description: 'Scalable chat application with real-time messaging, file sharing, and video calls.',
      image: '/api/placeholder/400/300',
      tags: ['Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
      demo: '#',
      github: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Task Automation Suite',
      category: 'automation',
      description: 'Complete automation suite for repetitive tasks with visual workflow builder and scheduling.',
      image: '/api/placeholder/400/300',
      tags: ['Python', 'Selenium', 'Docker', 'Cron'],
      demo: '#',
      github: '#',
      featured: false
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const parallaxOffset = scrollY * 0.1;

  return (
    <div ref={sectionRef} className="min-h-screen bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{ transform: `translateY(${-parallaxOffset}px)` }}
      >
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`
            text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6
            transition-all duration-1000 transform
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            Featured Projects
          </h2>
          <p className={`
            text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8
            transition-all duration-1000 delay-200
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            A showcase of my recent work spanning web development, mobile apps, automation tools, and design systems.
          </p>
          <div className={`
            w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-600 mx-auto rounded-full
            transition-all duration-1000 delay-400
            ${isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
          `} />
        </div>

        {/* Filter Buttons */}
        <div className={`
          flex flex-wrap justify-center gap-4 mb-12
          transition-all duration-1000 delay-600
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          {filters.map((filter, index) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`
                px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105
                ${activeFilter === filter
                  ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }
              `}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`
                group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl
                transition-all duration-700 transform hover:-translate-y-2
                ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}
              `}
              style={{ transitionDelay: `${800 + index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600">
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full">
                      Featured
                    </span>
                  </div>
                )}
                
                {/* Placeholder for project image */}
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                  <div className="text-6xl text-white/30">
                    {project.category === 'web' ? '🌐' :
                     project.category === 'mobile' ? '📱' :
                     project.category === 'automation' ? '🤖' :
                     project.category === 'design' ? '🎨' : '💻'}
                  </div>
                </div>
                
                {/* Overlay */}
                <div className={`
                  absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300
                  flex items-center justify-center gap-4
                `}>
                  <a
                    href={project.demo}
                    className={`
                      px-4 py-2 bg-white text-gray-900 rounded-full font-semibold text-sm
                      transform transition-all duration-300 hover:scale-105
                      ${hoveredProject === project.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
                    `}
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className={`
                      px-4 py-2 bg-gray-900 text-white rounded-full font-semibold text-sm
                      transform transition-all duration-300 hover:scale-105
                      ${hoveredProject === project.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
                    `}
                    style={{ transitionDelay: '100ms' }}
                  >
                    GitHub
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full font-medium hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className={`
          text-center mt-16
          transition-all duration-1000 delay-1200
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-full font-semibold text-lg hover:from-purple-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl group">
            View All Projects
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}