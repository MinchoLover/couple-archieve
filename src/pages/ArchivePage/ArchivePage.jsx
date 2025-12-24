'use client';
import React, { useState, useEffect } from 'react';
import styles from './ArchivePage.module.css';
import MemoryFragment from '@/components/MemoryFragment/MemoryFragment'; // Updated component
import NewMemoryModal from '@/components/NewMemoryModal/NewMemoryModal';
import { db } from '@/firebase/config';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const ArchivePage = () => {
  const [mousePosition, setMousePosition] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'memories'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const memoriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMemories(memoriesData);
      setLoading(false);
    });

    return () => unsubscribe(); // Cleanup listener
  }, []);

  // Create a flat array of all fragments from all memories
  const allFragments = memories.flatMap(memoryDoc =>
    // For each fragment object within a memory document
    memoryDoc.fragments.map((fragment, index) => ({
      // Combine parent memory details with fragment-specific data
      parentId: memoryDoc.id, // Reference to the parent memory
      fragmentId: index, // Unique ID for this fragment within its parent
      date: memoryDoc.date,
      description: memoryDoc.description,
      imageUrl: fragment.url, // The specific image URL
      ...fragment // Include x, y, animDuration, etc.
    }))
  );

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <>
      <div 
        className={styles.container}
        onMouseMove={handleMouseMove}
      >
        {loading && <p className={styles.loadingText}>Loading memories...</p>}
        {!loading && allFragments.length === 0 && (
          <p className={styles.loadingText}>
            No memories yet. Click the '+' to add one.
          </p>
        )}
        {allFragments.map((fragment) => (
          <MemoryFragment 
            key={`${fragment.parentId}-${fragment.fragmentId}`} // Unique key
            memory={fragment} // Pass the full fragment object
            mousePosition={mousePosition}
          />
        ))}
      </div>
      <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
        +
      </button>
      <NewMemoryModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ArchivePage;