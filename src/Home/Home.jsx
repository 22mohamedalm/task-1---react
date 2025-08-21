import React from 'react'
import { useEffect } from 'react';
import avatarImg from '../assets/avatar.svg'; 
import styles from './Home.module.css';

export default function Home() {

  useEffect(() => {
  document.title = "Home";
    }, []);

  return <>
   <header className={styles.home}>
      <div className="container d-flex flex-column align-items-center justify-content-center text-white text-center">
        <img src={avatarImg} className={styles.avatar} alt="Avatar" />
        <h1 className={styles.title}>START BOOTSTRAP</h1>

        <div className={styles.separator}>
          <div className={styles.line}></div>
          <i className="fas fa-star mx-2"></i>
          <div className={styles.line}></div>
        </div>

        <p className={styles.subheading}>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </header>
  </>
}
