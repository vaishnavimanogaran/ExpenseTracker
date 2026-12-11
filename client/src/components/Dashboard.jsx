import { currentMonth, summarize, fmt, catOf } from '../Utils';
import SystemBanner from './SystemBanner';
import SpendingChart from './SpendingChart';
import ExpenseCard from './ExpenseCard';

export default function Dashboard({ profile, expenses, setPage, onAdd }) {
  const { currency, salary, budget, savingsPct, categoryBudgets = {} } = profile;
  const { spent, income, byCat } = summarize(expenses, currentMonth());
  const balance = salary + income - spent;
  const left = budget - spent;
  const pct = Math.min((spent / budget) * 100, 100);
  const savingsTarget = (salary * savingsPct) / 100;
  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 6);

  const catBudgetEntries = Object.entries(categoryBudgets).filter(([, limit]) => limit > 0);

  return (
    <>
      <div className="page-head"><h1>Dashboard</h1><p>Your money this month at a glance.</p></div>
      <SystemBanner spent={spent} budget={budget} currency={currency} />

      <div className="stats">
        <div className="card stat hero">
          <div className="label">Balance left</div>
          <div className="value">{fmt(balance, currency)}</div>
          <div className="sub">Salary {fmt(salary, currency)}{income ? ` + ${fmt(income, currency)} extra` : ''}</div>
        </div>
        <div className="card stat">
          <div className="label">Spent this month</div>
          <div className="value">{fmt(spent, currency)}</div>
          <div className="sub">of {fmt(budget, currency)} budget</div>
        </div>
        <div className="card stat">
          <div className="label">Budget remaining</div>
          <div className={`value ${left < 0 ? 'down' : ''}`}>{fmt(left, currency)}</div>
          <div className="sub">{left < 0 ? 'Over budget' : 'Still available'}</div>
        </div>
        <div className="card stat">
          <div className="label">Savings goal</div>
          <div className="value">{fmt(savingsTarget, currency)}</div>
          <div className={`sub ${balance >= savingsTarget ? 'up' : 'down'}`}>
            {balance >= savingsTarget ? 'On track to hit it' : `${fmt(savingsTarget - balance, currency)} short`}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Overall budget used <span className="muted" style={{ fontWeight: 600 }}>{((spent / budget) * 100).toFixed(0)}%</span></h3>
        <div className="progress"><i style={{ width: `${pct}%` }} /></div>
      </div>

      {catBudgetEntries.length > 0 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Category budgets</h3>
          <div className="cat-budget-bars">
            {catBudgetEntries.map(([cat, limit]) => {
              const catSpent = byCat[cat] || 0;
              const catPct = Math.min((catSpent / limit) * 100, 100);
              const over = catSpent > limit;
              const c = catOf(cat);
              return (
                <div className="cat-budget-row" key={cat}>
                  <div className="cat-budget-label">
                    <span>{c.icon} {cat}</span>
                    <span className={over ? 'down' : 'muted'}>
                      {fmt(catSpent, currency)} / {fmt(limit, currency)}
                      {over && ' ⚠️'}
                    </span>
                  </div>
                  <div className="progress" style={{ marginTop: 6 }}>
                    <i style={{ width: `${catPct}%`, background: over ? 'var(--red)' : c.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid-2">
        <div className="card">
          <h3>Spending by category</h3>
          <SpendingChart byCat={byCat} currency={currency} />
        </div>
        <div className="card">
          <h3>Recent transactions <button className="link-btn" onClick={() => setPage('transactions')}>View all</button></h3>
          {recent.length ? recent.map((t) => <ExpenseCard key={t._id} item={t} currency={currency} />) : (
            <div className="empty"><b>No transactions yet</b><button className="btn btn-primary" onClick={onAdd} style={{ marginTop: 12 }}>Add your first expense</button></div>
          )}
        </div>
      </div>
    </>
  );
}
