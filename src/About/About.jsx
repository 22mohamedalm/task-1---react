import React from 'react'
import { useEffect } from 'react';
import styles from './About.module.css'

export default function About() {
  useEffect(() => {
  document.title = "About";
   }, []);
  
  return <>
  <section className={styles.about}>
      <div className="container text-center py-5 text-white">
        <h2 className={styles.title}>ABOUT</h2>

        <div className={styles.separator}>
          <div className={styles.line}></div>
          <i className="fas fa-star mx-2"></i>
          <div className={styles.line}></div>
        </div>

        <div className="row justify-content-center mt-4 px-3">
          <div className="col-md-5">
            <p className={styles.paragraph}>
              Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-md-5">
            <p className={styles.paragraph}>
              You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
}
