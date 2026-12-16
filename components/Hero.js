import Button from "./Button";
import { Phone, TodayScreen } from "./Screens";

export default function Hero({ repo, onDownload }) {
  return (
    <section className="hero">
      <div className="glow g1" /><div className="glow g2" />
      <div className="mark" aria-hidden="true">{"DoDot.".split("").map((c, i) => <span key={i}>{c}</span>)}</div>
      <div className="hero-l">
        <span className="eyebrow">Tasks · Streaks · Private diary</span>
        <h1>
          <span className="h-line"><span>Get today done.</span></span>
          <span className="h-line"><span>Keep the rest</span></span>
          <span className="h-line"><span className="pink">private.</span></span>
        </h1>
        <p className="hero-sub">DoDot puts your tasks, daily streak and a PIN-locked diary in one calm app.</p>
        <div className="hero-cta">
          <Button onClick={onDownload}>Download DoDot</Button>
          <Button variant="ghost" href={repo}>View on GitHub</Button>
        </div>
      </div>
      <div className="stagewrap">
        <span className="chip-f cf1"><b>3</b> day streak</span>
        <span className="chip-f cf2">60% done today</span>
        <span className="chip-f cf3">Diary locked</span>
        <Phone className="tilt"><TodayScreen /></Phone>
      </div>
    </section>
  );
}
