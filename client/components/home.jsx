import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

function Home() {
  return (
    <div className="home">
      <h1>Welcome to My Personal Portfolio!</h1>
      <p>I'm excited to showcase my skills and projects. Explore to learn more about me! </p>
      <p>Mission Statement: To develop innovative web solutions that enhance user experiences and solve real-world problems.</p>

      <Link to="/about"><button>Learn More About Me</button></Link><br/>
      <Link to="/projects"><button>View My Projects</button></Link>
      <Link to="/services"><button>Explore My Services</button></Link>
      <Link to="/contact"><button>Contact Me</button></Link>
      <Link to="/education"><button>My Education</button></Link>
      <br/><br/>
    </div>
  );
}
export default Home;