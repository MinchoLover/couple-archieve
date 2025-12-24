'use client';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { auth } from '@/firebase/config'; // Using path alias
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/'); // Redirect to landing page if logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/'); // Redirect on successful login
    } catch (err) {
      console.error(err);
      setError('이메일 또는 비밀번호가 잘못되었습니다.');
    }
  };

  return (
    <main className={styles.main}>
      <form onSubmit={handleLogin} className={styles.form}>
        <h1 className={styles.title}>Our Cosmic Archive</h1>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={styles.input}
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className={styles.input}
          required
        />
        <button type="submit" className={styles.button}>Enter</button>
        {error && <p className={styles.error}>{error}</p>}
      </form>
    </main>
  );
};

export default LoginPage;
