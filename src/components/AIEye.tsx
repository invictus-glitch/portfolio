import { useEffect, useRef, useState } from 'react';

export function AIEye() {
  const eyeRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const eyePos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const idleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isIdleRef = useRef(false);

  useEffect(() => {
    // Fade in after initial load
    const timer = setTimeout(() => setIsVisible(true), 1000);
    
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Reset idle state
      isIdleRef.current = false;
      if (idleTimeoutRef.current) {
        clearTimeout(idleTimeoutRef.current);
      }
      
      // Set idle after 2 seconds of no movement
      idleTimeoutRef.current = setTimeout(() => {
        isIdleRef.current = true;
      }, 2000);
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    const updateEye = () => {
      if (!eyeRef.current || !pupilRef.current) {
        rafRef.current = requestAnimationFrame(updateEye);
        return;
      }
      
      const eye = eyeRef.current;
      const pupil = pupilRef.current;
      const rect = eye.getBoundingClientRect();
      
      eyePos.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
      
      let targetX = 0;
      let targetY = 0;
      
      if (!isIdleRef.current) {
        // Calculate angle to mouse
        const dx = mousePos.current.x - eyePos.current.x;
        const dy = mousePos.current.y - eyePos.current.y;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(Math.sqrt(dx * dx + dy * dy) / 10, 12);
        
        targetX = Math.cos(angle) * distance;
        targetY = Math.sin(angle) * distance;
      } else {
        // Idle animation - subtle movement
        const time = Date.now() * 0.001;
        targetX = Math.sin(time) * 3;
        targetY = Math.cos(time * 0.7) * 2;
      }
      
      // Smooth interpolation
      const currentTransform = pupil.style.transform;
      const match = currentTransform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
      const currentX = match ? parseFloat(match[1]) : 0;
      const currentY = match ? parseFloat(match[2]) : 0;
      
      const newX = currentX + (targetX - currentX) * 0.1;
      const newY = currentY + (targetY - currentY) * 0.1;
      
      pupil.style.transform = `translate(${newX}px, ${newY}px)`;
      
      rafRef.current = requestAnimationFrame(updateEye);
    };
    
    rafRef.current = requestAnimationFrame(updateEye);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={eyeRef}
      className={`fixed z-20 transition-all duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        top: '15%',
        right: '10%',
        width: '80px',
        height: '80px',
      }}
    >
      {/* Eye container */}
      <div className="relative w-full h-full">
        {/* Outer glow */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 255, 136, 0.2) 0%, transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
        
        {/* Eye sclera */}
        <div 
          className="absolute inset-2 rounded-full backdrop-blur-sm"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 40, 40, 0.9), rgba(0, 20, 30, 0.95))',
            border: '1px solid rgba(0, 255, 136, 0.3)',
            boxShadow: `
              inset 0 0 20px rgba(0, 255, 136, 0.1),
              0 0 30px rgba(0, 255, 136, 0.2)
            `,
          }}
        >
          {/* Pupil */}
          <div
            ref={pupilRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
              boxShadow: `
                0 0 20px rgba(0, 255, 136, 0.6),
                0 0 40px rgba(0, 255, 136, 0.3),
                inset 0 0 10px rgba(255, 255, 255, 0.3)
              `,
            }}
          >
            {/* Inner highlight */}
            <div 
              className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/80"
              style={{ filter: 'blur(1px)' }}
            />
          </div>
        </div>
        
        {/* Circuit patterns around eye */}
        <svg 
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 80 80"
          style={{ opacity: 0.4 }}
        >
          <circle 
            cx="40" 
            cy="40" 
            r="38" 
            fill="none" 
            stroke="url(#eyeGradient)" 
            strokeWidth="0.5"
            strokeDasharray="5 5"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 40 40"
              to="360 40 40"
              dur="20s"
              repeatCount="indefinite"
            />
          </circle>
          <defs>
            <linearGradient id="eyeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ff88" />
              <stop offset="50%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
