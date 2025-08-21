import React from 'react'
import { useEffect } from 'react';
import styles from './Portfolio.module.css';
import img1 from './../assets/cabin.png';
import img2 from './../assets/cake.png';
import img3 from './../assets/circus.png'

export default function Portfolio() {

  useEffect(() => {
  document.title = "Portfolio";
  }, []);
  


  return <>
   <section className={`text-center ${styles.portfolio}`}>
        <div className="container py-5">
          <h2 className={styles.title}>PORTFOLIO</h2>

          <div className={styles.separator}>
            <div className={styles.line}></div>
            <i className="fas fa-star mx-2"></i>
            <div className={styles.line}></div>
          </div>

          <div className="row g-4 mt-3">
            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img1} className="w-100 rounded" alt="Cabin" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img2} className="w-100 rounded" alt="Cake" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img3} className="w-100 rounded" alt="Circus" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img1} className="w-100 rounded" alt="Cabin" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img2} className="w-100 rounded" alt="Cake" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-2">
                <div className={styles.portfolioItem}>
                  <img src={img3} className="w-100 rounded" alt="Circus" />
                  <div className={styles.overlay}>
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  </>
}
