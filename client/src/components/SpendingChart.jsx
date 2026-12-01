import { catOf, fmt } from '../utils';

export default function SpendingChart({ byCat, currency }) {
  const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  if (!total) return <div className="empty"><b>No spending yet</b>Add an expense to see your breakdown.</div>;

  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="donut-wrap">
      <div className="donut">
        <svg width="170" height="170" viewBox="0 0 170 170" role="img" aria-label="Spending by category">
          <circle cx="85" cy="85" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="18" />
          {entries.map(([name, v]) => {
            const len = (v / total) * C;
            const el = (
              <circle key={name} cx="85" cy="85" r={R} fill="none" stroke={catOf(name).color} strokeWidth="18"
                strokeDasharray={`${Math.max(len - 2, 0)} ${C}`} strokeDashoffset={-offset} />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="center"><b>{fmt(total, currency)}</b><span>spent</span></div>
      </div>
      <div className="legend">
        {entries.slice(0, 6).map(([name, v]) => (
          <div key={name}><i style={{ background: catOf(name).color }} />{name}<em>{Math.round((v / total) * 100)}%</em></div>
        ))}
      </div>
    </div>
  );
}