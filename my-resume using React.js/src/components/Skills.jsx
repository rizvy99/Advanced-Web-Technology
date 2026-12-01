
import resumeData from "../data/resumeData";
import Section from "./Section";

function Skills() {
  return (
    <Section id="skills" title="Technical Skills">

      <div className="skills-grid">

        {resumeData.skills.map((skill) => (

          <div className="skill-card" key={skill.category}>

            <h3>{skill.category}</h3>

            <p>{skill.items}</p>

          </div>

        ))}

      </div>

    </Section>
  );
}

export default Skills;
