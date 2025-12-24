import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMoveHandler = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', mouseMoveHandler);

    return () => {
      window.removeEventListener('mousemove', mouseMoveHandler);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 10, // Center the cursor dot
      y: mousePosition.y - 10,
    },
  };

  return (
    <motion.div
      className={styles.cursor}
      variants={variants}
      animate="default"
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 30,
      }}
    />
  );
};

export default CustomCursor;
