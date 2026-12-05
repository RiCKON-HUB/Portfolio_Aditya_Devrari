export default function Section({ id, title, subtitle, alt, children }) {
  return (
    <section id={id} className={`section ${alt ? "section-alt" : ""}`}>
      <div className="container">
        <div className="section-head">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
