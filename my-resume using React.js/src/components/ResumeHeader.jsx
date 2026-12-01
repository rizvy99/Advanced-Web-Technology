
import resumeData from "../data/resumeData";

function ResumeHeader() {
  return (
    <header className="hero" id="home">

      <div className="hero-content">
        <p className="hero-tag">COMPUTER SCIENCE & ENGINEERING</p>

        <h1>{resumeData.name}</h1>

        <h2>Aspiring Software Engineer</h2>

        <p className="hero-description">
          Passionate about Competitive Programming,
          Software Development, Data Structures,
          Algorithms and Problem Solving.
        </p>

        <div className="hero-contact">
          <span>📍 {resumeData.location}</span>
          <span>☎ {resumeData.phone}</span>
          <span>✉ {resumeData.email}</span>
        </div>

        <div className="hero-links">
          <a href={resumeData.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>

          <a href={resumeData.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://codeforces.com/profile/Alfa." target="_blank" rel="noreferrer">
            Codeforces ↗
          </a>
        </div>
      </div>

    </header>
  );
}

export default ResumeHeader;
