import React, { useState, useMemo, useEffect } from 'react';
import './styles.css';

const MEMBERS = ['Ece', 'Mert', 'Zeynep', 'Can'];
const CURRENT_USER = 'Ece';

const INITIAL_EXPENSES = [
  {
    id: 'exp-1',
    date: '25 Kas',
    day: 'Salı',
    title: 'Migros Haftalık Mutfak Alışverişi',
    category: 'Market',
    payer: 'Ece',
    amount: 1240,
    participants: ['Ece', 'Mert', 'Zeynep', 'Can'],
    settled: false,
    note: 'Kahvaltılık, temizlik ürünleri ve akşam yemeği malzemeleri'
  },
  {
    id: 'exp-2',
    date: '23 Kas',
    day: 'Pazar',
    title: 'Elektrik Faturası (Kasım)',
    category: 'Fatura',
    payer: 'Mert',
    amount: 680,
    participants: ['Ece', 'Mert', 'Zeynep', 'Can'],
    settled: false,
    note: 'Otomatik ödeme talimatıyla ödendi'
  },
  {
    id: 'exp-3',
    date: '21 Kas',
    day: 'Cuma',
    title: 'Fiber İnternet Aboneliği',
    category: 'Fatura',
    payer: 'Ece',
    amount: 440,
    participants: ['Ece', 'Mert', 'Zeynep', 'Can'],
    settled: false,
    note: '100 Mbps ev interneti'
  },
  {
    id: 'exp-4',
    date: '19 Kas',
    day: 'Çarşamba',
    title: 'Ev Kahve ve Filtre Kağıdı',
    category: 'Mutfak',
    payer: 'Zeynep',
    amount: 360,
    participants: ['Ece', 'Zeynep', 'Can'],
    settled: false,
    note: 'Mert kahve içmediği için 3 kişi bölüştü'
  },
  {
    id: 'exp-5',
    date: '15 Kas',
    day: 'Cumartesi',
    title: 'Doğalgaz Faturası',
    category: 'Fatura',
    payer: 'Can',
    amount: 920,
    participants: ['Ece', 'Mert', 'Zeynep', 'Can'],
    settled: true,
    note: 'Geçen hafta elden kapatıldı'
  }
];

const formatCurrency = (val) =>
  new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Math.abs(val));

function IconSun() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg className="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [filter, setFilter] = useState('all'); // 'all' | 'open' | 'settled'
  const [selectedId, setSelectedId] = useState(INITIAL_EXPENSES[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [flashMessage, setFlashMessage] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Market');
  const [payer, setPayer] = useState(CURRENT_USER);
  const [participants, setParticipants] = useState([...MEMBERS]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!flashMessage) return;
    const t = setTimeout(() => setFlashMessage(''), 3500);
    return () => clearTimeout(t);
  }, [flashMessage]);

  const stats = useMemo(() => {
    const openExpenses = expenses.filter((e) => !e.settled);
    const totalGroupSpend = openExpenses.reduce((acc, e) => acc + e.amount, 0);

    const netByMember = {};
    MEMBERS.forEach((m) => {
      netByMember[m] = 0;
    });

    openExpenses.forEach((exp) => {
      const share = exp.amount / exp.participants.length;
      netByMember[exp.payer] += exp.amount;
      exp.participants.forEach((p) => {
        netByMember[p] -= share;
      });
    });

    const myNet = netByMember[CURRENT_USER] || 0;

    // Minimal settlement plan (debt simplification)
    const debtors = [];
    const creditors = [];
    Object.entries(netByMember).forEach(([person, bal]) => {
      if (bal < -0.01) debtors.push({ person, amount: -bal });
      else if (bal > 0.01) creditors.push({ person, amount: bal });
    });

    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const transfers = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const d = debtors[i];
      const c = creditors[j];
      const settledAmt = Math.min(d.amount, c.amount);
      transfers.push({
        from: d.person,
        to: c.person,
        amount: settledAmt
      });
      d.amount -= settledAmt;
      c.amount -= settledAmt;
      if (d.amount < 0.01) i++;
      if (c.amount < 0.01) j++;
    }

    return {
      totalGroupSpend,
      openCount: openExpenses.length,
      settledCount: expenses.length - openExpenses.length,
      netByMember,
      myNet,
      transfers
    };
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    if (filter === 'open') return expenses.filter((e) => !e.settled);
    if (filter === 'settled') return expenses.filter((e) => e.settled);
    return expenses;
  }, [expenses, filter]);

  const selectedExpense = useMemo(
    () => expenses.find((e) => e.id === selectedId) || filteredExpenses[0] || null,
    [expenses, selectedId, filteredExpenses]
  );

  const toggleParticipant = (member) => {
    setParticipants((prev) =>
      prev.includes(member) ? prev.filter((m) => m !== member) : [...prev, member]
    );
  };

  const handleCreateExpense = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const parsedAmount = parseFloat(String(amount).replace(',', '.'));

    if (!title.trim()) nextErrors.title = 'Harcama açıklaması gerekli.';
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Geçerli bir tutar girin.';
    }
    if (participants.length === 0) {
      nextErrors.participants = 'En az bir kişi seçilmelidir.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newItem = {
      id: `exp-${Date.now()}`,
      date: '26 Kas',
      day: 'Bugün',
      title: title.trim(),
      category,
      payer,
      amount: parsedAmount,
      participants: [...participants],
      settled: false,
      note: note.trim() || 'Ortak ev harcaması'
    };

    setExpenses((prev) => [newItem, ...prev]);
    setSelectedId(newItem.id);
    setModalOpen(false);
    setTitle('');
    setAmount('');
    setNote('');
    setErrors({});
    setFlashMessage(`"${newItem.title}" kasaya eklendi.`);
  };

  const handleQuickTransferSettle = (tr) => {
    const settlementRecord = {
      id: `settle-${Date.now()}`,
      date: '26 Kas',
      day: 'Bugün',
      title: `Transfer: ${tr.from} → ${tr.to}`,
      category: 'Kapatma',
      payer: tr.from,
      amount: Number(tr.amount.toFixed(2)),
      participants: [tr.to],
      settled: false,
      note: 'En az işlemle kapatma planı üzerinden mahsuplaşıldı'
    };

    setExpenses((prev) => [settlementRecord, ...prev]);
    setSelectedId(settlementRecord.id);
    setFlashMessage(`${tr.from} → ${tr.to} (${formatCurrency(tr.amount)} TL) ödemesi işlendi.`);
  };

  const toggleSettled = (id) => {
    setExpenses((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = !item.settled;
        setFlashMessage(
          nextStatus ? 'Harcama kapatıldı olarak işaretlendi.' : 'Harcama tekrar açıldı.'
        );
        return { ...item, settled: nextStatus };
      })
    );
  };

  const myBalanceLabel =
    stats.myNet > 0.01 ? 'Alacaklısın' : stats.myNet < -0.01 ? 'Borçlusun' : 'Dengedesin';

  const maxAbsBalance = Math.max(
    1,
    ...Object.values(stats.netByMember).map((v) => Math.abs(v))
  );

  const parsedPreviewAmount = parseFloat(String(amount).replace(',', '.'));
  const livePerPerson =
    !Number.isNaN(parsedPreviewAmount) && parsedPreviewAmount > 0 && participants.length > 0
      ? parsedPreviewAmount / participants.length
      : 0;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="mark" aria-hidden="true" />
          <span className="title">Ortak Kasa</span>
          <span className="subtitle">Moda Öğrenci Evi</span>
        </div>

        <div className="top-actions">
          <span className="meta">Aktif profil: {CURRENT_USER}</span>
          <button
            type="button"
            className="btn ghost icon-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
            title={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
          >
            {theme === 'light' ? <IconMoon /> : <IconSun />}
          </button>
        </div>
      </header>

      <div className="body">
        <main className="main">
          <div className="head">
            <div>
              <h1>Kasım Dönemi Özeti</h1>
              <div className="flash" role="status" aria-live="polite">
                {flashMessage || 'Tüm paylaşımlar eşit ve şeffaf hesaplanır.'}
              </div>
            </div>

            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setErrors({});
                setModalOpen(true);
              }}
            >
              <IconPlus />
              <span>Harcama Ekle</span>
            </button>
          </div>

          <section className="tiles" aria-label="Dönem göstergeleri">
            <div className="tile">
              <div className="tile-top">
                <span className="label">Senin Durumun</span>
                <span
                  className={`chip ${
                    stats.myNet > 0.01 ? 'accent' : stats.myNet < -0.01 ? 'debt' : ''
                  }`}
                >
                  {myBalanceLabel}
                </span>
              </div>
              <div className="value">
                {stats.myNet > 0.01 ? '+' : stats.myNet < -0.01 ? '-' : ''}
                {formatCurrency(stats.myNet)}
                <span className="unit">TL</span>
              </div>
              <div className="meter" aria-hidden="true">
                <i
                  className={stats.myNet > 0.01 ? 'cr' : stats.myNet < -0.01 ? 'db' : ''}
                  style={{
                    width: `${Math.min(100, (Math.abs(stats.myNet) / maxAbsBalance) * 100)}%`
                  }}
                />
              </div>
            </div>

            <div className="tile">
              <div className="tile-top">
                <span className="label">Açık Kasa Toplamı</span>
                <span className="meta">{stats.openCount} kayıt</span>
              </div>
              <div className="value">
                {formatCurrency(stats.totalGroupSpend)}
                <span className="unit">TL</span>
              </div>
              <div className="meter" aria-hidden="true">
                <i style={{ width: '72%' }} />
              </div>
            </div>

            <div className="tile">
              <div className="tile-top">
                <span className="label">Kişi Başı Ortalama</span>
                <span className="meta">4 ev arkadaşı</span>
              </div>
              <div className="value">
                {formatCurrency(stats.totalGroupSpend / MEMBERS.length)}
                <span className="unit">TL</span>
              </div>
              <div className="meter" aria-hidden="true">
                <i style={{ width: '50%' }} />
              </div>
            </div>

            <div className="tile">
              <div className="tile-top">
                <span className="label">Kapatılan Kayıt</span>
                <span className="meta">Arşiv</span>
              </div>
              <div className="value">
                {stats.settledCount}
                <span className="unit">işlem</span>
              </div>
              <div className="meter" aria-hidden="true">
                <i
                  className="cr"
                  style={{
                    width: `${
                      expenses.length ? (stats.settledCount / expenses.length) * 100 : 0
                    }%`
                  }}
                />
              </div>
            </div>
          </section>

          <section className="duo" aria-label="Bakiye ve netleştirme">
            <div className="panel">
              <div className="panel-h">
                <h2>Ev Arkadaşları Bakiye Durumu</h2>
                <span className="meta">Net alacak / borç</span>
              </div>

              <div>
                {MEMBERS.map((member) => {
                  const bal = stats.netByMember[member] || 0;
                  const isPos = bal > 0.01;
                  const isNeg = bal < -0.01;
                  return (
                    <div className="srow" key={member}>
                      <span className="who">
                        <IconUser />
                        <span>
                          {member} {member === CURRENT_USER ? '(Sen)' : ''}
                        </span>
                      </span>

                      <span className={`chip ${isPos ? 'accent' : isNeg ? 'debt' : ''}`}>
                        {isPos ? 'Alacaklı' : isNeg ? 'Borçlu' : 'Dengede'}
                      </span>

                      <span className={`num ${isPos ? 'amt-pos' : isNeg ? 'amt-neg' : ''}`}>
                        {isPos ? '+' : isNeg ? '-' : ''}
                        {formatCurrency(bal)} TL
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel">
              <div className="panel-h">
                <h2>En Az İşlemle Kapatma</h2>
                <span className="meta">{stats.transfers.length} transfer</span>
              </div>

              {stats.transfers.length === 0 ? (
                <div className="empty">Herkes dengede, bekleyen ödeme yok.</div>
              ) : (
                <div>
                  {stats.transfers.map((tr, idx) => (
                    <div className="drow" key={`${tr.from}-${tr.to}-${idx}`}>
                      <span className="chip debt">{tr.from}</span>
                      <span className="subtitle cut">
                        <strong>{tr.to}</strong> hesabına
                      </span>
                      <span className="num cell-num">{formatCurrency(tr.amount)} TL</span>
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => handleQuickTransferSettle(tr)}
                        title={`${tr.from} → ${tr.to} ödemesini kapat`}
                      >
                        Ödendi
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section aria-label="Harcama geçmişi">
            <div className="panel-h" style={{ marginBottom: '8px' }}>
              <h2>Harcama Kayıtları</h2>

              <div className="seg" role="group" aria-label="Harcama filtresi">
                <button
                  type="button"
                  aria-pressed={filter === 'all'}
                  onClick={() => setFilter('all')}
                >
                  Tümü<span className="count">{expenses.length}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={filter === 'open'}
                  onClick={() => setFilter('open')}
                >
                  Açık<span className="count">{stats.openCount}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={filter === 'settled'}
                  onClick={() => setFilter('settled')}
                >
                  Kapatıldı<span className="count">{stats.settledCount}</span>
                </button>
              </div>
            </div>

            <div className="table-wrap">
              <div className="thead" role="row">
                <span aria-label="Durum" />
                <span>Tarih</span>
                <span>Açıklama</span>
                <span>Kategori</span>
                <span>Ödeyen</span>
                <span className="hide-md">Paylaşım</span>
                <span className="cell-num">Tutar</span>
              </div>

              {filteredExpenses.length === 0 ? (
                <div className="empty">Bu filtrede gösterilecek harcama bulunmuyor.</div>
              ) : (
                filteredExpenses.map((item) => {
                  const isSelected = selectedExpense?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      className="row"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(item.id);
                        }
                      }}
                    >
                      <span className="status" title={item.settled ? 'Kapatıldı' : 'Açık'}>
                        {item.settled ? <IconCheck /> : null}
                      </span>
                      <span className="meta">{item.date}</span>
                      <span className="cut">{item.title}</span>
                      <span>
                        <span className="chip">{item.category}</span>
                      </span>
                      <span>{item.payer}</span>
                      <span className="meta cut hide-md">
                        {item.participants.length === MEMBERS.length
                          ? 'Herkes (4 kişi)'
                          : item.participants.join(', ')}
                      </span>
                      <span className="cell-num">{formatCurrency(item.amount)} TL</span>
                    </div>
                  );
                })
              )}

              <div className="footer">
                <span>Detay ve kişi başı pay dağılımı için bir satır seçin.</span>
                <span>Para birimi: TRY (₺)</span>
              </div>
            </div>
          </section>
        </main>

        <aside className="pane" aria-label="Harcama detayı">
          <header>
            <h2>Harcama Detayı</h2>
            {selectedExpense && (
              <span className={`chip ${selectedExpense.settled ? 'accent' : ''}`}>
                {selectedExpense.settled ? 'Kapatıldı' : 'Açık Kayıt'}
              </span>
            )}
          </header>

          <div className="content">
            {!selectedExpense ? (
              <div className="empty">İncelemek için soldaki listeden bir kayıt seçin.</div>
            ) : (
              <>
                <div>
                  <div className="meta">
                    {selectedExpense.date} · {selectedExpense.day}
                  </div>
                  <h2 style={{ marginTop: '4px', fontSize: '19px' }}>{selectedExpense.title}</h2>
                  <div className="value" style={{ marginTop: '10px' }}>
                    {formatCurrency(selectedExpense.amount)}
                    <span className="unit">TL</span>
                  </div>
                </div>

                <dl className="kv">
                  <dt>Ödeyen</dt>
                  <dd>{selectedExpense.payer}</dd>

                  <dt>Kategori</dt>
                  <dd>{selectedExpense.category}</dd>

                  <dt>Kişi Başı</dt>
                  <dd className="num">
                    {formatCurrency(
                      selectedExpense.amount / selectedExpense.participants.length
                    )}{' '}
                    TL
                  </dd>

                  <dt>Not</dt>
                  <dd className="subtitle">{selectedExpense.note}</dd>
                </dl>

                <div>
                  <div className="panel-h" style={{ marginBottom: '6px' }}>
                    <span className="label">Paylaşım Dağılımı</span>
                    <span className="meta">{selectedExpense.participants.length} kişi</span>
                  </div>

                  <div className="shares">
                    {selectedExpense.participants.map((person) => {
                      const share =
                        selectedExpense.amount / selectedExpense.participants.length;
                      const isPayer = person === selectedExpense.payer;
                      return (
                        <div key={person}>
                          <span>
                            {person} {isPayer ? '(Ödedi)' : ''}
                          </span>
                          <span className={`num ${isPayer ? 'amt-pos' : 'amt-neg'}`}>
                            {isPayer
                              ? `+${formatCurrency(selectedExpense.amount - share)} TL`
                              : `-${formatCurrency(share)} TL`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn ghost"
                  style={{ width: '100%', height: '42px' }}
                  onClick={() => toggleSettled(selectedExpense.id)}
                >
                  {selectedExpense.settled
                    ? 'Kaydı Tekrar Açık Yap'
                    : 'Bu Harcamayı Kapatıldı İşaretle'}
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {modalOpen && (
        <div
          className="scrim"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal">
            <header>
              <h2 id="modal-title">Yeni Ortak Harcama</h2>
              <button
                type="button"
                className="btn ghost icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Kapat"
              >
                <IconClose />
              </button>
            </header>

            <form onSubmit={handleCreateExpense} noValidate>
              <div className="content">
                <div className="field">
                  <label htmlFor="exp-title">Harcama Açıklaması</label>
                  <input
                    id="exp-title"
                    className="input"
                    type="text"
                    placeholder="Örn: Haftalık manav alışverişi"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    aria-invalid={Boolean(errors.title)}
                  />
                  {errors.title && <span className="error">{errors.title}</span>}
                </div>

                <div className="grid2">
                  <div className="field">
                    <label htmlFor="exp-amount">Tutar (TL)</label>
                    <input
                      id="exp-amount"
                      className="input num"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      aria-invalid={Boolean(errors.amount)}
                    />
                    {errors.amount && <span className="error">{errors.amount}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="exp-category">Kategori</label>
                    <select
                      id="exp-category"
                      className="input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="Market">Market</option>
                      <option value="Fatura">Fatura</option>
                      <option value="Mutfak">Mutfak</option>
                      <option value="Ev Eşyası">Ev Eşyası</option>
                      <option value="Diğer">Diğer</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="exp-payer">Ödemeyi Yapan</label>
                  <select
                    id="exp-payer"
                    className="input"
                    value={payer}
                    onChange={(e) => setPayer(e.target.value)}
                  >
                    {MEMBERS.map((m) => (
                      <option key={m} value={m}>
                        {m} {m === CURRENT_USER ? '(Sen)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <span className="lbl">Kimler Arasında Bölüşülecek?</span>
                  <div className="seg" role="group" aria-label="Katılımcılar">
                    {MEMBERS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={participants.includes(m)}
                        onClick={() => toggleParticipant(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  {errors.participants && (
                    <span className="error">{errors.participants}</span>
                  )}
                </div>

                <div className="preview-box">
                  <span>Kişi başı düşen pay ({participants.length} kişi):</span>
                  <strong className="num">{formatCurrency(livePerPerson)} TL</strong>
                </div>

                <div className="field">
                  <label htmlFor="exp-note">Kısa Not (İsteğe Bağlı)</label>
                  <input
                    id="exp-note"
                    className="input"
                    type="text"
                    placeholder="Örn: Fiş mutfak panosunda"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>

              <footer>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setModalOpen(false)}
                >
                  Vazgeç
                </button>
                <button type="submit" className="btn primary">
                  Kasaya Kaydet
                </button>
              </footer>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}