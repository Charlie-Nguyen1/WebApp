import React from 'react';
import './project.css';

function Projects() {
  return(
    <div className="projects">
      <h1>My Projects</h1>
      <div className="project">
        <img src="./public/project1.png" alt="Project 1" />
        <h2>Project 1: Java Programming</h2>
        <p>A simple Java program that plays a small dice roll game.</p>
        <p>Outcome: The program successfully simulates a dice roll and displays the result to the user. </p>
      </div>

      <div className="project">
        <img src="./public/project2.png" alt="Project 2" />
        <h2>Project 2: C# Programming</h2>
        <p>A simple C# program that calculates Mathematics</p>
        <p>Outcome: The program successfully calculates the result and displays it to the user.</p>
      </div>

      <div className="project">
        <img src="./public/project3.png" alt="Project 3" />
        <h2>Project 3: OracleSQL</h2>
        <p>A simple OracleSQL project that creates and manages a database for a small library system.</p>
        <p>Outcome: The project successfully implements a database schema and allows for basic CRUD operations.</p>
      </div>
     </div>
  );
}
export default Projects;