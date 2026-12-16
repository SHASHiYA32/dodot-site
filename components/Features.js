"use client";
import Section from "./Section";

const Visual = ({ f }) =>
  f.type === "pills" ? <div className="pills"><i>Low</i><i className="on">Normal</i><i>High</i></div>
  : f.type === "dots" ? <div className="dots"><i style={{ background: "#FF5A36" }} /><i style={{ background: "#6C4CF5" }} /><i style={{ background: "#ff8fb3" }} /></div>
  : <div className="big-n">{f.value}</div>;

function Card({ f }) {
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--y", e.clientY - r.top + "px");
  };
  return (
    <div className={`card rv ${f.cls}`} onPointerMove={glow}>
      <Visual f={f} /><h3>{f.t}</h3><p>{f.d}</p>
    </div>
  );
}

export default function Features({ items }) {
  return (
    <Section kicker="Everything in one app" title="Small things, done properly.">
      <div className="bento">{items.map((f, i) => <Card key={i} f={f} />)}</div>
    </Section>
  );
}
