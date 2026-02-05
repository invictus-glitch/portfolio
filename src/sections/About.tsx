import { useEffect, useRef, useState } from 'react';
import { Brain, Code, Lightbulb, Target } from 'lucide-react';

const aboutCards = [
  {
    icon: Lightbulb,
    title: 'Curious Learner',
    description: 'Driven by an insatiable curiosity for technology and its potential to transform lives. Always exploring new concepts and pushing boundaries.',
    color: '#00ff88',
  },
  {
    icon: Code,
    title: 'Full-Stack Passion',
    description: 'Deep passion for building complete web applications from frontend to backend. Love crafting seamless user experiences with modern technologies.',
    color: '#00d4ff',
  },
  {
    icon: Brain,
    title: 'ML Enthusiast',
    description: 'Fascinated by the power of Machine Learning and AI. Constantly learning about neural networks, data science, and intelligent systems.',
    color: '#a855f7',
  },
  {
    icon: Target,
    title: 'Future Goal',
    description: 'Aiming to become highly skilled and independent in advanced technology. Building systems that make a real difference in the world.',
    color: '#ec4899',
  },
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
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
          <span className="inline-block px-4 py-1 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00d4ff]">Intelligence</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            The foundation of my journey in technology — driven by passion, curiosity, and a relentless pursuit of excellence.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutCards.map((card, index) => (
            <div
              key={card.title}
              className={`glass-card glass-card-hover p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 100 + 200}ms`,
                borderColor: `${card.color}20`,
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `linear-gradient(135deg, ${card.color}20, ${card.color}10)`,
                  border: `1px solid ${card.color}30`,
                }}
              >
                <card.icon className="w-6 h-6" style={{ color: card.color }} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-2">{card.title}</h3>

              {/* Description */}
              <p className="text-sm text-white/60 leading-relaxed">{card.description}</p>

              {/* Glow effect on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${card.color}10, transparent 70%)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Quote Section */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <blockquote className="relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl text-[#00ff88]/20 font-serif">
              "
            </div>
            <p className="text-xl sm:text-2xl text-white/80 font-light italic max-w-3xl mx-auto pt-4">
              I believe in the power of technology to solve real-world problems. Every line of code is a step toward building a better future.
            </p>
            <footer className="mt-4 text-[#00ff88]">— Arjun Tiwari</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
