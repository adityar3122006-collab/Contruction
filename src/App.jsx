
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ScrollToTop from './Components/ScrollToTop';

import Header from './Components/Header';
import Footer from './Components/Footer';


import HomePage from './Pages/HomePage';
import AboutPage from './Pages/AboutPage';
import ServicesPage from './Pages/ServicesPage';
import BlogsPage from './Pages/BlogsPage';
import ContactPage from './Pages/ContactPage';

import Home from './Components/Home';
import About from './Components/About';
import Services from './Components/Services';
import Blogs from './Components/Blogs';
import Contact from './Components/Contact';


function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />
 
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
         <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
