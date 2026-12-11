import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import './App.css';
import { api } from './api';
import AuthPage from './components/AuthPage';
import Onboarding from './components/Onboarding';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Transactions, { ExpenseForm } from './components/Transactions';
import Reports from './components/Reports';
import Settings from './components/Settings';
import AiAdvice from './components/AiAdvice';
import SocketAlerts from './components/SocketAlerts';

export default function App() {
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem('et_token');
    const u = localStorage.getItem('et_user');
    if (!t || !u) return null;
    try {
      const { exp } = JSON.parse(atob(t.split('.')[1]));
      if (exp * 1000 < Date.now()) {
        localStorage.removeItem('et_token');
        localStorage.removeItem('et_user');
        return null;
      }
    } catch { return null; }
    return JSON.parse(u);
  });
  const [profile, setProfile] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState('dashboard');
  const [sideOpen, setSideOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const socketRef = useRef(null);
  const [socketConnected, setSocketConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Connect socket as soon as user is logged in — stays alive across all pages
  useEffect(() => {
    if (!user) return;
    const token = localStorage.getItem('et_token');
    if (!token) return;

    const socket = io('https://expensetracker-ygp4.onrender.com', { auth: { token } });
    socketRef.current = socket;

    socket.on('connect', () => setSocketConnected(true));
    socket.on('disconnect', () => setSocketConnected(false));
    socket.on('expenseNotification', (data) => {
      setNotifications((prev) =>
        [{ ...data, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 30)
      );
    });

    return () => socket.disconnect();
  }, [user]);

  const emitExpenseActivity = (data) => {
    socketRef.current?.emit('expenseActivity', {
      ...data,
      userName: user?.name,
      currency: profile?.currency,
    });
  };

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([
      api.getProfile().catch(() => null),
      api.getExpenses().catch(() => []),
    ]).then(([p, e]) => {
      setProfile(p);
      setExpenses(e);
    }).finally(() => setLoading(false));
  }, [user]);

  const login = (u) => {
    localStorage.setItem('et_user', JSON.stringify(u));
    setUser(u);
    setPage('dashboard');
  };

  const logout = () => {
    localStorage.removeItem('et_token');
    localStorage.removeItem('et_user');
    setUser(null);
    setProfile(null);
    setExpenses([]);
  };

  const saveProfile = async (p) => {
    const saved = await api.saveProfile(p);
    setProfile(saved);
    showToast('Profile saved ✓');
  };

  const upsert = async (item) => {
    if (item._id) {
      const updated = await api.updateExpense(item._id, item);
      setExpenses((prev) => prev.map((e) => (e._id === updated._id ? updated : e)));
      showToast('Transaction updated ✓');
      emitExpenseActivity({ action: 'updated', title: updated.title, amount: updated.amount, type: updated.type });
    } else {
      const created = await api.addExpense(item);
      setExpenses((prev) => [created, ...prev]);
      showToast('Transaction added ✓');
      emitExpenseActivity({ action: 'added', title: created.title, amount: created.amount, type: created.type });
    }
    setModal(null);
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    const expense = expenses.find((e) => e._id === id);
    await api.deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => e._id !== id));
    showToast('Transaction deleted');
    emitExpenseActivity({ action: 'deleted', title: expense?.title || 'Transaction' });
  };

  const clearData = async () => {
    await api.clearExpenses();
    setExpenses([]);
    showToast('All transactions cleared');
  };

  if (!user) return <AuthPage onAuth={login} />;

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg)' }}>
      <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
        <div className="spinner" />
        <p style={{ marginTop: 16 }}>Loading your data…</p>
      </div>
    </div>
  );

  if (!profile) return <Onboarding user={user} onDone={saveProfile} />;

  return (
    <div className="shell">
      {toast && <div className="toast">{toast}</div>}
      <Sidebar page={page} setPage={setPage} open={sideOpen} onClose={() => setSideOpen(false)} onLogout={logout} />
      <div className="main-col">
        <Navbar user={user} onMenu={() => setSideOpen(true)} onAdd={() => setModal({})} onLogout={logout} setPage={setPage} />
        <main className="content">
          {page === 'dashboard' && <Dashboard profile={profile} expenses={expenses} setPage={setPage} onAdd={() => setModal({})} />}
          {page === 'transactions' && (
            <Transactions expenses={expenses} currency={profile.currency} onAdd={() => setModal({})} onEdit={(item) => setModal({ item })} onDelete={remove} />
          )}
          {page === 'reports' && <Reports expenses={expenses} profile={profile} />}
          {page === 'settings' && (
            <Settings user={user} profile={profile} onSaveProfile={saveProfile} onClearData={clearData} onLogout={logout} />
          )}
          {page === 'ai' && <AiAdvice profile={profile} expenses={expenses} />}
          {page === 'alerts' && <SocketAlerts user={user} profile={profile} socketRef={socketRef} socketConnected={socketConnected} notifications={notifications} />}
        </main>
      </div>
      {modal && <ExpenseForm initial={modal.item} currency={profile.currency} onSave={upsert} onClose={() => setModal(null)} />}
    </div>
  );
}
