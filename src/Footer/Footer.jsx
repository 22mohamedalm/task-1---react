import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return <>
    <div className={styles.footer}>
      <div className="container text-center py-3">
        <p className="m-0 text-white">Copyright © Your Website 2025</p>
      </div>
    </div>
  </>
}
