import React, { useEffect, useRef } from 'react';

export const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle system
    const particleCount = 65;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.5 - 0.2, // float upwards gently
      opacity: Math.random() * 0.7 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      color: Math.random() > 0.4 ? '#ff1e38' : '#ffffff'
    }));

    // Light beam parameters moving left <-> right
    let beamTime = 0;

    const render = () => {
      beamTime += 0.008;

      // Deep dark futuristic canvas background
      ctx.fillStyle = '#030306';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle futuristic cyber grid
      ctx.strokeStyle = 'rgba(255, 30, 56, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Moving Laser Light Beam 1 (Left to Right smooth sweep)
      const beamX1 = (Math.sin(beamTime) * 0.5 + 0.5) * width;
      const gradient1 = ctx.createRadialGradient(
        beamX1,
        height * 0.3,
        10,
        beamX1,
        height * 0.3,
        Math.max(width * 0.4, 300)
      );
      gradient1.addColorStop(0, 'rgba(255, 30, 56, 0.18)');
      gradient1.addColorStop(0.5, 'rgba(180, 10, 30, 0.06)');
      gradient1.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      // Moving Laser Light Beam 2 (Right to Left counter pulse)
      const beamX2 = (Math.cos(beamTime * 0.8) * 0.5 + 0.5) * width;
      const gradient2 = ctx.createRadialGradient(
        beamX2,
        height * 0.7,
        10,
        beamX2,
        height * 0.7,
        Math.max(width * 0.35, 250)
      );
      gradient2.addColorStop(0, 'rgba(255, 45, 85, 0.14)');
      gradient2.addColorStop(0.6, 'rgba(120, 0, 20, 0.04)');
      gradient2.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Diagonal Red Laser Light Line moving across screen
      const laserX = (Math.sin(beamTime * 0.5) * 0.6 + 0.5) * width;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 30, 56, 0.15)';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#ff1e38';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.moveTo(laserX - 200, 0);
      ctx.lineTo(laserX + 200, height);
      ctx.stroke();
      ctx.restore();

      // Render Floating Dust / Ember Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around borders
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        p.opacity += Math.sin(beamTime * 5) * p.pulseSpeed;
        const currentOpacity = Math.max(0.1, Math.min(0.9, p.opacity));

        ctx.save();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentOpacity;
        if (p.color === '#ff1e38') {
          ctx.shadowColor = '#ff1e38';
          ctx.shadowBlur = 8;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
};
