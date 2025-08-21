import React from 'react';
import { useEffect } from 'react';
import styles from './Contact.module.css';


export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();  
    console.log("Form submitted");
  };

  useEffect(() => {
  document.title = "Contact";
   }, []);
  

  return   <>
      <section className={styles.contact}>
        <div className="container text-center py-5">
          <h2 className={styles.title}>CONTACT SECTION</h2>

          <div className={styles.separator}>
            <div className={styles.line}></div>
            <i className="fas fa-star mx-2"></i>
            <div className={styles.line}></div>
          </div>

          <form className="w-75 mx-auto mt-5" onSubmit={handleSubmit}>
            <div className="form-group mb-4 text-start">
              <input type="text" className={`form-control ${styles.input}`} placeholder="Full Name" />
            </div>
            <div className="form-group mb-4 text-start">
              <input type="email" className={`form-control ${styles.input}`} placeholder="Email Address" />
            </div>
            <div className="form-group mb-4 text-start">
              <input type="text" className={`form-control ${styles.input}`} placeholder="Phone Number" />
            </div>
            <div className="form-group mb-4 text-start">
              <textarea className={`form-control ${styles.input}`} rows="5" placeholder="Message"></textarea>
            </div>
            <button type="submit" className="btn btn-success">Send</button>
          </form>
        </div>
      </section>
    </>
  
}
