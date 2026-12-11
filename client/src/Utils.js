// Shared helpers + constants (new file: src/utils.js)
export const EXPENSE_CATEGORIES = [
  'Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities',
  'Rent & Housing', 'Entertainment', 'Health', 'Education', 'Travel', 'Other',
];

export const CATEGORIES = [
  { name: 'Food & Dining', icon: '🍔', color: '#e50914' },
  { name: 'Transport', icon: '🚕', color: '#f5a623' },
  { name: 'Shopping', icon: '🛍️', color: '#b81d8f' },
  { name: 'Bills & Utilities', icon: '💡', color: '#2d9cdb' },
  { name: 'Rent & Housing', icon: '🏠', color: '#7b61ff' },
  { name: 'Entertainment', icon: '🎬', color: '#ff6b81' },
  { name: 'Health', icon: '💊', color: '#27ae60' },
  { name: 'Education', icon: '📚', color: '#00b8a9' },
  { name: 'Travel', icon: '✈️', color: '#f2994a' },
  { name: 'Salary & Income', icon: '💰', color: '#46d369' },
  { name: 'Other', icon: '📦', color: '#8c8c9a' },
];

export const catOf = (name) =>
  CATEGORIES.find((c) => c.name === name) || CATEGORIES[CATEGORIES.length - 1];

export const CURRENCIES = { INR: '₹ INR', USD: '$ USD', EUR: '€ EUR', GBP: '£ GBP' };

export const fmt = (n, cur = 'INR') =>
  new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency: cur,
    maximumFractionDigits: 0,
  }).format(n || 0);

export const todayStr = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
export const currentMonth = () => todayStr().slice(0, 7);

export const monthLabel = (key) =>
  new Date(key + '-01T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

export const lastMonths = (n = 6) => {
  const out = [];
  const d = new Date();
  d.setDate(1);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`);
  }
  return out;
};

export const summarize = (expenses, month) => {
  const list = expenses.filter((e) => e.date.startsWith(month));
  let spent = 0, income = 0;
  const byCat = {};
  list.forEach((e) => {
    if (e.type === 'income') income += e.amount;
    else {
      spent += e.amount;
      byCat[e.category] = (byCat[e.category] || 0) + e.amount;
    }
  });
  return { list, spent, income, byCat };
};

export const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
export const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));