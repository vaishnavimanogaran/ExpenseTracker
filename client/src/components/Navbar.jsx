import { useState } from 'react';

export default function Navbar({ user, onMenu, onAdd, onLogout, setPage }) {
  const [open, setOpen] = useState(false);
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return (
    <header className="navbar">
      <button className="burger" onClick={onMenu} aria-label="Open menu">☰</button>
      <div className="nav-greet">
        {greet}, {user.name.split(' ')[0]}
        <small>{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</small>
      </div>
      <button className="btn btn-primary" onClick={onAdd}>+ Add transaction</button>
      <div className="menu-wrap">
        <button className="avatar" onClick={() => setOpen(!open)} aria-label="Account menu">{user.name[0].toUpperCase()}</button>
        {open && (
          <div className="menu" onMouseLeave={() => setOpen(false)}>
            <div className="who">{user.name}<span>{user.email}</span></div>
            <button onClick={() => { setPage('settings'); setOpen(false); }}>Settings</button>
            <button onClick={onLogout}>Log out</button>
          </div>
        )}
      </div>
    </header>
  );
}
