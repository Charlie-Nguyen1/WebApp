import React from 'react';
import './about.css';

function About() {
  return (
    <div className="about">
      <h1>About Me</h1>
      <img src="/public/avatar.jpg" alt="Van Thanh Nguyen" />
      <p>
        Hi, I'm Van Thanh Nguyen, a passionate web developer currently studying Computer Science. I specialize in building responsive and user-friendly applications using modern technologies like React. In my free time, I enjoy exploring new tech trends and contributing to open-source projects.
      </p>
      <a href="/resume" download>Download My Resume</a>
    </div>
  );
}

export default About;