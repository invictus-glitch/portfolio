import { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
  gradient: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Development',
    icon: '</>',
    gradient: 'from-[#00ff88] to-[#00d4ff]',
    skills: [
      { name: 'HTML', level: 90, color: '#00ff88' },
      { name: 'CSS', level: 85, color: '#00ff88' },
      { name: 'JavaScript', level: 80, color: '#00ff88' },
      { name: 'React', level: 70, color: '#00d4ff' },
      { name: 'Node.js', level: 60, color: '#00d4ff' },
      { name: 'Git & GitHub', level: 75, color: '#00ff88' },
    ],
  },
  {
    title: 'AI & Data',
    icon: '🤖',
    gradient: 'from-[#a855f7] to-[#ec4899]',
    skills: [
      { name: 'Python', level: 85, color: '#a855f7' },
      { name: 'Machine Learning', level: 65, color: '#a855f7' },
      { name: 'Data Handling', level: 60, color: '#ec4899' },
      { name: 'NumPy/Pandas', level: 55, color: '#ec4899' },
    ],
  },
  {
    title: 'Personal Strengths',
    icon: '⚡',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    skills: [
      { name: 'Problem Solving', level: 90, color: '#f59e0b' },
      { name: 'Fast Learner', level: 95, color: '#f59e0b' },
      { name: 'System Thinking', level: 80, color: '#ef4444' },
      { name: 'Discipline', level: 85, color: '#ef4444' },
    ],
  },
];

function SkillNode({ skill, index, isVisible }: { skill: Skill; index: number; isVisible: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative group transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${index * 50 + 200}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Energy node */}
      <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
        {/* Glowing dot */}
        <div
          className="relative w-4 h-4 rounded-full flex-shrink-0"
          style={{
            backgroundColor: skill.color,
            boxShadow: hovered
              ? `0 0 20px ${skill.color}, 0 0 40px ${skill.color}80`
              : `0 0 10px ${skill.color}60`,
            transition: 'box-shadow 0.3s ease',
          }}
        >
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{
              backgroundColor: skill.color,
              opacity: 0.3,
            }}
          />
        </div>

        {/* Skill info */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <span className="text-white font-medium">{skill.name}</span>
            <span className="text-white/50 text-sm">{skill.level}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: isVisible ? `${skill.level}%` : '0%',
                backgroundColor: skill.color,
                boxShadow: `0 0 10px ${skill.color}`,
                transitionDelay: `${index * 50 + 400}ms`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Skills() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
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
          <span className="inline-block px-4 py-1 rounded-full bg-[#00d4ff]/10 text-[#00d4ff] text-sm font-medium mb-4">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#a855f7]">Capabilities</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A growing arsenal of technologies and skills, constantly evolving through practice and dedication.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`glass-card p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${catIndex * 150}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center text-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <SkillNode
                    key={skill.name}
                    skill={skill}
                    index={catIndex * 6 + skillIndex}
                    isVisible={isVisible}
                  />
                ))}
              </div>

              {/* Category glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${category.skills[0].color}05, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Decorative energy lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute top-1/2 left-0 w-full h-32 -translate-y-1/2"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="energyLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00ff88" stopOpacity="0" />
                <stop offset="50%" stopColor="#00ff88" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,50 Q300,20 600,50 T1200,50"
              fill="none"
              stroke="url(#energyLine)"
              strokeWidth="1"
              className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
