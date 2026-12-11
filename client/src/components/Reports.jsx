import { useState } from 'react';
import { lastMonths, monthLabel, summarize, fmt, catOf, currentMonth, todayStr } from '../Utils';
import SpendingChart from './SpendingChart';

export default function Reports({ expenses, profile }) {
  const { currency, salary, budget } = profile;
  const months = lastMonths(6);
  const [sel, setSel] = useState(currentMonth());
  const [exportFrom, setExportFrom] = useState('');
  const [exportTo, setExportTo] = useState('');

  const data = months.map((m) => ({ m, ...summarize(expenses, m) }));
  const max = Math.max(budget, ...data.map((d) => d.spent), 1);
  const cur = summarize(expenses, sel);
  const cats = Object.entries(cur.byCat).sort((a, b) => b[1] - a[1]);
  const saved = salary + cur.income - cur.spent;
  const rate = salary + cur.income ? Math.round((saved / (salary + cur.income)) * 100) : 0;

  const exportCsv = () => {
    let filtered = expenses;
    if (exportFrom) filtered = filtered.filter((e) => e.date >= exportFrom);
    if (exportTo) filtered = filtered.filter((e) => e.date <= exportTo);
    if (!exportFrom && !exportTo) filtered = expenses.filter((e) => e.date.startsWith(sel));

    const rows = [
      ['Date', 'Title', 'Type', 'Category', 'Amount'],
      ...filtered
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((e) => [e.date, `"${e.title.replace(/"/g, '""')}"`, e.type, e.category, e.amount]),
    ];
    const url = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
    const label = exportFrom || exportTo ? `${exportFrom || 'start'}_to_${exportTo || 'today'}` : sel;
    const a = Object.assign(document.createElement('a'), { href: url, download: `expenses_${label}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>Reports</h1><p>See how your spending changes month to month.</p></div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Last 6 months</h3>
        <div className="bars">
          {data.map((d) => (
            <button key={d.m} className="bar-col" onClick={() => setSel(d.m)} aria-label={`${monthLabel(d.m)} spent ${fmt(d.spent, currency)}`}>
              <div className="bar-pair">
                <i title="Spent" style={{ height: `${(d.spent / max) * 100}%`, background: d.spent > budget ? 'var(--red)' : '#7b61ff', opacity: sel === d.m ? 1 : 0.55 }} />
                <i title="Budget" style={{ height: `${(budget / max) * 100}%`, background: 'rgba(255,255,255,.18)' }} />
              </div>
              <small style={{ color: sel === d.m ? '#fff' : undefined, fontWeight: sel === d.m ? 700 : 500 }}>{monthLabel(d.m).split(' ')[0]}</small>
            </button>
          ))}
        </div>
        <div className="chip-row">
          <span><i style={{ background: '#7b61ff' }} />Spent</span>
          <span><i style={{ background: 'var(--red)' }} />Over budget</span>
          <span><i style={{ background: 'rgba(255,255,255,.3)' }} />Budget</span>
        </div>
      </div>

      <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="card stat"><div className="label">{monthLabel(sel)} spent</div><div className="value">{fmt(cur.spent, currency)}</div></div>
        <div className="card stat"><div className="label">Saved</div><div className={`value ${saved < 0 ? 'down' : 'up'}`}>{fmt(saved, currency)}</div></div>
        <div className="card stat"><div className="label">Savings rate</div><div className="value">{rate}%</div></div>
      </div>

      <div className="grid-2">
        <div className="card"><h3>Category split</h3><SpendingChart byCat={cur.byCat} currency={currency} /></div>
        <div className="card">
          <h3>Where it went</h3>
          {cats.length ? cats.map(([n, v]) => (
            <div className="cat-row" key={n}>
              <div className="top"><span>{catOf(n).icon} {n}</span><span>{fmt(v, currency)}</span></div>
              <div className="progress" style={{ '--c': catOf(n).color }}><i style={{ width: `${(v / cur.spent) * 100}%` }} /></div>
            </div>
          )) : <div className="empty"><b>No spending in {monthLabel(sel)}</b></div>}
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3>Export CSV</h3>
        <p className="muted" style={{ fontSize: '0.85rem', marginBottom: 14 }}>
          By default exports <b>{monthLabel(sel)}</b>. Set a date range to override.
        </p>
        <div className="filters" style={{ marginBottom: 14 }}>
          <div className="field" style={{ flex: 1, minWidth: 140 }}>
            <label className="muted" style={{ fontSize: '0.8rem' }}>From date</label>
            <input className="input" type="date" value={exportFrom} max={exportTo || todayStr()} onChange={(e) => setExportFrom(e.target.value)} />
          </div>
          <div className="field" style={{ flex: 1, minWidth: 140 }}>
            <label className="muted" style={{ fontSize: '0.8rem' }}>To date</label>
            <input className="input" type="date" value={exportTo} min={exportFrom} max={todayStr()} onChange={(e) => setExportTo(e.target.value)} />
          </div>
          {(exportFrom || exportTo) && (
            <button className="btn btn-ghost" style={{ alignSelf: 'flex-end' }} onClick={() => { setExportFrom(''); setExportTo(''); }}>Clear</button>
          )}
        </div>
        <button className="btn btn-ghost" onClick={exportCsv}>⬇ Download CSV</button>
      </div>
    </>
  );
}
