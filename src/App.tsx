import { useEffect, useState } from 'react';
import { ForestCanvas } from './components/ForestCanvas';
import { AIEye } from './components/AIEye';
import { AudioSystem } from './components/AudioSystem';
import { Navigation } from './components/Navigation';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Journey } from './sections/Journey';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0a0f14] flex items-center justify-center z-50">
        <div className="text-center">
          {/* Animated logo */}
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #00ff88, #00d4ff, #a855f7, #00ff88)',
                animation: 'spin 2s linear infinite',
              }}
            />
            <div className="absolute inset-1 rounded-full bg-[#0a0f14] flex items-center justify-center">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00d4ff]">
                AT
              </span>
            </div>
          </div>
          
          {/* Loading text */}
          <p className="text-white/60 text-sm animate-pulse">
            Initializing AI Forest Interface...
          </p>
          
          {/* Progress bar */}
          <div className="mt-4 w-48 h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
            <div 
              className="h-full bg-gradient-to-r from-[#00ff88] to-[#00d4ff] rounded-full"
              style={{
                animation: 'loading 1.5s ease-out forwards',
              }}
            />
          </div>
        </div>
        
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes loading {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#0a0f14]">
      {/* Forest Canvas Background */}
      <ForestCanvas />
      
      {/* AI Eye Element */}
      <AIEye />
      
      {/* Audio System */}
      <AudioSystem />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
        <Footer />
      </main>
      
      {/* Global cursor glow effect */}
      <CursorGlow />
    </div>
  );
}

// Cursor glow effect component
function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(0, 255, 136, 0.08) 0%, transparent 70%);
      transition: opacity 0.3s ease;
      opacity: 0;
    `;
    document.body.appendChild(glow);

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;
    let inactivityTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glow.style.opacity = '1';

      // Clear inactivity timeout
      if (inactivityTimeout) {
        clearTimeout(inactivityTimeout);
      }
      
      // Set new inactivity timeout
      inactivityTimeout = setTimeout(() => {
        glow.style.opacity = '0';
      }, 100);
    };

    const animate = () => {
      // Smooth interpolation
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;

      rafId = requestAnimationFrame(animate);
    };

    // Check for touch device
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    
    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(rafId);
      }
      if (inactivityTimeout) {
        clearTimeout(inactivityTimeout);
      }
      glow.remove();
    };
  }, []);

  return null;
}

export default App;
