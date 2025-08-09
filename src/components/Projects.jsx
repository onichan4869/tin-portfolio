import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    { name: "Website bán hàng", link: "#", desc: "React + Node.js" },
    { name: "Blog cá nhân", link: "#", desc: "React + Firebase" }
  ];

  return (
    <section id="projects">
      <h2>Dự án</h2>
      <div className="project-list">
        {projects.map((p, index) => (
          <div key={index} className="project-card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <a href={p.link} target="_blank" rel="noreferrer">Xem</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
