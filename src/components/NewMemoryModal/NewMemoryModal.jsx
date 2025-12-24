'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db, storage } from '@/firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import styles from './NewMemoryModal.module.css';

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

const NewMemoryModal = ({ isOpen, onClose }) => {
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]); // Changed to handle multiple images
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      setImages([...e.target.files]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (images.length === 0) {
      setError('이미지를 최소한 하나 이상 선택해주세요.');
      setLoading(false);
      return;
    }

    try {
      const fragments = await Promise.all(
        images.map(async (image) => {
          const storageRef = ref(storage, `memories/${Date.now()}_${image.name}`);
          await uploadBytes(storageRef, image);
          const imageUrl = await getDownloadURL(storageRef);

          // Generate random position and animation parameters for each fragment
          const x = Math.random() * 80 + 10; // 10% to 90% of width
          const y = Math.random() * 80 + 10; // 10% to 90% of height
          const animDuration = Math.random() * 5 + 8; // Random duration between 8-13s
          const animX1 = (Math.random() - 0.5) * 40;
          const animY1 = (Math.random() - 0.5) * 40;
          const animX2 = (Math.random() - 0.5) * 40;
          const animY2 = (Math.random() - 0.5) * 40;

          return {
            url: imageUrl,
            x, y,
            animDuration, animX1, animY1, animX2, animY2,
          };
        })
      );

      // Save memory with an array of fragments
      await addDoc(collection(db, 'memories'), {
        date,
        description,
        fragments, // Save as an array of fragment objects
        createdAt: serverTimestamp(),
      });

      onClose(); // Close modal on success
    } catch (err) {
      console.error('Error adding memory:', err);
      setError('추억 저장에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <h2>New Memory</h2>
            <form onSubmit={handleSubmit}>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
              <textarea
                placeholder="A short story..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                required 
                multiple // Allow multiple files
              />
              {error && <p className={styles.error}>{error}</p>}
              <button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Memory'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewMemoryModal;
