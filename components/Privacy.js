export default function Privacy({ text, highlight = [] }) {
  return (
    <section className="sec priv" id="privacy">
      <span className="kick">Privacy</span>
      <p>{text.split(" ").map((w, i) => <span key={i} className={`w ${highlight.includes(w) ? "k" : ""}`}>{w}</span>)}</p>
    </section>
  );
}
