import React, { useState, useMemo } from 'react';

const INITIAL_ROOMMATES = [
  { id: 'can', name: 'Can Yılmaz', color: '#6366f1' },
  { id: 'ece', name: 'Ece Demir', color: '#ec4899' },
  { id: 'mert', name: 'Mert Kaya', color: '#10b981' },
  { id: 'zeynep', name: 'Zeynep Arslan', color: '#f59e0b' },
];

const INITIAL_EXPENSES = [
  { id: 1, date: '2026-11-01', title: 'Kasım Ayı Ev Kirası', category: 'Kira', paidBy: 'can', amount: 16000, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 2, date: '2026-11-02', title: 'TurkNet Fiber İnternet', category: 'İnternet', paidBy: 'ece', amount: 480, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 3, date: '2026-11-04', title: 'BİM Haftalık Mutfak Alışverişi', category: 'Market', paidBy: 'mert', amount: 1240, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 4, date: '2026-11-06', title: 'SEDAŞ Elektrik Faturası', category: 'Fatura', paidBy: 'zeynep', amount: 760, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 5, date: '2026-11-08', title: 'AGDAŞ Doğalgaz Faturası', category: 'Fatura', paidBy: 'can', amount: 1120, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 6, date: '2026-11-10', title: 'Migros Kahvaltılık & Temizlik', category: 'Market', paidBy: 'ece', amount: 890, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 7, date: '2026-11-12', title: 'SASKİ Su Faturası', category: 'Fatura', paidBy: 'mert', amount: 340, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 8, date: '2026-11-15', title: 'Ortak Kahve & Atıştırmalık', category: 'Diğer', paidBy: 'zeynep', amount: 420, splitAmong: ['ece', 'mert', 'zeynep'] },
  { id: 9, date: '2026-11-18', title: 'A101 Deterjan ve Kağıt Havlu', category: 'Market', paidBy: 'can', amount: 560, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
  { id: 10, date: '2026-11-21', title: 'Damacana Su (4 Adet)', category: 'Diğer', paidBy: 'ece', amount: 240, splitAmong: ['can', 'ece', 'mert', 'zeynep'] },
];

export default function App() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [settledIds, setSettledIds] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Market');
  const [paidBy, setPaidBy] = useState('can');
  const [splitAmong, setSplitAmong] = useState(['can', 'ece', 'mert', 'zeynep']);

  const balances = useMemo(() => {
    const net = { can: 0, ece: 0, mert: 0, zeynep: 0 };
    expenses.forEach((exp) => {
      net[exp.paidBy] += exp.amount;
      const share = exp.amount / exp.splitAmong.length;
      exp.splitAmong.forEach((person) => {
        net[person] -= share;
      });
    });
    return net;
  }, [expenses]);

  const settlements = useMemo(() => {
    const debtors = [];
    const creditors = [];
    Object.entries(balances).forEach(([id, val]) => {
      if (val < -0.5) debtors.push({ id, amount: -val });
      if (val > 0.5) creditors.push({ id, amount: val });
    });

    const txs = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(debtors[i].amount, creditors[j].amount);
      txs.push({
        id: `${debtors[i].id}-${creditors[j].id}`,
        from: debtors[i].id,
        to: creditors[j].id,
        amount: Math.round(pay),
      });
      debtors[i].amount -= pay;
      creditors[j].amount -= pay;
      if (debtors[i].amount < 0.5) i++;
      if (creditors[j].amount < 0.5) j++;
    }
    return txs;
  }, [balances]);

  const totalSpend = useMemo(
    () => expenses.reduce((acc, item) => acc + item.amount, 0),
    [expenses]
  );

  const handleTogglePerson = (id) => {
    setSplitAmong((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((p) => p !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) return;
    const newExp = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      title: title.trim(),
      category,
      paidBy,
      amount: Number(amount),
      splitAmong,
    };
    setExpenses([newExp, ...expenses]);
    setTitle('');
    setAmount('');
  };

  const getName = (id) => INITIAL_ROOMMATES.find((r) => r.id === id)?.name || id;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <h1 style={styles.logo}>🏠 Ortak Kasa</h1>
          <p style={styles.subtitle}>Ev Arkadaşları Gider & Hesaplaşma Takip Uygulaması</p>
        </div>
      </header>

      <main style={styles.container}>
        {/* Özet Kartları */}
        <section style={styles.cardGrid}>
          <div style={styles.summaryCardHighlight}>
            <span style={styles.cardLabelLight}>Toplam Ev Harcaması</span>
            <h2 style={styles.bigAmountLight}>{totalSpend.toLocaleString('tr-TR')} ₺</h2>
            <span style={styles.cardNoteLight}>Kasım 2026 • {expenses.length} işlem</span>
          </div>

          {INITIAL_ROOMMATES.map((person) => {
            const bal = Math.round(balances[person.id]);
            const isPositive = bal >= 0;
            return (
              <div key={person.id} style={styles.summaryCard}>
                <div style={styles.personHeader}>
                  <span style={{ ...styles.avatar, backgroundColor: person.color }}>
                    {person.name[0]}
                  </span>
                  <strong>{person.name}</strong>
                </div>
                <div
                  style={{
                    ...styles.balanceText,
                    color: isPositive ? '#16a34a' : '#dc2626',
                  }}
                >
                  {isPositive ? `+${bal.toLocaleString('tr-TR')} ₺` : `${bal.toLocaleString('tr-TR')} ₺`}
                </div>
                <span style={styles.statusBadge}>
                  {isPositive ? 'Alacaklı' : 'Borçlu'}
                </span>
              </div>
            );
          })}
        </section>

        <div style={styles.twoCol}>
          {/* Kim Kime Ödemeli */}
          <section style={styles.panel}>
            <h3 style={styles.panelTitle}>💸 Kim Kime Ödemeli?</h3>
            {settlements.length === 0 ? (
              <p style={styles.emptyText}>Herkes ödeşti! Borç bulunmuyor.</p>
            ) : (
              <div style={styles.settlementList}>
                {settlements.map((tx) => {
                  const isSettled = settledIds.includes(tx.id);
                  return (
                    <div
                      key={tx.id}
                      style={{
                        ...styles.settlementItem,
                        opacity: isSettled ? 0.5 : 1,
                        textDecoration: isSettled ? 'line-through' : 'none',
                      }}
                    >
                      <div>
                        <strong>{getName(tx.from)}</strong> → <strong>{getName(tx.to)}</strong>
                        <div style={styles.txAmount}>{tx.amount.toLocaleString('tr-TR')} ₺</div>
                      </div>
                      <button
                        onClick={() =>
                          setSettledIds((prev) =>
                            prev.includes(tx.id)
                              ? prev.filter((x) => x !== tx.id)
                              : [...prev, tx.id]
                          )
                        }
                        style={isSettled ? styles.btnDone : styles.btnAction}
                      >
                        {isSettled ? 'Ödendi ✓' : 'Ödendi İşaretle'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Yeni Harcama Ekle */}
          <section style={styles.panel}>
            <h3 style={styles.panelTitle}>➕ Yeni Harcama Ekle</h3>
            <form onSubmit={handleAddExpense} style={styles.form}>
              <input
                type="text"
                placeholder="Harcama açıklaması (örn. Market alışverişi)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={styles.input}
                required
              />
              <div style={styles.row}>
                <input
                  type="number"
                  placeholder="Tutar (₺)"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  style={styles.input}
                  required
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={styles.input}
                >
                  <option value="Kira">Kira</option>
                  <option value="Fatura">Fatura</option>
                  <option value="Market">Market</option>
                  <option value="İnternet">İnternet</option>
                  <option value="Diğer">Diğer</option>
                </select>
              </div>
              <div style={styles.row}>
                <label style={styles.label}>Ödeyen:</label>
                <select
                  value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                  style={styles.input}
                >
                  {INITIAL_ROOMMATES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={styles.label}>Kimler Arasında Bölünecek?</label>
                <div style={styles.chipGroup}>
                  {INITIAL_ROOMMATES.map((r) => {
                    const active = splitAmong.includes(r.id);
                    return (
                      <button
                        type="button"
                        key={r.id}
                        onClick={() => handleTogglePerson(r.id)}
                        style={{
                          ...styles.chip,
                          backgroundColor: active ? '#4f46e5' : '#e2e8f0',
                          color: active ? '#fff' : '#334155',
                        }}
                      >
                        {r.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button type="submit" style={styles.submitBtn}>
                Harcamayı Kaydet
              </button>
            </form>
          </section>
        </div>

        {/* Hesap Defteri Tablosu */}
        <section style={styles.panel}>
          <h3 style={styles.panelTitle}>📋 Hesap Defteri</h3>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Tarih</th>
                  <th style={styles.th}>Açıklama</th>
                  <th style={styles.th}>Kategori</th>
                  <th style={styles.th}>Ödeyen</th>
                  <th style={styles.th}>Bölüşenler</th>
                  <th style={styles.thRight}>Tutar</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => (
                  <tr key={exp.id} style={styles.tr}>
                    <td style={styles.td}>{exp.date}</td>
                    <td style={styles.td}><strong>{exp.title}</strong></td>
                    <td style={styles.td}>
                      <span style={styles.catBadge}>{exp.category}</span>
                    </td>
                    <td style={styles.td}>{getName(exp.paidBy)}</td>
                    <td style={styles.td}>
                      {exp.splitAmong.length === 4
                        ? 'Herkes (4 kişi)'
                        : exp.splitAmong.map((id) => getName(id).split(' ')[0]).join(', ')}
                    </td>
                    <td style={styles.tdRight}>
                      <strong>{exp.amount.toLocaleString('tr-TR')} ₺</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#1e293b',
    paddingBottom: '40px',
  },
  header: {
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    color: '#ffffff',
    padding: '28px 20px',
    marginBottom: '24px',
  },
  headerInner: {
    maxWidth: '1100px',
    margin: '0 auto',
    textAlign: 'center',
  },
  logo: {
    margin: 0,
    fontSize: '28px',
    fontWeight: '800',
  },
  subtitle: {
    margin: '6px 0 0',
    opacity: 0.9,
    fontSize: '15px',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '16px',
  },
  summaryCardHighlight: {
    background: 'linear-gradient(135deg, #4338ca, #6d28d9)',
    color: '#fff',
    borderRadius: '14px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(79,70,229,0.2)',
  },
  cardLabelLight: { fontSize: '13px', opacity: 0.85 },
  bigAmountLight: { margin: '8px 0', fontSize: '26px', fontWeight: '800' },
  cardNoteLight: { fontSize: '12px', opacity: 0.8 },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: '14px',
    padding: '18px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  personHeader: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  balanceText: { fontSize: '22px', fontWeight: '800', margin: '10px 0 4px' },
  statusBadge: { fontSize: '12px', color: '#64748b' },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '20px',
  },
  panel: {
    backgroundColor: '#fff',
    borderRadius: '14px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  panelTitle: { margin: '0 0 16px', fontSize: '18px', fontWeight: '700' },
  settlementList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  settlementItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: '#f8fafc',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
  },
  txAmount: { fontSize: '16px', fontWeight: '700', color: '#4f46e5', marginTop: '4px' },
  btnAction: {
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13px',
  },
  btnDone: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  row: { display: 'flex', gap: '10px', alignItems: 'center' },
  input: {
    flex: 1,
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
  },
  label: { fontSize: '13px', fontWeight: '600', color: '#475569' },
  chipGroup: { display: 'flex', gap: '8px', marginTop: '6px' },
  chip: {
    border: 'none',
    padding: '6px 12px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '4px',
  },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  th: {
    textAlign: 'left',
    padding: '10px',
    borderBottom: '2px solid #e2e8f0',
    color: '#64748b',
  },
  thRight: {
    textAlign: 'right',
    padding: '10px',
    borderBottom: '2px solid #e2e8f0',
    color: '#64748b',
  },
  tr: { borderBottom: '1px solid #f1f5f9' },
  td: { padding: '12px 10px' },
  tdRight: { padding: '12px 10px', textAlign: 'right' },
  catBadge: {
    backgroundColor: '#eef2ff',
    color: '#4f46e5',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600',
  },
  emptyText: { color: '#64748b', fontSize: '14px' },
};