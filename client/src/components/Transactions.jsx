import { useState } from 'react';
import { CATEGORIES, todayStr, lastMonths, monthLabel } from '../utils';
import ExpenseCard from './ExpenseCard';

/* ---------- Add / edit modal (exported, used from App.jsx) ---------- */
export function ExpenseForm({ initial, currency, onSave, onClose }) {
  const [f, setF] = useState(
    initial || { title: '', amount: '', category: 'Food & Dining', date: todayStr(), type: 'expense' }
  );
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr('Add a title.');
    if (!(Number(f.amount) > 0)) return setErr('Enter an amount greater than 0.');
    onSave({ ...f, title: f.title.trim(), amount: Number(f.amount), id: initial?.id || Date.now() });
  };

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit}>
        <h2>{initial ? 'Edit transaction' : 'Add transaction'}</h2>
        <div className="seg">
          <button type="button" className={f.type === 'expense' ? 'on' : ''} onClick={() => setF({ ...f, type: 'expense', category: 'Food & Dining' })}>Expense</button>
          <button type="button" className={f.type === 'income' ? 'on inc' : ''} onClick={() => setF({ ...f, type: 'income', category: 'Salary & Income' })}>Income</button>
        </div>
        <div className="field"><label>Title</label>
          <input className="input" autoFocus value={f.title} onChange={set('title')} placeholder="e.g. Groceries" /></div>
        <div className="row">
          <div className="field"><label>Amount ({currency})</label>
            <input className="input" type="number" min="0" value={f.amount} onChange={set('amount')} /></div>
          <div className="field"><label>Date</label>
            <input className="input" type="date" max={todayStr()} value={f.date} onChange={set('date')} /></div>
        </div>
        <div className="field"><label>Category</label>
          <select className="select" value={f.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
          </select></div>
        {err && <p className="error-text" role="alert">{err}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">{initial ? 'Save changes' : 'Add transaction'}</button>
        </div>
      </form>
    </div>
  );
}

/* ---------- Transactions page ---------- */
export default function Transactions({ expenses, currency, onAdd, onEdit, onDelete }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [type, setType] = useState('all');
  const [month, setMonth] = useState('all');

  const list = expenses
    .filter((e) => (cat === 'all' || e.category === cat) && (type === 'all' || e.type === type) &&
      (month === 'all' || e.date.startsWith(month)) && e.title.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  return (
    <>
      <div className="page-head"><h1>Transactions</h1><p>{list.length} found</p></div>
      <div className="filters">
        <input className="input" placeholder="Search by title" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="select" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
        <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">Income & expenses</option><option value="expense">Expenses</option><option value="income">Income</option>
        </select>
        <select className="select" value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="all">All time</option>
          {lastMonths(12).reverse().map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
        </select>
      </div>
      <div className="card">
        {list.length ? list.map((t) => <ExpenseCard key={t.id} item={t} currency={currency} onEdit={onEdit} onDelete={onDelete} />) : (
          <div className="empty"><b>Nothing matches</b>Change the filters or add a transaction.
            <div><button className="btn btn-primary" onClick={onAdd} style={{ marginTop: 14 }}>Add transaction</button></div></div>
        )}
      </div>
    </>
  );
}