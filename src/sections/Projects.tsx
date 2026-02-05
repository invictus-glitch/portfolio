import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Sparkles, Shield, Database, History } from 'lucide-react';

const projectFeatures = [
  { icon: Shield, text: 'Secure Authentication' },
  { icon: Database, text: 'Full-Stack Flask' },
  { icon: History, text: 'Transaction History' },
];

const screenshots = [
  { src: '/images/Screenshot 2026-02-05 225545.png', alt: 'Lootera Bank Dashboard' },
  { src: '/images/Screenshot 2026-02-05 225614.png', alt: 'Lootera Bank Login' },
  { src: '/images/Screenshot 2026-02-05 225651.png', alt: 'Lootera Bank Transactions' },
];

export function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-rotate screenshots
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % screenshots.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#a855f7]/10 text-[#a855f7] text-sm font-medium mb-4">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Systems <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#ec4899]">Grown</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Real-world applications built with passion, precision, and a drive to solve problems.
          </p>
        </div>

        {/* Project Card */}
        <div
          className={`project-card transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            {/* Left - Content */}
            <div className="flex flex-col justify-center">
              {/* Project Badge */}
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#00ff88]" />
                <span className="text-sm text-[#00ff88]">Featured Project</span>
              </div>

              {/* Project Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Lootera Bank
              </h3>
              <p className="text-[#00d4ff] font-medium mb-4">
                Digital Banking Web Application
              </p>

              {/* Description */}
              <p className="text-white/60 mb-6 leading-relaxed">
                A full-stack banking web application built with Flask featuring secure account creation, 
                authentication, deposits, withdrawals, transfers, and comprehensive transaction history. 
                Designed with a modern fintech aesthetic and robust backend architecture.
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-3 mb-6">
                {projectFeatures.map((feature) => (
                  <div
                    key={feature.text}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
                  >
                    <feature.icon className="w-4 h-4 text-[#00ff88]" />
                    <span className="text-sm text-white/70">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-md bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/invictus-glitch/lootera-bank.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow px-6 py-3 rounded-xl text-white font-medium flex items-center gap-2 group"
                >
                  <Github className="w-5 h-5" />
                  <span>View Repository</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Right - Screenshots */}
            <div className="relative">
              {/* Main Screenshot Display */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#0a0f14] border border-white/10">
                {screenshots.map((screenshot, index) => (
                  <img
                    key={screenshot.src}
                    src={screenshot.src}
                    alt={screenshot.alt}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      index === activeImage
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105'
                    }`}
                  />
                ))}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f14]/50 to-transparent" />

                {/* Screenshot indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === activeImage
                          ? 'w-6 bg-[#00ff88]'
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                      aria-label={`View screenshot ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex gap-3 mt-4">
                {screenshots.map((screenshot, index) => (
                  <button
                    key={screenshot.src}
                    onClick={() => setActiveImage(index)}
                    className={`flex-1 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                      index === activeImage
                        ? 'border-[#00ff88]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Decorative elements */}
              <div 
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-30"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 255, 136, 0.4) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Coming Soon Card */}
        <div
          className={`mt-8 glass-card p-8 text-center transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
            <Sparkles className="w-8 h-8 text-[#00d4ff]" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">More Projects Coming Soon</h3>
          <p className="text-white/60 max-w-md mx-auto">
            Currently working on exciting new projects in Machine Learning and Full-Stack Development. 
            Stay tuned for updates!
          </p>
        </div>
      </div>
    </section>
  );
}
