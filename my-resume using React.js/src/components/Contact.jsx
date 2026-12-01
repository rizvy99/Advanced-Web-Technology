
import resumeData from "../data/resumeData";
import Section from "./Section";

function Contact() {
  return (
    <Section id="contact" title="Contact Information">

      <div className="contact-grid">

        <a href={`mailto:${resumeData.email}`} className="contact-card">
          <span>Email</span>
          <strong>{resumeData.email}</strong>
        </a>

        <a href={`tel:${resumeData.phone}`} className="contact-card">
          <span>Phone</span>
          <strong>{resumeData.phone}</strong>
        </a>

        <a href={resumeData.linkedin} target="_blank" rel="noreferrer" className="contact-card">
          <span>LinkedIn</span>
          <strong>Professional Profile ↗</strong>
        </a>

        <a href={resumeData.github} target="_blank" rel="noreferrer" className="contact-card">
          <span>GitHub</span>
          <strong>GitHub Profile ↗</strong>
        </a>

      </div>

    </Section>
  );
}

export default Contact;
