
import resumeData from "../data/resumeData";
import Section from "./Section";

function Certifications() {
  return (
    <Section id="certifications" title="Certifications">

      <div className="certification-list">

        {resumeData.certifications.map((cert, index) => (

          <div className="certification-card" key={cert.credential}>

            <span className="cert-number">
              0{index + 1}
            </span>

            <div>
              <h3>{cert.name}</h3>

              <p>{cert.organization}</p>

              <span className="muted">
                {cert.date}
              </span>

              <p className="credential">
                Credential: {cert.credential}
              </p>
            </div>

          </div>

        ))}

      </div>

      <a
        href={resumeData.certificates}
        target="_blank"
        rel="noreferrer"
        className="all-certificates"
      >
        View All Certificates on GitHub ↗
      </a>

    </Section>
  );
}

export default Certifications;
