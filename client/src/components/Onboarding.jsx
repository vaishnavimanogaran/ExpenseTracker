import { useState } from 'react';
import { CURRENCIES, CATEGORIES, fmt } from '../Utils';

const FOCUS = CATEGORIES.filter((c) => c.name !== 'Salary & Income');

export default function Onboarding({ user, onDone }) {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ currency: 'INR', salary: '', budget: '', savingsPct: 20, focus: [] });
  const salary = Number(d.salary) || 0;
  const budget = Number(d.budget) || 0;

  const toggle = (name) =>
    setD({ ...d, focus: d.focus.includes(name) ? d.focus.filter((f) => f !== name) : [...d.focus, name] });

  const steps = [
    {
      title: `Welcome, ${user.name.split(' ')[0]}! What's your monthly income?`,
      lead: 'We use this to work out how much you can safely spend.',
      valid: salary > 0,
      body: (
        <>
          <div className="field">
            <label>Currency</label>
            <select className="select" value={d.currency} onChange={(e) => setD({ ...d, currency: e.target.value })}>
              {Object.entries(CURRENCIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Monthly salary (after tax)</label>
            <input className="input big-input" type="number" min="0" autoFocus placeholder="50000" value={d.salary} onChange={(e) => setD({ ...d, salary: e.target.value })} />
          </div>
        </>
      ),
    },
    {
      title: 'Set your monthly spending budget',
      lead: 'The most you want to spend each month. You will be warned as you get close.',
      valid: budget > 0 && budget <= salary * 1.5,
      body: (
        <>
          <div className="field">
            <label>Monthly budget</label>
            <input className="input big-input" type="number" min="0" autoFocus value={d.budget} onChange={(e) => setD({ ...d, budget: e.target.value })} />
          </div>
          <div className="presets">
            {[50, 70, 80].map((p) => (
              <button key={p} type="button" className="chip" onClick={() => setD({ ...d, budget: Math.round((salary * p) / 100) })}>
                {p}% of income · {fmt((salary * p) / 100, d.currency)}
              </button>
            ))}
          </div>
        </>
      ),
    },
    {
      title: 'How much do you want to save?',
      lead: 'Pick a share of your income to set aside every month.',
      valid: true,
      body: (
        <>
          <div className="field">
            <label>Savings goal: {d.savingsPct}% of income</label>
            <input type="range" min="0" max="60" step="5" value={d.savingsPct} onChange={(e) => setD({ ...d, savingsPct: Number(e.target.value) })} style={{ accentColor: '#e50914' }} />
          </div>
          <div className="card" style={{ marginBottom: 18 }}>
            <span className="muted">That is</span>
            <h2>{fmt((salary * d.savingsPct) / 100, d.currency)} <small className="muted">per month</small></h2>
            {budget + (salary * d.savingsPct) / 100 > salary && (
              <p className="error-text" style={{ marginTop: 8, marginBottom: 0 }}>Your budget plus savings is more than your income.</p>
            )}
          </div>
        </>
      ),
    },
    {
      title: 'What do you spend on most?',
      lead: 'Pick the categories you want to keep an eye on (optional).',
      valid: true,
      body: (
        <div className="chips">
          {FOCUS.map((c) => (
            <button key={c.name} type="button" className={`chip ${d.focus.includes(c.name) ? 'on' : ''}`} onClick={() => toggle(c.name)}>
              {c.icon} {c.name}
            </button>
          ))}
        </div>
      ),
    },
  ];

  const s = steps[step];
  const last = step === steps.length - 1;
  const next = () => {
    if (step === 0 && !d.budget) setD((p) => ({ ...p, budget: Math.round(salary * 0.7) }));
    if (last) onDone({ currency: d.currency, salary, budget, savingsPct: d.savingsPct, focus: d.focus });
    else setStep(step + 1);
  };

  return (
    <div className="onb">
      <div className="card onb-card">
        <div className="onb-progress">{steps.map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
        <h1>{s.title}</h1>
        <p className="lead">{s.lead}</p>
        {s.body}
        <div className="modal-actions" style={{ justifyContent: 'space-between' }}>
          <button className="btn btn-ghost" onClick={() => setStep(step - 1)} style={{ visibility: step ? 'visible' : 'hidden' }}>Back</button>
          <button className="btn btn-primary" disabled={!s.valid} onClick={next}>{last ? 'Go to my dashboard' : 'Continue'}</button>
        </div>
      </div>
    </div>
  );
}