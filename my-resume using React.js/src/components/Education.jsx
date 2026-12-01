
import resumeData from "../data/resumeData";
import Section from "./Section";

function Education() {
  const education = resumeData.education;

  return (
    <Section id="education" title="Education">

      <div className="education-card">
        <div>
          <h3>{education.degree}</h3>

          <p className="organization">
            {education.university}
          </p>

          <p className="muted">
            {education.duration}
          </p>
        </div>

        <div className="cgpa">
          <span>CGPA</span>
          <strong>{education.cgpa}</strong>
        </div>
      </div>

    </Section>
  );
}

export default Education;
