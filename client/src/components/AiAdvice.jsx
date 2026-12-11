import { useState } from 'react';
import { api } from '../api';
import { summarize, currentMonth, fmt } from '../Utils';

export default function AiAdvice({ profile, expenses }) {
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { currency, salary, budget } = profile;
  const { spent, byCat } = summarize(expenses, currentMonth());

  const getAdvice = async () => {
    setLoading(true);
    setError('');
    setAdvice('');
    try {
      const { reply } = await api.getAiAdvice({ spent, budget, salary, byCat, currency });
      setAdvice(reply);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-head">
        <h1>AI Budget Advisor 🤖</h1>
        <p>Get personalised tips based on your spending this month.</p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>This month's snapshot</h3>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 20 }}>
          <div><div className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Spent</div><div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{fmt(spent, currency)}</div></div>
          <div><div className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Budget</div><div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{fmt(budget, currency)}</div></div>
          <div><div className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Salary</div><div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{fmt(salary, currency)}</div></div>
        </div>
        <button className="btn btn-primary" onClick={getAdvice} disabled={loading}>
          {loading ? 'Thinking…' : '✨ Get AI Advice'}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {advice && (
        <div className="card">
          <h3>💡 Your personalised tips</h3>
          <div style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap', color: 'var(--text)' }}>{advice}</div>
        </div>
      )}
    </>
  );
}
