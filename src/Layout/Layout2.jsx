
import React from "react";
import NavEcom from "./../pages/Ecom/NavEcom";
import Footer from "./../components/homePage/Footer";


const Layout2 = ({ children }) => {
  return (
    <>
      <NavEcom />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout2;
