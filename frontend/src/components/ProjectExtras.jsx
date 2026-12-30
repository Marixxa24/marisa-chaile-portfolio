import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const DETAILS = [
  ["problem", "Problema que resuelve"],
  ["role", "Qué hice yo"],
  ["challenge", "Mayor desafío"],
];

export const ProjectDetails = ({ project }) => (
  <>
    {DETAILS.some(([key]) => project[key]) && (
      <dl className="project-details">
        {DETAILS.filter(([key]) => project[key]).map(([key, label]) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{project[key]}</dd>
          </div>
        ))}
      </dl>
    )}

    {project.showMedia && (
      <div className="project-media">
        {project.screenshots.map((src, i) => (
          <a key={src} href={src} target="_blank" rel="noreferrer">
            <img src={src} alt={`Captura ${i + 1} de ${project.name}`} loading="lazy" />
          </a>
        ))}
        {project.video && <video src={project.video} controls preload="metadata" />}
        {project.screenshots.length === 0 && !project.video && (
          <p className="project-media-empty">Capturas y video demo: próximamente</p>
        )}
      </div>
    )}
  </>
);

// "Ver demo" solo si hay una app funcionando; "Ver código" solo si el repo es público
export const ProjectLinks = ({ project }) => (
  <>
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noreferrer" className="btn-demo">
        <FaExternalLinkAlt /> Ver demo
      </a>
    )}
    {project.code && (
      <a href={project.code} target="_blank" rel="noreferrer" className="btn-code">
        <FaGithub /> Ver código
      </a>
    )}
    {project.preDelivery && (
      <a href={project.preDelivery} target="_blank" rel="noreferrer" className="btn-code">
        <FaGithub /> Ver pre-entrega
      </a>
    )}
  </>
);
