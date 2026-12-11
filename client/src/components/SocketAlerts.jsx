import { useEffect, useRef, useState } from 'react';
import { api } from '../api';
import { fmt } from '../Utils';

const ACTION_ICON = { added: '➕', updated: '✏️', deleted: '🗑️' };

export default function SocketAlerts({ user, profile, socketRef, socketConnected, notifications }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const bottomRef = useRef(null);
  const { currency } = profile;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || aiLoading) return;

    const userMsg = { role: 'user', content: input.trim() };
    setMessages((prev) => [...prev, { from: 'user', text: input.trim() }]);
    setInput('');
    setAiLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.from === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));
      const { reply } = await api.aiChat({ messages: [...history, userMsg] });
      setMessages((prev) => [...prev, { from: 'ai', text: reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { from: 'ai', text: `Error: ${err.message}` }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <>
      <div className="page-head">
        <h1>Live Notifications & AI Chat 🔔</h1>
        <p>Real-time expense activity + chat with your AI finance assistant.</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <span style={{
          width: 10, height: 10, borderRadius: '50%',
          background: socketConnected ? 'var(--green)' : 'var(--red)',
          display: 'inline-block',
        }} />
        <span className="muted" style={{ fontSize: '0.88rem' }}>
          {socketConnected ? `Connected as ${user.name}` : 'Disconnected — refresh the page'}
        </span>
      </div>

      <div className="grid-2">
        {/* Expense Notifications panel */}
        <div className="card">
          <h3>Expense Notifications</h3>
          <p className="muted" style={{ fontSize: '0.85rem', marginBottom: 14 }}>
            Auto-updates whenever you add, edit or delete a transaction — across all open tabs.
          </p>
          {notifications.length === 0 ? (
            <div className="empty">
              <b>No notifications yet</b>
              Add or edit a transaction to see live updates here.
            </div>
          ) : (
            notifications.map((n, i) => (
              <div key={i} className="tx" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                  {n.userName} · {n.time}
                </span>
                <span style={{ fontWeight: 600 }}>
                  {ACTION_ICON[n.action]}{' '}
                  {n.action === 'deleted'
                    ? `Deleted "${n.title}"`
                    : `${n.action === 'added' ? 'Added' : 'Updated'} "${n.title}" — ${fmt(n.amount, n.currency)}`}
                </span>
              </div>
            ))
          )}
        </div>

        {/* AI Chat panel */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3>💬 AI Finance Chat</h3>
          <div style={{
            flex: 1, overflowY: 'auto', maxHeight: 300, marginBottom: 14,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {messages.length === 0 && (
              <div className="empty">
                <b>Ask me anything</b>
                e.g. "How can I reduce my food spending?" or "What's a good savings strategy?"
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                background: m.from === 'user' ? 'rgba(229,9,20,0.18)' : 'rgba(255,255,255,0.06)',
                border: '1px solid var(--line)',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
              }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 4 }}>
                  {m.from === 'user' ? 'You' : '🤖 SpendWise AI'}
                </div>
                {m.text}
              </div>
            ))}
            {aiLoading && (
              <div style={{ alignSelf: 'flex-start', color: 'var(--muted)', fontSize: '0.85rem', padding: '8px 14px' }}>
                🤖 Thinking…
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              placeholder="Ask about budgeting, saving, spending…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={aiLoading}
            />
            <button className="btn btn-primary" disabled={aiLoading || !input.trim()}>Send</button>
          </form>
        </div>
      </div>
    </>
  );
}
