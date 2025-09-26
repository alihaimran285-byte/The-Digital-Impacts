import React from "react";
import './app.css'
import Navbar from './assets/Component/Navbar/navbar';
import Footer from "./assets/Component/Footer/footer";
import Home from "./assets/Component/Home/home";
import Service  from "./assets/Component/Service/services";
import AboutUs  from "./assets/Component/AboutUs/about";
import Portfolio from "./assets/Component/Portfolio/portfolio";
import Contact from "./assets/Component/Contact/contact";
import { Routes,Route } from "react-router-dom";
function App () {
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/service" element={<Service />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer/>
    </>
  )
}
export default App;