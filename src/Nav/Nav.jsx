import React from "react";
import styles from "./Nav.module.css";
import { NavLink } from "react-router-dom";

export default function Nav() {
  return <>
      <nav className={`navbar navbar-expand-lg fixed-top ${styles.navbar}`}>
        <div className="container">
          <NavLink className={`navbar-brand ${styles.navbarBrand} ${styles.brandTitle}`} to="/"> START FRAMEWORK </NavLink>


          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="about"> ABOUT </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="portfolio"> PORTFOLIO </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({ isActive }) => isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink} to="contact"> CONTACT </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  
}
