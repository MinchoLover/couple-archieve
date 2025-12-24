'use client';
import React, { useRef, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import styles from './MemoryFragment.module.css';

const MemoryFragment = ({ memory, mousePosition }) => {
  const ref = useRef(null);

  // For mouse repulsion
  const repulsionSpringConfig = { damping: 20, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, repulsionSpringConfig); // Mouse repulsion effect
  const y = useSpring(0, repulsionSpringConfig); // Mouse repulsion effect

  useEffect(() => {
    if (!ref.current || !mousePosition) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distance = Math.sqrt(
      (mousePosition.x - centerX) ** 2 +
      (mousePosition.y - centerY) ** 2
    );

    const repulsionStrength = 5000;
    const maxDistance = 250;

    if (distance < maxDistance) {
      const dx = centerX - mousePosition.x;
      const dy = centerY - mousePosition.y;
      const angle = Math.atan2(dy, dx);
      
      const force = (maxDistance - distance) / maxDistance;
      const moveX = Math.cos(angle) * force * repulsionStrength / distance;
      const moveY = Math.sin(angle) * force * repulsionStrength / distance;

      x.set(moveX);
      y.set(moveY);
    } else {
      x.set(0);
      y.set(0);
    }
  }, [mousePosition, x, y]);

  return (
    <motion.div
      className={styles.floatingWrapper}
      style={{
        left: `${memory.x}%`,
        top: `${memory.y}%`,
      }}
      animate={{
        x: [0, memory.animX1, memory.animX2, 0],
        y: [0, memory.animY1, memory.animY2, 0],
      }}
      transition={{
        duration: memory.animDuration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    >
      <motion.div
        ref={ref}
        className={styles.memoryFragment}
        style={{ x, y }}
        whileHover={{ scale: 1.1 }}
      >
        <img src={memory.imageUrl} alt={memory.description} className={styles.image} />
        <div className={styles.overlay}>
          <p className={styles.description}>{memory.description}</p>
          <p className={styles.date}>{memory.date}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MemoryFragment;
