import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.closest('button') ||
          target.closest('a') ||
          target.classList.contains('interactive-hover'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Hide default cursor on desktop
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        className={`fixed pointer-events-none z-[9999] rounded-full transition-transform duration-75 ease-out ${
          isClicking
            ? 'scale-75 bg-red-400'
            : isHovered
            ? 'scale-150 bg-red-500 shadow-[0_0_15px_#ff1e38]'
            : 'scale-100 bg-red-500 shadow-[0_0_8px_#ff1e38]'
        }`}
        style={{
          width: '10px',
          height: '10px',
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isClicking ? 'scale(0.7)' : isHovered ? 'scale(1.6)' : 'scale(1)'}`
        }}
      />

      {/* Outer Glowing Ring Follower */}
      <div
        className={`fixed pointer-events-none z-[9998] rounded-full border border-red-500/50 transition-all duration-300 ease-out ${
          isHovered ? 'w-12 h-12 border-red-400 bg-red-500/10' : 'w-8 h-8 border-red-500/30 bg-transparent'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  );
};
