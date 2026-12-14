const Icon = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const ICONS = {
  Today: "M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z",
  Tasks: "M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 12.5l2.5 2.5 4.5-5",
  Diary: "M3 5.5C5 4 8.5 4 12 6c3.5-2 7-2 9-.5V19c-2-1.500-5.500-1.500-9 .5-3.500-2-7-2-9-.5V5.500zM12 6v13",
  You: "M12 12a4 4 0 100-8 4 4 0 000 8zM4.500 20c.8-3.500 4-5 7.500-5s6.700 1.500 7.500 5",
};

export function Nav({ active }) {
  return (
    <div className="pnav">
      {Object.keys(ICONS).map((k) => (
        <span key={k} className={k === active ? "on" : ""}>
          <Icon d={ICONS[k]} />
          {k}
        </span>
      ))}
    </div>
  );
}

export function Ring({ big }) {
  return (
    <div className={`ring ${big ? "big" : ""}`}>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" className="track" />
        <circle cx="50" cy="50" r="44" className="bar" />
      </svg>
      <b><i className="count">60</i>%</b>
    </div>
  );
}

function Stats({ week }) {
  return (
    <div className="dark">
      <Ring />
      <div className="dk-r">
        <strong>3 of 5 done</strong>
        <div className="week">
          {["T", "W", "T", "F", "S", "S", "M"].map((d, i) => (
            <span key={i}>
              <u className={`wk ${i > 3 ? "hi" : ""} ${i === 6 ? "now" : ""}`} style={{ "--h": i > 3 ? [26, 26, 40][i - 4] + "px" : "3px" }} />
              {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TodayScreen() {
  return (
    <div className="screen today">
      <small>Monday, December 14</small>
      <h4>Good afternoon</h4>
      <Stats />
      <div className="tri">
        <div><i className="c1" />2<small>To do</small></div>
        <div><i className="c2">✓✓</i>1<small>Done today</small></div>
        <div><i className="c3">●</i>3<small>Day streak</small></div>
      </div>
      <div className="next">
        <strong>Up next</strong>
        <p>• Gym at 6</p>
        <p>• Finish project report</p>
        <button>Open tasks</button>
      </div>
      <button className="orange">Write in your diary</button>
      <Nav active="Today" />
    </div>
  );
}

export function TasksScreen() {
  return (
    <div className="screen tasks">
      <h4>Tasks</h4>
      <Stats />
      <div className="add">What do you need to do?</div>
      <div className="chips">
        <span>Low</span><span className="on">Normal</span><span>High</span><button>Add</button>
      </div>
      <div className="row t1"><i className="box" /> Finish project report</div>
      <div className="row t2"><i className="box v" /> Gym at 6</div>
      <div className="row t3"><i className="box" /> Call mum</div>
      <Nav active="Tasks" />
    </div>
  );
}

export function DiaryScreen() {
  return (
    <div className="screen diary">
      <Petals />
      <h4>Lock your diary</h4>
      <p>Choose a PIN (6+ digits) or a password (8+ characters). A long password is the strongest.</p>
      <div className="field">PIN or password</div>
      <div className="field">Type it again</div>
      <button className="rose">Create lock</button>
      <Nav active="Diary" />
    </div>
  );
}

export function Petals() {
  const spots = [[-30, 40, 70], [200, 10, 50], [150, 330, 80], [-10, 370, 55], [190, 440, 36]];
  return spots.map(([x, y, s], i) => (
    <svg key={i} className="petal" style={{ left: x, top: y, width: s, height: s }} viewBox="0 0 100 100">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="50" cy="26" rx="19" ry="25" transform={`rotate(${r} 50 50)`} fill={i % 2 ? "#F6A5BE" : "#B79CF2"} />
      ))}
      <circle cx="50" cy="50" r="12" fill="#FFC857" />
    </svg>
  ));
}

export function Phone({ children, className = "" }) {
  return (
    <div className={`phone ${className}`}>
      <div className="notch" />
      <div className="screens">{children}</div>
    </div>
  );
}
