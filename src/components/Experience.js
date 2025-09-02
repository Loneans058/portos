'use client';

import { useEffect, useState, useRef } from 'react';

export default function Experience({ scrollY }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('experience');
  const sectionRef = useRef(null);

  const experiences = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'TechCorp Solutions',
      period: '2022 - Present',
      location: 'Remote',
      description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices for code quality and performance.',
      achievements: [
        'Increased application performance by 40% through optimization',
        'Led a team of 5 developers on major product launches',
        'Implemented automated testing reducing bugs by 60%',
        'Architected microservices handling 100k+ daily users'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'TypeScript'],
      icon: '💼'
    },
    {
      title: 'Full-Stack Developer',
      company: 'Digital Innovations Inc',
      period: '2021 - 2022',
      location: 'San Francisco, CA',
      description: 'Developed and maintained multiple client projects ranging from e-commerce platforms to SaaS applications. Collaborated with design teams to create pixel-perfect user interfaces.',
      achievements: [
        'Built 15+ responsive web applications from scratch',
        'Reduced development time by 30% through reusable components',
        'Integrated third-party APIs and payment systems',
        'Maintained 99.9% uptime across all applications'
      ],
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker', 'Stripe'],
      icon: '🚀'
    },
    {
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      period: '2020 - 2021',
      location: 'New York, NY',
      description: 'Focused on creating intuitive user interfaces and improving user experience. Worked closely with UX designers and backend developers in an agile environment.',
      achievements: [
        'Improved user engagement by 50% through UI/UX enhancements',
        'Developed responsive designs for mobile and desktop',
        'Implemented real-time features using WebSocket',
        'Contributed to design system and component library'
      ],
      technologies: ['JavaScript', 'React', 'SASS', 'Figma', 'Git'],
      icon: '🎨'
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      period: '2016 - 2020',
      location: 'Boston, MA',
      description: 'Focused on software engineering, algorithms, and data structures. Graduated Magna Cum Laude with a 3.8 GPA.',
      highlights: [
        'Dean\'s List for 6 consecutive semesters',
        'Led the Computer Science Student Association',
        'Published research on machine learning algorithms',
        'Won 2nd place in National Programming Contest'
      ],
      icon: '🎓'
    },
    {
      degree: 'Certified Full-Stack Developer',
      school: 'Tech Bootcamp Academy',
      period: '2019',
      location: 'Online',
      description: 'Intensive 6-month program covering modern web development technologies and best practices.',
      highlights: [
        'Built 10+ full-stack applications',
        'Learned MERN stack development',
        'Completed capstone project with industry mentor',
        'Achieved 100% job placement rate'
      ],
      icon: '💻'
    }
  ];

  const certifications = [
    { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2023' },
    { name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', year: '2022' },
    { name: 'Microsoft Azure Developer Associate', issuer: 'Microsoft', year: '2022' },
    { name: 'Certified Kubernetes Administrator', issuer: 'CNCF', year: '2021' }
  ];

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
  const currentData = activeTab === 'experience' ? experiences : education;

  return (
    <div ref={sectionRef} className="min-h-screen bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-green-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`
            text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6
            transition-all duration-1000 transform
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            Experience & Education
          </h2>
          <p className={`
            text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8
            transition-all duration-1000 delay-200
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            My professional journey and academic background that shaped my expertise in technology and innovation.
          </p>
          <div className={`
            w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto rounded-full
            transition-all duration-1000 delay-400
            ${isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
          `} />
        </div>

        {/* Tab Navigation */}
        <div className={`
          flex justify-center mb-12
          transition-all duration-1000 delay-600
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1">
            <button
              onClick={() => setActiveTab('experience')}
              className={`
                px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300
                ${activeTab === 'experience'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              Work Experience
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`
                px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300
                ${activeTab === 'education'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              Education
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-500 to-blue-600 rounded-full" />

          <div className="space-y-12">
            {currentData.map((item, index) => (
              <div
                key={index}
                className={`
                  relative flex items-center
                  transition-all duration-1000 transform
                  ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                  ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}
                `}
                style={{ transitionDelay: `${800 + index * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
                    {item.icon}
                  </div>
                </div>

                {/* Content card */}
                <div className={`
                  w-5/12 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group
                  ${index % 2 === 0 ? 'mr-auto' : 'ml-auto'}
                `}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
                        {item.title || item.degree}
                      </h3>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400 mb-1">
                        {item.company || item.school}
                      </p>
                      <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                        <span>{item.period}</span>
                        <span className="mx-2">•</span>
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Achievements/Highlights */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                      {activeTab === 'experience' ? 'Key Achievements' : 'Highlights'}
                    </h4>
                    <ul className="space-y-2">
                      {(item.achievements || item.highlights).map((achievement, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300 text-sm">
                          <span className="text-green-500 mr-2 mt-1">✓</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  {item.technologies && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs rounded-full font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className={`
          mt-20
          transition-all duration-1000 delay-1200
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="text-3xl mb-3">🏆</div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-sm">
                  {cert.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-xs">
                  {cert.issuer} • {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}