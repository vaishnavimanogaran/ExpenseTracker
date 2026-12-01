import { useState } from 'react';
import './App.css';
import { load, save } from './utils';
import AuthPage from './components/AuthPage';
import Onboarding from './components/Onboarding';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Transactions, { ExpenseForm } from './components/Transactions';
import Reports from './components/Reports';
import Settings from './components/Settings';

const pKey = (u) => `et_profile_${u.email}`;
const eKey = (u) => `et_expenses_${u.email}`;

export default function App() {
  const [user, setUser] = useState(() => load('et_session', null));
  const [profile, setProfile] = useState(() => { const u = load('et_session', null); return u ? load(pKey(u), null) : null; });
  const [expenses, setExpenses] = useState(() => { const u = load('et_session', null); return u ? load(eKey(u), []) : []; });
  const [page, setPage] = useState('dashboard');
  const [sideOpen, setSideOpen] = useState(false);
  const [modal, setModal] = useState(null); // null | { item?: expense }

  const login = (u) => {
    save('et_session', u);
    setUser(u);
    setProfile(load(pKey(u), null));
    setExpenses(load(eKey(u), []));
    setPage('dashboard');
  };
  const logout = () => { localStorage.removeItem('et_session'); setUser(null); setProfile(null); setExpenses([]); };

  const saveProfile = (p) => { save(pKey(user), p); setProfile(p); };
  const saveExpenses = (list) => { save(eKey(user), list); setExpenses(list); };
  const upsert = (item) => {
    saveExpenses(expenses.some((e) => e.id === item.id) ? expenses.map((e) => (e.id === item.id ? item : e)) : [item, ...expenses]);
    setModal(null);
  };
  const remove = (id) => window.confirm('Delete this transaction?') && saveExpenses(expenses.filter((e) => e.id !== id));

  if (!user) return <AuthPage onAuth={login} />;
  if (!profile) return <Onboarding user={user} onDone={saveProfile} />;

  return (
    <div className="shell">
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
            <Settings user={user} profile={profile} onSaveProfile={saveProfile} onClearData={() => saveExpenses([])} onLogout={logout} />
          )}
        </main>
      </div>
      {modal && <ExpenseForm initial={modal.item} currency={profile.currency} onSave={upsert} onClose={() => setModal(null)} />}
    </div>
  );
}