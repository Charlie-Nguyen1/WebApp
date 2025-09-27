import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/home';
import About from './src/about';
import Education from './src/education';
import Projects from './src/project';
import Services from './src/services';
import Contact from './src/contact';
import Layout from './components/Layout';

const NavBar = () => {
  return (
    <div>
      <Layout />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>

  )
}
export default NavBar;