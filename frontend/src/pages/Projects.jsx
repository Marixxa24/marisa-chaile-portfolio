import React, { useState } from "react";
import { PROJECTS } from "../data/projects";
import { ProjectDetails, ProjectLinks } from "../components/ProjectExtras";
import "../styles/Projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="projects-page">
      <h1 className="page-title">Mis Proyectos</h1>

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Todos
        </button>
        <button
          className={filter === "frontend" ? "active" : ""}
          onClick={() => setFilter("frontend")}
        >
          Frontend
        </button>
        <button
          className={filter === "fullstack" ? "active" : ""}
          onClick={() => setFilter("fullstack")}
        >
          Full Stack
        </button>
        <button
          className={filter === "qa" ? "active" : ""}
          onClick={() => setFilter("qa")}
        >
          QA
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.length === 0 ? (
          <p className="no-projects">No hay proyectos para mostrar.</p>
        ) : (
          filteredProjects.map((project) => (
            <div key={project.name} className="project-card">
              {project.img ? (
                <img
                  src={project.img}
                  alt={project.name}
                  className="project-image"
                  loading="lazy"
                />
              ) : (
                <div className="project-image project-image-placeholder">
                  <span>{project.name}</span>
                </div>
              )}
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <ProjectDetails project={project} />
                <div className="project-links">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Projects;