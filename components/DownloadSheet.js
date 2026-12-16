function Btn({ href, label }) {
  return href ? (
    <a className="btn orange-btn" href={href} download>{label}</a>
  ) : (
    <span className="btn soon" aria-disabled="true">Coming soon</span>
  );
}

export default function DownloadSheet({ releases, onClose }) {
  const [latest, ...older] = releases;
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="dl-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="x" onClick={onClose} aria-label="Close downloads">Close</button>
      <div className="sheet-in">
        <h2 id="dl-title">Get DoDot</h2>
        <p className="sheet-sub">Version {latest.version}{latest.date ? ` · ${latest.date}` : ""}. Pick your phone.</p>
        <div className="opts">
          <div className="opt">
            <h3>Android</h3>
            <p>Direct APK download{latest.size ? ` (${latest.size})` : ""}. Open the file to install.</p>
            <Btn href={latest.android} label="Download APK" />
          </div>
          <div className="opt">
            <h3>iOS</h3>
            <p>For iPhone and iPad.</p>
            <Btn href={latest.ios} label="Download for iOS" />
          </div>
        </div>
        <h3 className="prev-h">Previous versions</h3>
        {older.length === 0 ? (
          <p className="none">No older versions yet. They will appear here.</p>
        ) : (
          <ul className="prev">
            {older.map((r) => (
              <li key={r.version}>
                <div>
                  <b>v{r.version}</b>{r.date ? <span> · {r.date}</span> : null}
                  {r.notes ? <p>{r.notes}</p> : null}
                </div>
                <div className="prev-l">
                  {r.android ? <a href={r.android} download>Android</a> : null}
                  {r.ios ? <a href={r.ios} download>iOS</a> : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
