
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Rizvy<span>.</span>
      </a>

      <ul className="nav-links">
        <li><a href="#education">Education</a></li>
        <li><a href="#competitions">Competitions</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#certifications">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button
        className="print-button"
        onClick={() => window.print()}
      >
        Download CV
      </button>
    </nav>
  );
}

export default Navbar;
