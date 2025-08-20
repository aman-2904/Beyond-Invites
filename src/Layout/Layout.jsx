// src/components/Layout.jsx
import React from "react";
import Navbar from "./../components/homePage/Navbar";
import Footer from "./../components/homePage/Footer";


const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
