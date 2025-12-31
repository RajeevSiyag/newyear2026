import React, { useEffect, useRef } from 'react';

interface FireworksProps {
  active?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Firework {
  x: number;
  y: number;
  vy: number;
  exploded: boolean;
  particles: Particle[];
  color: string;
}

const Fireworks: React.FC<FireworksProps> = ({ active = true }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', resize);
    resize();

    const fireworks: Firework[] = [];
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
      '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#E74C3C',
      '#9B59B6', '#3498DB', '#1ABC9C', '#F39C12', '#E67E22'
    ];

    // Create a new firework
    const createFirework = () => {
      const x = Math.random() * width;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const firework: Firework = {
        x,
        y: height,
        vy: -Math.random() * 3 - 2,
        exploded: false,
        particles: [],
        color
      };
      
      fireworks.push(firework);
    };

    // Explode a firework into particles
    const explode = (firework: Firework) => {
      const particleCount = 30 + Math.random() * 20;
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
        const speed = Math.random() * 5 + 2;
        const life = 30 + Math.random() * 20;
        
        firework.particles.push({
          x: firework.x,
          y: firework.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: life,
          maxLife: life,
          color: firework.color,
          size: Math.random() * 3 + 1
        });
      }
      firework.exploded = true;
    };

    // Update and draw fireworks
    const animate = () => {
      // Clear canvas with transparent background
      ctx.clearRect(0, 0, width, height);

      // Stop creating new fireworks if not active
      if (!active) {
        // Just update existing fireworks until they're gone
        for (let i = fireworks.length - 1; i >= 0; i--) {
          const firework = fireworks[i];
          if (firework.exploded) {
            // Update and draw particles
            for (let j = firework.particles.length - 1; j >= 0; j--) {
              const particle = firework.particles[j];
              
              particle.x += particle.vx;
              particle.y += particle.vy;
              particle.vy += 0.1; // Gravity
              particle.vx *= 0.98; // Friction
              particle.vy *= 0.98;
              particle.life--;

              // Draw particle
              const alpha = particle.life / particle.maxLife;
              ctx.fillStyle = particle.color;
              ctx.globalAlpha = alpha;
              ctx.beginPath();
              ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
              ctx.fill();

              // Remove dead particles
              if (particle.life <= 0) {
                firework.particles.splice(j, 1);
              }
            }
            ctx.globalAlpha = 1;

            // Remove firework if all particles are gone
            if (firework.particles.length === 0) {
              fireworks.splice(i, 1);
            }
          } else {
            // Explode unexploded fireworks immediately
            explode(firework);
          }
        }
        
        // If no more fireworks, clear the canvas completely and stop animation
        if (fireworks.length === 0) {
          ctx.clearRect(0, 0, width, height);
          return; // Stop the animation loop
        }
        
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      // Create new firework occasionally
      if (Math.random() < 0.03) {
        createFirework();
      }

      // Update fireworks
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const firework = fireworks[i];

        if (!firework.exploded) {
          // Move firework up
          firework.y += firework.vy;
          firework.vy += 0.02; // Gravity

          // Draw firework trail
          ctx.fillStyle = firework.color;
          ctx.beginPath();
          ctx.arc(firework.x, firework.y, 3, 0, Math.PI * 2);
          ctx.fill();

          // Explode when it reaches peak or random time
          if (firework.vy > 0 || firework.y < height * 0.3) {
            explode(firework);
          }
        } else {
          // Update and draw particles
          for (let j = firework.particles.length - 1; j >= 0; j--) {
            const particle = firework.particles[j];
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // Gravity
            particle.vx *= 0.98; // Friction
            particle.vy *= 0.98;
            particle.life--;

            // Draw particle
            const alpha = particle.life / particle.maxLife;
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();

            // Remove dead particles
            if (particle.life <= 0) {
              firework.particles.splice(j, 1);
            }
          }
          ctx.globalAlpha = 1;

          // Remove firework if all particles are gone
          if (firework.particles.length === 0) {
            fireworks.splice(i, 1);
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Start with a few fireworks
    for (let i = 0; i < 2; i++) {
      setTimeout(() => createFirework(), i * 500);
    }

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
};

export default Fireworks;

