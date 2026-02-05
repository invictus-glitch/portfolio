import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleExploreClick = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConnectClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`text-center lg:text-left transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#00ff88]/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-sm text-[#00ff88]">Available for opportunities</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              <span className="block">Arjun</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#00d4ff] to-[#a855f7]">
                Tiwari
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-xl sm:text-2xl text-white/80 mb-4 font-light">
              "Designing Intelligent Systems Where Nature Meets Code"
            </p>

            {/* Description */}
            <p className="text-base text-white/60 mb-8 max-w-lg mx-auto lg:mx-0">
              BTech Student | Aspiring Full-Stack Developer | Machine Learning Enthusiast
              <br />
              <span className="text-sm">Building the future, one line of code at a time.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button
                onClick={handleExploreClick}
                className="btn-glow px-8 py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-2 group"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
              <button
                onClick={handleConnectClick}
                className="px-8 py-4 rounded-xl bg-white/5 border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-white/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Connect With Me</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com/invictus-glitch"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00ff88] hover:border-[#00ff88]/30 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:arjun.tiwari@example.com"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#a855f7] hover:border-[#a855f7]/30 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Photo */}
          <div
            className={`flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Glowing background rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-72 h-72 rounded-full opacity-30"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 255, 136, 0.3) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                  }}
                />
              </div>
              
              {/* Rotating ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-80 h-80 rounded-full border border-[#00ff88]/20"
                  style={{
                    animation: 'spin 20s linear infinite',
                  }}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#00ff88]" />
                </div>
              </div>
              
              {/* Second rotating ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-96 h-96 rounded-full border border-[#00d4ff]/10"
                  style={{
                    animation: 'spin 30s linear infinite reverse',
                  }}
                />
              </div>
              
              {/* Profile frame */}
              <div className="profile-frame w-64 h-64 sm:w-72 sm:h-72 relative">
                <img
                  src="/images/arjun.jpg"
                  alt="Arjun Tiwari"
                  className="w-full h-full object-cover rounded-full"
                />
                
                {/* Inner glow */}
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: 'inset 0 0 30px rgba(0, 255, 136, 0.2)',
                  }}
                />
              </div>
              
              {/* Floating badges */}
              <div 
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl glass-card float-animation"
                style={{ animationDelay: '0s' }}
              >
                <span className="text-sm text-[#00ff88] font-medium">BTech Student</span>
              </div>
              
              <div 
                className="absolute -top-4 -right-4 px-4 py-2 rounded-xl glass-card float-animation"
                style={{ animationDelay: '1s' }}
              >
                <span className="text-sm text-[#00d4ff] font-medium">ML Enthusiast</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-white/40">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div 
              className="w-1.5 h-3 rounded-full bg-[#00ff88]"
              style={{
                animation: 'bounce 1.5s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
