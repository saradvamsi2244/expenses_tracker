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

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'budgets', label: 'Budgets', icon: Target },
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
      setForm({
        ...form,
        amount: '',
        description: '',
      });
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
      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <div style={{ fontWeight: 700, fontSize: 18, color: '#064e3b', padding: '6px 10px 18px' }}>
          Expense Tracker
        </div>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                background: active ? '#ecfdf5' : 'transparent',
                color: active ? '#059669' : '#475569',
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Icon size={18} />
              {label}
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
            padding: '10px 12px',
            borderRadius: 10,
            border: 'none',
            background: 'transparent',
            color: '#ef4444',
            cursor: 'pointer',
          }}
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h1 style={{ margin: 0, fontSize: 22, textTransform: 'capitalize' }}>{activeTab}</h1>
          <button
            onClick={() => setShowModal(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 10,
              border: 'none',
              background: '#10b981',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
          <div style={{ background: '#fff', padding: 18, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 13, color: '#64748b' }}>Income</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#059669' }}>₹{totals.income.toFixed(2)}</div>
          </div>
          <div style={{ background: '#fff', padding: 18, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 13, color: '#64748b' }}>Expense</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#e11d48' }}>₹{totals.expense.toFixed(2)}</div>
          </div>
          <div style={{ background: '#fff', padding: 18, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 13, color: '#64748b' }}>Net Balance</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>₹{totals.net.toFixed(2)}</div>
          </div>
        </div>

        {/* Transactions List */}
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 16 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Recent Transactions</h3>
          {transactions.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: 14 }}>No transactions yet. Tap + Add to record one.</p>
          ) : (
            transactions.map((t) => (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid #f1f5f9',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.description || t.category}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>
                    {t.category} • {t.payment_method} • {t.date}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontWeight: 700, color: t.type === 'income' ? '#059669' : '#e11d48' }}>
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
                color: active ? '#059669' : '#64748b',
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
            background: 'rgba(15, 23, 42, 0.4)',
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
            }}
          >
            <h3 style={{ margin: '0 0 6px' }}>Add Transaction</h3>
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
                style={{ flex: 1, padding: 10, borderRadius: 8, border: 'none', background: '#10b981', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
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