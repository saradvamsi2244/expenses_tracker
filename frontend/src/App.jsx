import { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  BarChart3,
  Settings,
  Plus,
  LogOut,
  Trash2,
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import {
  fetchTransactions,
  addTransaction,
  deleteTransaction,
} from './services/expenseService';
import { SantaHat, RedBow, HollyCorner, TopGarland } from './components/ChristmasDecor';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, deco: '🎄' },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'budgets', label: 'Budgets', icon: Target, deco: '🔔' },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const CATEGORIES = [
  'Food & groceries',
  'Transportation',
  'Shopping',
  'Bills & utilities',
  'Health',
  'Entertainment',
  'Education',
  'Others',
];

function MainApp() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    type: 'expense',
    amount: '',
    category: 'Food & groceries',
    payment_method: 'UPI',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    fetchTransactions()
      .then(setTransactions)
      .catch((err) => setError(err.message));
  }, [user]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return { income, expense, net: income - expense };
  }, [transactions]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const created = await addTransaction(user.id, {
        ...form,
        amount: Number(form.amount),
      });
      setTransactions((prev) => [created, ...prev]);
      setForm({ ...form, amount: '', description: '' });
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  if (!user) return <Login />;

  return (
    <div className="app-shell">
      {/* Subtle White Snowfall */}
      <div className="snow-container" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${(i * 5.8) % 100}%`,
              fontSize: `${12 + (i % 4) * 5}px`,
              opacity: 0.45 + (i % 3) * 0.2,
              animationDuration: `${7 + (i % 5) * 2.5}s`,
              animationDelay: `${(i * 0.5) % 6}s`,
            }}
          >
            {i % 2 === 0 ? '❄' : '❅'}
          </span>
        ))}
      </div>

      {/* Desktop Gingerbread Accents */}
      <span className="ginger-left" aria-hidden="true">🍪</span>
      <span className="ginger-right" aria-hidden="true">🍪</span>

      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="brand-wrap">
          Expense Tracker
          <SantaHat style={{ top: -14, right: -8, transform: 'rotate(14deg)' }} />
        </div>

        {NAV_ITEMS.map(({ id, label, icon: Icon, deco }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`nav-btn ${active ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {deco && <span className="nav-deco" aria-hidden="true">{deco}</span>}
            </button>
          );
        })}

        <button
          onClick={signOut}
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 10,
            border: 'none',
            background: 'transparent',
            color: '#dc2626',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top SVG Garland & String Lights */}
        <div style={{ margin: '0 -32px 6px' }}>
          <TopGarland />
        </div>

        {/* Title & Add Button */}
        <div className="page-header">
          <h1 className="page-title">
            {activeTab}
            <SantaHat style={{ top: -14, right: -22, transform: 'rotate(14deg)' }} />
          </h1>
          <button onClick={() => setShowModal(true)} className="add-btn snow-cap">
            <Plus size={16} /> Add 🎁
            <RedBow style={{ top: -10, right: -8, transform: 'rotate(12deg) scale(0.85)' }} />
          </button>
        </div>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}

        {/* Summary Cards with Snow Caps & Holly Corners */}
        <div className="cards-grid">
          <div className="xmas-card snow-cap snow-cap-right">
            <div>
              <div className="card-label">Income</div>
              <div className="card-value" style={{ color: '#059669' }}>
                ₹{totals.income.toFixed(2)}
              </div>
            </div>
            <span className="card-icon" aria-hidden="true">🎁</span>
            <HollyCorner style={{ bottom: -6, right: -6 }} />
          </div>

          <div className="xmas-card snow-cap snow-cap-right">
            <div>
              <div className="card-label">Expense</div>
              <div className="card-value" style={{ color: '#e11d48' }}>
                ₹{totals.expense.toFixed(2)}
              </div>
            </div>
            <span className="card-icon" aria-hidden="true">🧦</span>
            <HollyCorner style={{ bottom: -6, right: -6 }} />
          </div>

          <div className="xmas-card snow-cap snow-cap-right">
            <div>
              <div className="card-label">Net Balance</div>
              <div className="card-value" style={{ color: '#0f172a' }}>
                ₹{totals.net.toFixed(2)}
              </div>
            </div>
            <span className="card-icon" aria-hidden="true">⭐🎄</span>
            <HollyCorner style={{ bottom: -6, right: -6 }} />
          </div>
        </div>

        {/* Recent Transactions Panel */}
        <div className="transactions-panel snow-cap">
          <h3 style={{ margin: '0 0 14px', fontSize: 16, color: '#0f172a' }}>
            Recent Transactions
          </h3>
          {transactions.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: 14 }}>
              No transactions yet. Tap + Add to record one.
            </p>
          ) : (
            transactions.map((t) => (
              <div key={t.id} className="tx-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {t.description || t.category}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>
                    {t.category} • {t.payment_method} • {t.date}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      fontWeight: 700,
                      color: t.type === 'income' ? '#059669' : '#e11d48',
                    }}
                  >
                    {t.type === 'income' ? '+' : '-'}₹{Number(t.amount).toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleDelete(t.id)}
                    style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                background: 'none',
                border: 'none',
                color: active ? '#0b6e4f' : '#64748b',
                fontSize: 11,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
              }}
            >
              <Icon size={20} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Mobile Floating + Button */}
      <button className="fab-add" onClick={() => setShowModal(true)} aria-label="Add transaction">
        <Plus size={26} />
      </button>

      {/* Add Transaction Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 60,
          }}
        >
          <form
            onSubmit={handleSave}
            style={{
              width: '100%',
              maxWidth: 400,
              background: '#fff',
              borderRadius: 16,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              borderTop: '4px solid #0b6e4f',
            }}
          >
            <h3 style={{ margin: '0 0 6px', color: '#0b6e4f' }}>Add Transaction 🎁</h3>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              type="number"
              step="0.01"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
              style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
              style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ flex: 1, padding: 10, borderRadius: 8, border: 'none', background: '#0b6e4f', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}