
function Section({ id, title, children }) {
  return (
    <section className="resume-section" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        <span></span>
      </div>

      {children}
    </section>
  );
}

export default Section;
