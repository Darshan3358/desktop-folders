import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlowingCard: React.FC<GlowingCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Framer Motion values for 3D cursor tilt (from 0 to 1)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Map 0 -> 1 to -6 -> 6 degrees tilt
  const rotateX = useTransform(y, [0, 1], [6, -6]);
  const rotateY = useTransform(x, [0, 1], [-6, 6]);

  const springConfig = { damping: 25, stiffness: 160, mass: 0.8 };
  const rX = useSpring(rotateX, springConfig);
  const rY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Spotlight position
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);

    // Calculate relative position (0 to 1)
    const relativeX = (e.clientX - rect.left) / width;
    const relativeY = (e.clientY - rect.top) / height;
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    // Reset tilt back to center (0.5)
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rX,
        rotateY: rY,
        transformStyle: 'preserve-3d',
      }}
      className={`glass-panel spotlight-card shine-sweep rounded-[24px] relative overflow-hidden interactive-card glow-shadow-orange-sm transition-all duration-300 ${className}`}
    >
      {/* Background radial glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-primaryorange/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
      
      {/* Internal contents projected forward */}
      <div className="relative z-10 h-full" style={{ transform: 'translateZ(15px)' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default GlowingCard;
