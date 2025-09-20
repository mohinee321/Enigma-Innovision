import React from 'react';
import { motion } from 'framer-motion';

const FloatingPills: React.FC = () => {
  const pills = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 15,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 15,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {pills.map((pill) => (
        <motion.div
          key={pill.id}
          className="absolute"
          initial={{
            x: `${pill.x}vw`,
            y: `${pill.y}vh`,
            opacity: 0,
          }}
          animate={{
            x: [`${pill.x}vw`, `${(pill.x + 20) % 100}vw`, `${pill.x}vw`],
            y: [`${pill.y}vh`, `${(pill.y + 30) % 100}vh`, `${pill.y}vh`],
            opacity: [0, 0.3, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: pill.duration,
            delay: pill.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className="rounded-full bg-gradient-to-br from-cyan-200/30 to-blue-300/30 backdrop-blur-sm"
            style={{
              width: pill.size,
              height: pill.size,
            }}
          />
        </motion.div>
      ))}
      
      {/* Medical cross symbols */}
      {Array.from({ length: 4 }, (_, i) => (
        <motion.div
          key={`cross-${i}`}
          className="absolute text-cyan-200/20 text-4xl font-bold"
          initial={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.4, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: Math.random() * 3,
            repeat: Infinity,
          }}
        >
          ✚
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingPills;