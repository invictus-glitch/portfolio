import { useEffect, useRef, useState } from 'react';
import { Code, Globe, Brain, Rocket } from 'lucide-react';

interface JourneyStep {
  icon: typeof Code;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'future';
  color: string;
}

const journeySteps: JourneyStep[] = [
  {
    icon: Code,
    title: 'Programming Foundations',
    description: 'Mastered the basics of programming with Python, C, and Java. Built a strong foundation in data structures and algorithms.',
    status: 'completed',
    color: '#00ff88',
  },
  {
    icon: Globe,
    title: 'Web Development Growth',
    description: 'Dived into full-stack development with HTML, CSS, JavaScript, and Flask. Created responsive, interactive web applications.',
    status: 'completed',
    color: '#00d4ff',
  },
  {
    icon: Brain,
    title: 'Machine Learning Exploration',
    description: 'Currently exploring the world of AI and ML. Learning about neural networks, data science, and intelligent systems.',
    status: 'current',
    color: '#a855f7',
  },
  {
    icon: Rocket,
    title: 'Building Real AI Systems',
    description: 'The ultimate goal — building production-ready AI systems that solve real-world problems and make a positive impact.',
    status: 'future',
    color: '#ec4899',
  },
];

export function Journey() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(2);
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

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#ec4899]/10 text-[#ec4899] text-sm font-medium mb-4">
            My Path
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Evolution <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ec4899] to-[#f59e0b]">Path</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            The journey of growth — from writing the first line of code to building intelligent systems.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Glowing path line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 hidden sm:block">
            <div 
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, #00ff88 0%, #00d4ff 33%, #a855f7 66%, #ec4899 100%)',
                boxShadow: '0 0 10px rgba(0, 255, 136, 0.5), 0 0 20px rgba(0, 212, 255, 0.3)',
              }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {journeySteps.map((step, index) => (
              <div
                key={step.title}
                className={`relative flex gap-6 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 150 + 200}ms` }}
                onMouseEnter={() => setActiveStep(index)}
              >
                {/* Icon Node */}
                <div className="relative flex-shrink-0 hidden sm:block">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                      step.status === 'completed'
                        ? 'bg-[#00ff88]/20 border-2 border-[#00ff88]'
                        : step.status === 'current'
                        ? 'bg-[#a855f7]/20 border-2 border-[#a855f7] animate-pulse'
                        : 'bg-white/5 border-2 border-white/20'
                    }`}
                    style={{
                      boxShadow:
                        step.status === 'completed'
                          ? '0 0 20px rgba(0, 255, 136, 0.3)'
                          : step.status === 'current'
                          ? '0 0 30px rgba(168, 85, 247, 0.4)'
                          : 'none',
                    }}
                  >
                    <step.icon
                      className="w-6 h-6"
                      style={{
                        color:
                          step.status === 'completed'
                            ? '#00ff88'
                            : step.status === 'current'
                            ? '#a855f7'
                            : '#ffffff60',
                      }}
                    />
                  </div>

                  {/* Status indicator */}
                  {step.status === 'current' && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#a855f7] border-2 border-[#0a0f14]">
                      <div className="w-full h-full rounded-full bg-[#a855f7] animate-ping" />
                    </div>
                  )}
                </div>

                {/* Content Card */}
                <div
                  className={`flex-1 glass-card p-6 transition-all duration-500 ${
                    activeStep === index ? 'border-white/20' : ''
                  }`}
                  style={{
                    borderColor: activeStep === index ? `${step.color}40` : undefined,
                  }}
                >
                  {/* Mobile Icon */}
                  <div className="sm:hidden flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center`}
                      style={{
                        background: `${step.color}20`,
                        border: `2px solid ${step.color}`,
                      }}
                    >
                      <step.icon className="w-5 h-5" style={{ color: step.color }} />
                    </div>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${step.color}20`,
                        color: step.color,
                      }}
                    >
                      {step.status === 'completed'
                        ? 'Completed'
                        : step.status === 'current'
                        ? 'In Progress'
                        : 'Upcoming'}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <span
                      className="hidden sm:inline-block text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${step.color}20`,
                        color: step.color,
                      }}
                    >
                      {step.status === 'completed'
                        ? 'Completed'
                        : step.status === 'current'
                        ? 'In Progress'
                        : 'Upcoming'}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>

                  {/* Glow effect */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 0% 50%, ${step.color}10, transparent 70%)`,
                      opacity: activeStep === index ? 1 : 0,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* End decoration */}
          <div
            className={`absolute left-8 -bottom-4 w-4 h-4 rounded-full bg-[#ec4899] transition-all duration-700 delay-700 hidden sm:block ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
            style={{
              boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)',
              transform: 'translateX(-6px)',
            }}
          />
        </div>

        {/* Motivational Quote */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white/40 text-sm">
            "The journey of a thousand miles begins with a single line of code."
          </p>
        </div>
      </div>
    </section>
  );
}
