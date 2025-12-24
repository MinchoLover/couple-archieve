'use client';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

const AuthWrapper = ({ children }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // If no user, redirect to login
        navigate('/login');
      } else {
        // User is signed in, stop loading
        setLoading(false);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    // While checking auth, you can show a loader
    // This prevents a flash of content
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading Our Universe...</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthWrapper;
