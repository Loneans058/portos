# Professional Portfolio Website

A stunning, responsive portfolio website built with Next.js, React, and Tailwind CSS featuring smooth parallax scrolling effects and modern design principles.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-cyan)

## ✨ Features

- **🎨 Modern Design**: Clean, professional design with gradient backgrounds and smooth animations
- **📱 Fully Responsive**: Optimized for all devices from mobile to desktop
- **🌊 Parallax Scrolling**: Engaging parallax effects that respond to scroll position
- **⚡ Performance Optimized**: Built with Next.js for optimal loading speeds
- **🎭 Interactive Animations**: Smooth fade-ins, slide effects, and hover animations
- **🌙 Accessibility First**: WCAG compliant with keyboard navigation support
- **📧 Contact Form**: Working contact form with validation
- **🎯 SEO Optimized**: Meta tags, OpenGraph, and structured data
- **🔧 Easy Customization**: Well-organized components and clean code structure

## 🚀 Quick Start

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd portfolio-website
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**: Navigate to http://localhost:3000

4. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## 📄 Sections

### 🏠 Hero Section
- Animated profile with floating particles
- Typewriter effect for role titles
- Smooth parallax background with gradient overlays
- Social media links
- Call-to-action buttons

### 👨‍💻 About Section
- Personal introduction and story
- Animated skill bars with progress indicators
- Achievement statistics
- Personal interests and hobbies
- Smooth fade-in animations on scroll

### 🎯 Projects Section
- Filterable project gallery
- Featured project highlights
- Live demo and GitHub links
- Technology tags
- Hover effects and project details

### 🏢 Experience Section
- Interactive timeline design
- Tabbed interface (Experience/Education)
- Professional certifications
- Achievement highlights
- Technology stacks for each role

### 📞 Contact Section
- Working contact form with validation
- Contact information cards
- Social media integration
- Form submission with loading states
- Success/error message handling

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.2
- **UI Library**: React 19.1.0
- **Styling**: Tailwind CSS 4.0
- **Font**: Geist Sans & Mono
- **Icons**: Emoji-based (easily replaceable)
- **Animations**: CSS3 + React transitions
- **Form Handling**: Native HTML5 validation

## 📱 Responsive Design

The portfolio is designed mobile-first and includes:

- **Mobile (320px+)**: Single column layout with touch-friendly interactions
- **Tablet (768px+)**: Two-column layouts with adjusted spacing
- **Desktop (1024px+)**: Multi-column layouts with advanced animations
- **Large Screens (1280px+)**: Optimized spacing and typography

## 🎨 Customization Guide

### Personal Information
Update the following files with your information:

1. **Hero Section** (`src/components/Hero.js`):
   ```javascript
   const roles = [
     'Your Role 1',
     'Your Role 2',
     // Add your roles
   ];
   ```

2. **About Section** (`src/components/About.js`):
   - Update skills array with your skills and proficiency levels
   - Modify achievements with your statistics
   - Update personal description

3. **Projects Section** (`src/components/Projects.js`):
   - Replace projects array with your projects
   - Update project images, descriptions, and links

4. **Experience Section** (`src/components/Experience.js`):
   - Update experiences array with your work history
   - Modify education array with your academic background
   - Update certifications

5. **Contact Section** (`src/components/Contact.js`):
   - Update contact information
   - Modify social media links

### Colors and Styling
The design uses CSS custom properties for easy theming:

```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* Update in globals.css for different color schemes */
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
}
```

### Adding New Sections
1. Create a new component in `src/components/`
2. Add the section to `src/app/page.js`
3. Update navigation in `src/components/Navigation.js`

## 🔧 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **Lazy Loading**: Components load as they come into view
- **SEO Optimization**: Complete meta tags and structured data
- **Accessibility**: WCAG 2.1 AA compliant
- **Progressive Enhancement**: Works without JavaScript

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on every push

### Manual Deployment
```bash
npm run build
npm start
```

### Static Export
```bash
npm run build
npm run export
```

## 📊 SEO Features

- **Meta Tags**: Comprehensive meta tag setup
- **OpenGraph**: Social media sharing optimization
- **Twitter Cards**: Twitter-specific meta tags
- **Structured Data**: JSON-LD for search engines
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine crawling instructions

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Reduced Motion**: Respects user motion preferences
- **Alternative Text**: Descriptive alt text for images

## 🐛 Troubleshooting

### Common Issues

1. **Fonts not loading**:
   - Check Google Fonts connection
   - Verify font variable names

2. **Animations not working**:
   - Check if `prefers-reduced-motion` is enabled
   - Verify CSS imports

3. **Parallax effects laggy**:
   - Check device performance
   - Consider reducing animation complexity

4. **Mobile responsiveness issues**:
   - Test on actual devices
   - Use browser dev tools

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspired by modern portfolio trends
- Built with amazing open-source technologies
- Icons and illustrations from various free resources

---

**Ready to showcase your work?** Customize this portfolio and make it your own! 🚀
