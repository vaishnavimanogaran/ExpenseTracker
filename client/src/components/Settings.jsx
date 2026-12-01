import { useState } from 'react';
import { CURRENCIES } from '../utils';

export default function Settings({ user, profile, onSaveProfile, onClearData, onLogout }) {
  const [p, setP] = useState({ ...profile });
  const [saved, setSaved] = useState(false);
  const set = (k) => (e) => { setP({ ...p, [k]: e.target.value }); setSaved(false); };

  const save = (e) => {
    e.preventDefault();
    onSaveProfile({ ...p, salary: Number(p.salary), budget: Number(p.budget), savingsPct: Number(p.savingsPct) });
    setSaved(true);
  };

  return (
    <>
      <div className="page-head"><h1>Settings</h1><p>Update your income, budget and savings goal.</p></div>
      <div className="settings-grid">
        <form className="card" onSubmit={save}>
          <h3>Money profile</h3>
          <div className="field"><label>Currency</label>
            <select className="select" value={p.currency} onChange={set('currency')}>
              {Object.entries(CURRENCIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select></div>
          <div className="field"><label>Monthly salary</label>
            <input className="input" type="number" min="0" value={p.salary} onChange={set('salary')} /></div>
          <div className="field"><label>Monthly budget</label>
            <input className="input" type="number" min="0" value={p.budget} onChange={set('budget')} /></div>
          <div className="field"><label>Savings goal: {p.savingsPct}% of income</label>
            <input type="range" min="0" max="60" step="5" value={p.savingsPct} onChange={set('savingsPct')} style={{ accentColor: '#e50914' }} /></div>
          <button className="btn btn-primary" disabled={!(Number(p.salary) > 0 && Number(p.budget) > 0)}>Save changes</button>
          {saved && <span className="up" style={{ marginLeft: 12 }} role="status">Saved</span>}
        </form>

        <div className="card">
          <h3>Account</h3>
          <p><b>{user.name}</b></p>
          <p className="muted" style={{ marginBottom: 20 }}>{user.email}</p>
          <button className="btn btn-ghost" onClick={onLogout}>Log out</button>
          <h3 style={{ marginTop: 32 }}>Danger zone</h3>
          <p className="muted" style={{ marginBottom: 14, fontSize: '.9rem' }}>Delete every transaction. This cannot be undone.</p>
          <button className="btn btn-danger" onClick={() => window.confirm('Delete all transactions?') && onClearData()}>Delete all transactions</button>
        </div>
      </div>
    </>
  );
}