/** Standard section: kicker + big title + content. */
export default function Section({ id, kicker, title, className = "", children }) {
  return (
    <section id={id} className={`sec ${className}`}>
      {kicker && <span className="kick rv">{kicker}</span>}
      {title && <h2 className="rv">{title}</h2>}
      {children}
    </section>
  );
}
