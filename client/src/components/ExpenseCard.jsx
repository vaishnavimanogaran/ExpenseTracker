import { catOf, fmt } from '../Utils';

export default function ExpenseCard({ item, currency, onEdit, onDelete }) {
  const c = catOf(item.category);
  const income = item.type === 'income';
  return (
    <div className="tx">
      <div className="tx-ico" style={{ background: c.color + '26' }}>{c.icon}</div>
      <div className="tx-main">
        <b>{item.title}</b>
        <span>{item.category} · {new Date(item.date + 'T00:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
      </div>
      <div className={`tx-amt ${income ? 'up' : ''}`}>{income ? '+' : '-'}{fmt(item.amount, currency)}</div>
      {onEdit && (
        <div className="tx-actions">
          <button className="icon-btn" onClick={() => onEdit(item)} aria-label="Edit">✏️</button>
          <button className="icon-btn" onClick={() => onDelete(item._id)} aria-label="Delete">🗑️</button>
        </div>
      )}
    </div>
  );
}