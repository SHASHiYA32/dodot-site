import { Phone, TodayScreen, TasksScreen, DiaryScreen } from "./Screens";

const COPY = [
  ["See your day at a glance.", "A progress ring, your week and what's up next. Open the app and you know where you stand."],
  ["Add a task in one line.", "Type it, pick Low, Normal or High, tap Add. Filter by Open, Done or All, and watch the ring fill."],
  ["A diary only you can open.", "Lock it with a PIN of 6+ digits or a password of 8+ characters."],
];

/** Pinned scroll story: Today -> Tasks -> Diary. Animated by useSiteAnimations. */
export default function Showcase() {
  return (
    <section className="show" id="features">
      <div className="show-copy">
        {COPY.map(([h, p], i) => <div key={i} className={`copy copy-${i}`}><h2>{h}</h2><p>{p}</p></div>)}
      </div>
      <Phone className="stage">
        <div className="layer s-today"><TodayScreen /></div>
        <div className="layer s-tasks"><TasksScreen /></div>
        <div className="layer s-diary"><DiaryScreen /></div>
      </Phone>
    </section>
  );
}
