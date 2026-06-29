import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  // Coordinate hooks for dot and ring
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Trailing ring spring configuration
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 220, mass: 0.5 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 220, mass: 0.5 });

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.interactive-card');
      
      setIsHovered(!!isInteractive);
    };

    const handleWindowClick = (e: MouseEvent) => {
      const newRipple: Ripple = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('click', handleWindowClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('click', handleWindowClick);
    };
  }, [mouseX, mouseY]);

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Large mouse spotlight radial glow */}
      <motion.div
        className="custom-cursor hidden md:block"
        style={{
          left: mouseX,
          top: mouseY,
          width: isHovered ? '500px' : '400px',
          height: isHovered ? '500px' : '400px',
        }}
      />

      {/* 2. Trailing ring cursor */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          borderColor: isHovered ? '#ff9500' : '#ff6a00',
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
        className="fixed w-8 h-8 rounded-full border border-primaryorange/60 pointer-events-none z-[99999] mix-blend-screen hidden md:block"
      />

      {/* 3. Small leading dot cursor */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0.5 : 1,
        }}
        className="fixed w-1.5 h-1.5 rounded-full bg-white pointer-events-none z-[99999] hidden md:block"
      />

      {/* 4. Click ripple rings */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ x: ripple.x, y: ripple.y, scale: 0.1, opacity: 0.9, translateX: '-50%', translateY: '-50%' }}
          animate={{ scale: 2, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          onAnimationComplete={() => removeRipple(ripple.id)}
          className="fixed w-10 h-10 rounded-full border border-primaryorange pointer-events-none z-[99999] mix-blend-screen"
        />
      ))}
    </>
  );
};

export default CustomCursor;
