// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import Layout2 from "./Layout/Layout2";
import Home from "./pages/Home";
import About from "./components/homePage/about";
import Contact from "./pages/ContactUs/contact";



import ProductList from "./pages/Ecom/ProductList";
import ProductDetail from "./pages/Ecom/ProductDetail";
import Testimonials from "./components/homePage/Testimonials";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/About" element={<Layout><About /></Layout>} />
        <Route path="/ecom" element={<Layout2><ProductList/></Layout2>} />
         <Route path="/product/:id" element={<Layout2><ProductDetail /></Layout2>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/testimonials" element={<Layout><Testimonials /></Layout>} />
       
      </Routes>
    </Router>
  );
}

export default App;
