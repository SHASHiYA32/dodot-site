/** Scrolling pill strip. Rows: [{items, className}] where className is tk1 (left) or tk2 (right). */
export default function Marquee({ rows }) {
  return (
    <div className="mq" aria-hidden="true">
      {rows.map((r, i) => (
        <div key={i} className={`track-in ${r.className}`}>
          {Array.from({ length: r.repeat || 2 }).flatMap(() => r.items).map((c, j) => <span key={j}>{c}</span>)}
        </div>
      ))}
    </div>
  );
}
