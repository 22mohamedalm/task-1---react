import React from 'react'
import { Outlet } from 'react-router-dom';
import Nav from './../Nav/Nav';
import FooterTop from './../FooterTop/FooterTop';
import Footer from './../Footer/Footer';

export default function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <FooterTop />
      <Footer />
    </>
  );
}
