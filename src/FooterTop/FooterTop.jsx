import React from 'react'
import styles from './FooterTop.module.css'

export default function footerTop() {
  return <>
  <div className={styles.footerTop}>
      <div className="container text-center text-white py-5">
        <div className="row">
          <div className="col-md-4">
            <div className="p-2">
             <h5 className={styles.title}>LOCATION</h5>
            <p className={styles.text}> 2215 John Daniel Drive <br /> Clark, MO 65243 </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-2">
            <h5 className={styles.title}>AROUND THE WEB</h5>
            <div className={styles.icons}>
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-linkedin-in"></i>
              <i className="fab fa-dribbble"></i>
            </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-2">
             <h5 className={styles.title}>ABOUT FREELANCER</h5>
            <p className={styles.text}> Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
}
