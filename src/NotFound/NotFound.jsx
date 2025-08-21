import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
 useEffect(() => {
  document.title = "404 not found page";
  }, []);
  
  return <>
      <div className={`d-flex flex-column justify-content-center align-items-center vh-100 ${styles.notFound}`}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-success mt-3">Go Home</Link>
      </div>
 
  </>
}
