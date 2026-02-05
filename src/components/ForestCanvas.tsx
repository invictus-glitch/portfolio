import { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  glowIntensity: number;
  targetGlow: number;
}

interface Fish {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  state: 'swimming' | 'jumping' | 'falling' | 'dead';
  jumpHeight: number;
  alpha: number;
}

interface Leaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  alpha: number;
  color: string;
}

interface Tree {
  x: number;
  height: number;
  width: number;
  branches: { x: number; y: number; angle: number; length: number }[];
  glowPhase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function ForestCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const fishRef = useRef<Fish[]>([]);
  const leavesRef = useRef<Leaf[]>([]);
  const treesRef = useRef<Tree[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const lastFishJumpRef = useRef(0);

  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.3,
        glowIntensity: 0,
        targetGlow: 0,
      });
    }
    particlesRef.current = particles;
  }, []);

  const initFish = useCallback((width: number, height: number) => {
    const fish: Fish[] = [];
    const riverY = height * 0.75;
    const riverHeight = height * 0.25;
    
    for (let i = 0; i < 8; i++) {
      fish.push({
        x: Math.random() * width,
        y: riverY + Math.random() * riverHeight * 0.6 + riverHeight * 0.2,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 0,
        size: Math.random() * 8 + 6,
        angle: 0,
        state: 'swimming',
        jumpHeight: 0,
        alpha: 0.7,
      });
    }
    fishRef.current = fish;
  }, []);

  const initLeaves = useCallback((width: number) => {
    const leaves: Leaf[] = [];
    const colors = ['#00ff88', '#00d4ff', '#a855f7', '#10b981'];
    
    for (let i = 0; i < 15; i++) {
      leaves.push({
        x: Math.random() * width,
        y: -20,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.5 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        size: Math.random() * 6 + 4,
        alpha: Math.random() * 0.4 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    leavesRef.current = leaves;
  }, []);

  const initTrees = useCallback((width: number, height: number) => {
    const trees: Tree[] = [];
    const treeCount = Math.floor(width / 200);
    
    for (let i = 0; i < treeCount; i++) {
      const x = (i / treeCount) * width + Math.random() * 100;
      const treeHeight = height * 0.4 + Math.random() * height * 0.2;
      const branches: { x: number; y: number; angle: number; length: number }[] = [];
      
      // Generate branches
      for (let b = 0; b < 5; b++) {
        branches.push({
          x: x + (Math.random() - 0.5) * 40,
          y: height - treeHeight * (0.3 + Math.random() * 0.5),
          angle: (Math.random() - 0.5) * Math.PI * 0.5,
          length: 30 + Math.random() * 40,
        });
      }
      
      trees.push({
        x,
        height: treeHeight,
        width: 30 + Math.random() * 20,
        branches,
        glowPhase: Math.random() * Math.PI * 2,
      });
    }
    treesRef.current = trees;
  }, []);

  const drawTree = useCallback((ctx: CanvasRenderingContext2D, tree: Tree, time: number) => {
    const { x, height, width, branches, glowPhase } = tree;
    const canvasHeight = ctx.canvas.height;
    const baseY = canvasHeight * 0.75;
    
    // Tree trunk gradient
    const trunkGradient = ctx.createLinearGradient(x - width / 2, 0, x + width / 2, 0);
    trunkGradient.addColorStop(0, 'rgba(10, 30, 30, 0.9)');
    trunkGradient.addColorStop(0.5, 'rgba(20, 50, 50, 0.8)');
    trunkGradient.addColorStop(1, 'rgba(10, 30, 30, 0.9)');
    
    // Draw trunk
    ctx.fillStyle = trunkGradient;
    ctx.beginPath();
    ctx.moveTo(x - width / 2, baseY);
    ctx.lineTo(x - width / 4, baseY - height);
    ctx.lineTo(x + width / 4, baseY - height);
    ctx.lineTo(x + width / 2, baseY);
    ctx.closePath();
    ctx.fill();
    
    // Circuit-like vein patterns on trunk
    const glowIntensity = (Math.sin(time * 0.001 + glowPhase) + 1) / 2;
    ctx.strokeStyle = `rgba(0, 255, 136, ${0.2 + glowIntensity * 0.3})`;
    ctx.lineWidth = 1;
    
    for (let i = 0; i < 5; i++) {
      const y = baseY - height * (0.2 + i * 0.15);
      ctx.beginPath();
      ctx.moveTo(x - width / 3, y);
      ctx.lineTo(x + width / 3, y);
      ctx.stroke();
      
      // Vertical connections
      if (i < 4) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, baseY - height * (0.2 + (i + 1) * 0.15));
        ctx.stroke();
      }
    }
    
    // Draw branches with neon glow
    branches.forEach((branch, idx) => {
      const branchGlow = (Math.sin(time * 0.0015 + glowPhase + idx) + 1) / 2;
      
      ctx.strokeStyle = `rgba(0, 212, 255, ${0.3 + branchGlow * 0.4})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, branch.y);
      ctx.lineTo(
        branch.x + Math.cos(branch.angle) * branch.length,
        branch.y + Math.sin(branch.angle) * branch.length
      );
      ctx.stroke();
      
      // Branch tip glow
      const tipX = branch.x + Math.cos(branch.angle) * branch.length;
      const tipY = branch.y + Math.sin(branch.angle) * branch.length;
      
      const glow = ctx.createRadialGradient(tipX, tipY, 0, tipX, tipY, 15);
      glow.addColorStop(0, `rgba(0, 255, 136, ${0.4 + branchGlow * 0.3})`);
      glow.addColorStop(1, 'transparent');
      
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 15, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Tree crown glow
    const crownGlow = ctx.createRadialGradient(x, baseY - height, 0, x, baseY - height, height * 0.4);
    crownGlow.addColorStop(0, `rgba(0, 255, 136, ${0.1 + glowIntensity * 0.1})`);
    crownGlow.addColorStop(1, 'transparent');
    
    ctx.fillStyle = crownGlow;
    ctx.beginPath();
    ctx.arc(x, baseY - height, height * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const drawRiver = useCallback((ctx: CanvasRenderingContext2D, time: number) => {
    const canvasHeight = ctx.canvas.height;
    const canvasWidth = ctx.canvas.width;
    const riverY = canvasHeight * 0.75;
    const riverHeight = canvasHeight * 0.25;
    
    // River gradient
    const riverGradient = ctx.createLinearGradient(0, riverY, 0, canvasHeight);
    riverGradient.addColorStop(0, 'rgba(0, 40, 60, 0.8)');
    riverGradient.addColorStop(0.5, 'rgba(0, 60, 80, 0.9)');
    riverGradient.addColorStop(1, 'rgba(0, 30, 50, 0.95)');
    
    ctx.fillStyle = riverGradient;
    ctx.fillRect(0, riverY, canvasWidth, riverHeight);
    
    // Flowing water lines
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.15)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < 10; i++) {
      const y = riverY + (i / 10) * riverHeight;
      const offset = (time * 0.02 + i * 50) % canvasWidth;
      
      ctx.beginPath();
      ctx.moveTo(0, y);
      
      for (let x = 0; x < canvasWidth; x += 20) {
        const waveY = y + Math.sin((x + offset) * 0.01) * 3;
        ctx.lineTo(x, waveY);
      }
      
      ctx.stroke();
    }
    
    // Neon reflections
    for (let i = 0; i < 5; i++) {
      const x = ((time * 0.01 + i * 200) % (canvasWidth + 400)) - 200;
      const reflectionGradient = ctx.createLinearGradient(x - 50, riverY, x + 50, riverY);
      reflectionGradient.addColorStop(0, 'transparent');
      reflectionGradient.addColorStop(0.5, 'rgba(0, 255, 136, 0.1)');
      reflectionGradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = reflectionGradient;
      ctx.fillRect(x - 50, riverY, 100, riverHeight);
    }
  }, []);

  const drawFish = useCallback((ctx: CanvasRenderingContext2D, fish: Fish) => {
    if (fish.state === 'dead') return;
    
    ctx.save();
    ctx.translate(fish.x, fish.y);
    ctx.rotate(fish.angle);
    ctx.globalAlpha = fish.alpha;
    
    // Fish body
    const fishGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, fish.size);
    fishGradient.addColorStop(0, 'rgba(0, 212, 255, 0.8)');
    fishGradient.addColorStop(0.7, 'rgba(0, 150, 200, 0.5)');
    fishGradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = fishGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, fish.size * 1.5, fish.size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Fish tail
    ctx.fillStyle = 'rgba(0, 180, 220, 0.6)';
    ctx.beginPath();
    ctx.moveTo(-fish.size, 0);
    ctx.lineTo(-fish.size * 2, -fish.size * 0.5);
    ctx.lineTo(-fish.size * 2, fish.size * 0.5);
    ctx.closePath();
    ctx.fill();
    
    // Fish eye
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(fish.size * 0.8, -fish.size * 0.15, fish.size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }, []);

  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    const glow = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size * 3
    );
    glow.addColorStop(0, `rgba(0, 255, 136, ${particle.alpha + particle.glowIntensity})`);
    glow.addColorStop(0.5, `rgba(0, 212, 255, ${(particle.alpha + particle.glowIntensity) * 0.5})`);
    glow.addColorStop(1, 'transparent');
    
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Core
    ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const drawLeaf = useCallback((ctx: CanvasRenderingContext2D, leaf: Leaf) => {
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.rotation);
    ctx.globalAlpha = leaf.alpha;
    
    ctx.fillStyle = leaf.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, leaf.size, leaf.size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }, []);

  const drawRipple = useCallback((ctx: CanvasRenderingContext2D, ripple: Ripple) => {
    ctx.strokeStyle = `rgba(0, 212, 255, ${ripple.alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.stroke();
  }, []);

  const drawFog = useCallback((ctx: CanvasRenderingContext2D) => {
    const canvasHeight = ctx.canvas.height;
    const canvasWidth = ctx.canvas.width;
    
    // Multiple fog layers
    for (let i = 0; i < 3; i++) {
      const fogGradient = ctx.createLinearGradient(0, canvasHeight * 0.5 + i * 100, 0, canvasHeight);
      fogGradient.addColorStop(0, 'transparent');
      fogGradient.addColorStop(0.5, `rgba(10, 20, 30, ${0.1 + i * 0.05})`);
      fogGradient.addColorStop(1, `rgba(10, 20, 30, ${0.2 + i * 0.1})`);
      
      ctx.fillStyle = fogGradient;
      ctx.fillRect(0, canvasHeight * 0.5 + i * 100, canvasWidth, canvasHeight * 0.5);
    }
  }, []);

  const updateFish = useCallback((fish: Fish, canvasWidth: number, canvasHeight: number, deltaTime: number) => {
    const riverY = canvasHeight * 0.75;
    const riverHeight = canvasHeight * 0.25;
    
    switch (fish.state) {
      case 'swimming':
        fish.x += fish.vx * deltaTime * 0.06;
        fish.y += Math.sin(Date.now() * 0.001 + fish.x * 0.01) * 0.3;
        fish.angle = Math.atan2(fish.vy, fish.vx);
        
        // Wrap around
        if (fish.x > canvasWidth + 50) fish.x = -50;
        if (fish.x < -50) fish.x = canvasWidth + 50;
        
        // Keep in river
        if (fish.y < riverY + 20) fish.y = riverY + 20;
        if (fish.y > canvasHeight - 20) fish.y = canvasHeight - 20;
        break;
        
      case 'jumping':
        fish.jumpHeight += 3;
        fish.y -= 3;
        fish.vy = -3;
        fish.angle = -Math.PI / 4;
        
        if (fish.jumpHeight > 80 + Math.random() * 40) {
          fish.state = 'falling';
        }
        break;
        
      case 'falling':
        fish.y += 4;
        fish.vy = 4;
        fish.angle = Math.PI / 4;
        
        if (fish.y >= riverY + riverHeight * 0.3 + Math.random() * 50) {
          fish.state = 'swimming';
          fish.jumpHeight = 0;
          fish.vy = 0;
          
          // Create ripple
          ripplesRef.current.push({
            x: fish.x,
            y: fish.y,
            radius: 5,
            alpha: 0.8,
          });
        }
        break;
    }
  }, []);

  const updateParticle = useCallback((particle: Particle, canvasWidth: number, canvasHeight: number, mouseX: number, mouseY: number) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    
    // Wrap around
    if (particle.x < 0) particle.x = canvasWidth;
    if (particle.x > canvasWidth) particle.x = 0;
    if (particle.y < 0) particle.y = canvasHeight;
    if (particle.y > canvasHeight) particle.y = 0;
    
    // Glow when near mouse
    const dx = mouseX - particle.x;
    const dy = mouseY - particle.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 100) {
      particle.targetGlow = (1 - dist / 100) * 0.5;
    } else {
      particle.targetGlow = 0;
    }
    
    particle.glowIntensity += (particle.targetGlow - particle.glowIntensity) * 0.1;
  }, []);

  const updateLeaf = useCallback((leaf: Leaf, canvasWidth: number, canvasHeight: number) => {
    leaf.x += leaf.vx + Math.sin(Date.now() * 0.001 + leaf.y * 0.01) * 0.3;
    leaf.y += leaf.vy;
    leaf.rotation += leaf.rotationSpeed;
    
    // Reset when off screen
    if (leaf.y > canvasHeight + 20) {
      leaf.y = -20;
      leaf.x = Math.random() * canvasWidth;
    }
    if (leaf.x > canvasWidth + 20) leaf.x = -20;
    if (leaf.x < -20) leaf.x = canvasWidth + 20;
  }, []);

  const updateRipple = useCallback((ripple: Ripple) => {
    ripple.radius += 2;
    ripple.alpha -= 0.02;
  }, []);

  // Handle canvas click for fish jumping
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const canvasHeight = canvas.height;
    const riverY = canvasHeight * 0.75;
    
    // Check if click is in river area
    if (y >= riverY) {
      // Find nearest fish and make it jump
      let nearestFishIndex = -1;
      let nearestDist = Infinity;
      
      fishRef.current.forEach((fish, index) => {
        if (fish.state === 'swimming') {
          const dx = fish.x - x;
          const dy = fish.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < nearestDist && dist < 200) {
            nearestDist = dist;
            nearestFishIndex = index;
          }
        }
      });
      
      if (nearestFishIndex >= 0) {
        fishRef.current[nearestFishIndex].state = 'jumping';
        fishRef.current[nearestFishIndex].jumpHeight = 0;
      }
      
      // Create ripple at click
      ripplesRef.current.push({
        x,
        y,
        radius: 5,
        alpha: 0.8,
      });
    }
  }, []);

  // Handle mouse move for particle glow and fish interaction
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    
    // Check if cursor touches a fish
    fishRef.current.forEach(fish => {
      if (fish.state === 'swimming') {
        const dx = fish.x - mouseRef.current.x;
        const dy = fish.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < fish.size * 2) {
          fish.state = 'falling';
          fish.alpha = Math.max(0, fish.alpha - 0.1);
          
          // Create ripple
          ripplesRef.current.push({
            x: fish.x,
            y: fish.y,
            radius: 5,
            alpha: 0.6,
          });
        }
      }
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
      initFish(canvas.width, canvas.height);
      initLeaves(canvas.width);
      initTrees(canvas.width, canvas.height);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    let lastTime = 0;
    
    const animate = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;
      
      // Clear canvas
      ctx.fillStyle = '#0a0f14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw background gradient
      const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGradient.addColorStop(0, '#050810');
      bgGradient.addColorStop(0.5, '#0a1518');
      bgGradient.addColorStop(1, '#0d1a1a');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw stars
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      for (let i = 0; i < 50; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = (i * 73.3) % (canvas.height * 0.5);
        const size = (i % 3) + 1;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Draw trees (behind river)
      treesRef.current.forEach(tree => drawTree(ctx, tree, time));
      
      // Draw river
      drawRiver(ctx, time);
      
      // Update and draw fish
      fishRef.current.forEach(fish => {
        updateFish(fish, canvas.width, canvas.height, deltaTime);
        drawFish(ctx, fish);
      });
      
      // Random fish jump
      if (time - lastFishJumpRef.current > 3000 + Math.random() * 4000) {
        const swimmingFish = fishRef.current.filter(f => f.state === 'swimming');
        if (swimmingFish.length > 0) {
          const randomFish = swimmingFish[Math.floor(Math.random() * swimmingFish.length)];
          randomFish.state = 'jumping';
          randomFish.jumpHeight = 0;
        }
        lastFishJumpRef.current = time;
      }
      
      // Update and draw ripples
      ripplesRef.current = ripplesRef.current.filter(ripple => {
        updateRipple(ripple);
        drawRipple(ctx, ripple);
        return ripple.alpha > 0;
      });
      
      // Update and draw particles
      particlesRef.current.forEach(particle => {
        updateParticle(particle, canvas.width, canvas.height, mouseRef.current.x, mouseRef.current.y);
        drawParticle(ctx, particle);
      });
      
      // Update and draw leaves
      leavesRef.current.forEach(leaf => {
        updateLeaf(leaf, canvas.width, canvas.height);
        drawLeaf(ctx, leaf);
      });
      
      // Draw fog
      drawFog(ctx);
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [initParticles, initFish, initLeaves, initTrees, drawTree, drawRiver, drawFish, drawParticle, drawLeaf, drawRipple, drawFog, updateFish, updateParticle, updateLeaf, updateRipple]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
      onClick={handleCanvasClick}
      onMouseMove={handleMouseMove}
    />
  );
}
