const BASE = 'https://expensetracker-ygp4.onrender.com/api';

const token = () => localStorage.getItem('et_token');

const req = async (method, path, body) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token() && { Authorization: `Bearer ${token()}` }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });
  const data = await res.json();
  if (res.status === 401 && !['/auth/signin', '/auth/signup'].includes(path)) {
    localStorage.removeItem('et_token');
    localStorage.removeItem('et_user');
    window.location.reload();
    return;
  }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const api = {
  signup: (body) => req('POST', '/auth/signup', body),
  signin: (body) => req('POST', '/auth/signin', body),
  signout: () => req('POST', '/auth/signout'),
  getProfile: () => req('GET', '/profile'),
  saveProfile: (body) => req('POST', '/profile', body),
  getExpenses: () => req('GET', '/expenses'),
  addExpense: (body) => req('POST', '/expenses', body),
  updateExpense: (id, body) => req('PUT', `/expenses/${id}`, body),
  deleteExpense: (id) => req('DELETE', `/expenses/${id}`),
  clearExpenses: () => req('DELETE', '/expenses'),
  getAiAdvice: (body) => req('POST', '/ai/advice', body),
  aiChat: (body) => req('POST', '/ai/chat', body),
};
