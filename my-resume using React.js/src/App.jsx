
import Navbar from "./components/Navbar";
import ResumeHeader from "./components/ResumeHeader";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

import "./styles/App.css";

function App() {
  return (
    <div className="app">

      <Navbar />

      <main className="container">

        <ResumeHeader />

        <Education />

        <Achievements />

        <Projects />

        <Skills />

        <Certifications />

        <Contact />

      </main>

      <footer className="footer">
        <p>© 2026 Alrazi Hosen Rizvy. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
