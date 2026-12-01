import { fmt } from '../utils';

export default function SystemBanner({ spent, budget, currency }) {
  const pct = budget ? (spent / budget) * 100 : 0;
  let cls = 'ok', icon = '✅', title = 'You are on track', msg = `You have used ${pct.toFixed(0)}% of this month's budget.`;
  if (pct >= 100) {
    cls = 'bad'; icon = '🚨'; title = 'Budget exceeded';
    msg = `You are ${fmt(spent - budget, currency)} over your monthly budget. Hold off on non-essential spending.`;
  } else if (pct >= 80) {
    cls = 'warn'; icon = '⚠️'; title = 'Close to your limit';
    msg = `${pct.toFixed(0)}% of your budget is used. Only ${fmt(budget - spent, currency)} left this month.`;
  }
  return (
    <div className={`banner ${cls}`} role="status">
      <span className="ico">{icon}</span>
      <div><strong>{title}</strong><span>{msg}</span></div>
    </div>
  );
}