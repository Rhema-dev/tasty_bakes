import React from 'react';
import { motion } from 'framer-motion';

export const FloatingElements: React.FC = () => {
  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const sparkleVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating cake icons */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-20 left-10 text-yellow-300 opacity-20"
        style={{ fontSize: '3rem' }}
      >
        🧁
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-40 right-20 text-yellow-300 opacity-20"
        style={{ fontSize: '2.5rem', animationDelay: '2s' }}
      >
        🍰
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute bottom-40 left-20 text-yellow-300 opacity-20"
        style={{ fontSize: '2rem', animationDelay: '4s' }}
      >
        🥐
      </motion.div>
      
      {/* Sparkle effects */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          variants={sparkleVariants}
          animate="animate"
          className="absolute w-2 h-2 bg-yellow-300 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`
          }}
        />
      ))}
    </div>
  );
};