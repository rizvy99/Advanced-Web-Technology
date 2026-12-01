
import resumeData from "../data/resumeData";
import Section from "./Section";

function Projects() {
  return (
    <Section id="projects" title="Projects">

      <div className="projects-grid">

        {resumeData.projects.map((project, index) => (

          <article className="project-card" key={project.name}>

            <span className="project-number">
              PROJECT 0{index + 1}
            </span>

            <h3>{project.name}</h3>

            <p className="technologies">
              {project.technologies}
            </p>

            <ul>
              {project.description.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Project ↗
            </a>

          </article>

        ))}

      </div>

    </Section>
  );
}

export default Projects;
