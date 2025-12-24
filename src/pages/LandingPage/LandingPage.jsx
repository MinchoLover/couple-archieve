'use client'; // This is a directive for frameworks like Next.js, not needed in Vite but good practice
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './LandingPage.module.css';

const LandingPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // A value that goes from 100 to 900 as you scroll
  const fontWeight = useTransform(scrollYProgress, [0, 1], [100, 900]);

  return (
    <div ref={containerRef} className={styles.container}>
      <motion.h1
        className={styles.title}
        style={{
          fontVariationSettings: `'wght' var(--font-weight)`,
          '--font-weight': fontWeight, // Use a CSS variable
        }}
      >
        US
      </motion.h1>
      <Link to="/archive" className={styles.enterLink}>
        Explore Our Story
      </Link>
    </div>
  );
};

export default LandingPage;