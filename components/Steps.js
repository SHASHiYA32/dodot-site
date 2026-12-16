import Section from "./Section";
export default function Steps({ items }) {
  return (
    <Section id="how" kicker="How it works" title="Four steps. That's the whole app.">
      <div className="steps">
        <div className="steps-line"><i /></div>
        {items.map((s, i) => <div className="step" key={i}><span className="n">0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></div>)}
      </div>
    </Section>
  );
}
