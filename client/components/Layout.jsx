import React from 'react';
import { Link } from 'react-router-dom';
import Chalielogo from '../public/favicon.ico';
import './Layout.css';

export default function Layout() {
  return (
    <>
      <div className="layout">
        <div className="logo">
          <img src={Chalielogo} alt="Charlie Logo" />
        </div>
        <div className="navigation">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/education">Education</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <br />
        <hr />
      </div>
    </>
  )
}