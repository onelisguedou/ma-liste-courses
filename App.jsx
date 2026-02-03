import { useState, useEffect, useRef } from "react";

/* ============================================================
   STYLES
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500;600&display=swap');

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --navy:      #0f172a;
  --navy-light:#1e293b;
  --card-bg:   #1e293b;
  --card-border: rgba(255,255,255,0.06);
  --emerald:   #10b981;
  --emerald-dark:#059669;
  --coral:     #f43f5e;
  --coral-light:#fb7185;
  --amber:     #f59e0b;
  --sky:       #38bdf8;
  --violet:    #a78bfa;
  --text-primary:#f1f5f9;
  --text-secondary:#94a3b8;
  --text-muted:#64748b;
  --radius:    16px;
  --radius-sm: 10px;
  --shadow:    0 4px 24px rgba(0,0,0,0.25);
  --shadow-lg: 0 8px 40px rgba(0,0,0,0.35);
}

body {
  font-family: 'Poppins', sans-serif;
  background: var(--navy);
  color: var(--text-primary);
  min-height: 100vh;
  overflow-x: hidden;
}

/* ---- background mesh ---- */
.bg-mesh {
  position: fixed; inset:0; z-index:0; pointer-events:none;
  background:
    radial-gradient(ellipse 80% 50% at 20% 10%, rgba(16,185,129,0.12) 0%, transparent 70%),
    radial-gradient(ellipse 60% 40% at 80% 80%, rgba(244,63,94,0.1) 0%, transparent 70%),
    radial-gradient(ellipse 50% 50% at 60% 30%, rgba(56,189,248,0.08) 0%, transparent 70%);
}

/* ---- layout ---- */
.app-wrapper { position:relative; z-index:1; max-width:1100px; margin:0 auto; padding:30px 24px 60px; }

/* ============ HEADER ============ */
.header {
  text-align:center; padding: 48px 0 36px; position:relative;
  animation: fadeDown 0.8s cubic-bezier(.22,1,.36,1) both;
}
.header h1 {
  font-family:'Playfair Display', serif;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight:800;
  background: linear-gradient(135deg, var(--emerald), var(--sky), var(--coral));
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
  background-clip:text;
  line-height:1.2;
}
.header p { color: var(--text-secondary); margin-top:8px; font-weight:300; font-size:0.95rem; }

/* ============ STAT CARDS ROW ============ */
.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap:18px;
  margin-bottom:32px;
}
.stat-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  padding: 24px 20px;
  box-shadow: var(--shadow);
  position: relative; overflow:hidden;
  animation: cardPop 0.55s cubic-bezier(.22,1,.36,1) both;
  transition: transform .25s;
}
.stat-card:hover { transform: translateY(-3px); }
.stat-card:nth-child(1){animation-delay:.05s}
.stat-card:nth-child(2){animation-delay:.12s}
.stat-card:nth-child(3){animation-delay:.19s}
.stat-card:nth-child(4){animation-delay:.26s}

.stat-card::before {
  content:''; position:absolute; top:0; left:0; right:0; height:3px;
  background: var(--card-accent, var(--emerald));
  border-radius: var(--radius) var(--radius) 0 0;
}
.stat-card.accent-coral::before   { --card-accent: var(--coral); }
.stat-card.accent-amber::before   { --card-accent: var(--amber); }
.stat-card.accent-sky::before     { --card-accent: var(--sky); }
.stat-card.accent-violet::before  { --card-accent: var(--violet); }

.stat-card .stat-label { font-size:.78rem; text-transform:uppercase; letter-spacing:.08em; color:var(--text-muted); font-weight:500; }
.stat-card .stat-value { font-family:'Playfair Display',serif; font-size:1.85rem; font-weight:700; margin-top:6px; }
.stat-card .stat-icon  { position:absolute; top:16px; right:18px; font-size:1.6rem; opacity:.35; }

/* ============ SECTION TITLES ============ */
.section-title {
  font-family:'Playfair Display',serif;
  font-size:1.3rem; font-weight:700;
  margin-bottom:16px; display:flex; align-items:center; gap:10px;
}
.section-title .dot {
  width:10px; height:10px; border-radius:50%;
  background: var(--dot-color, var(--emerald));
  box-shadow: 0 0 8px var(--dot-color, var(--emerald));
  animation: pulse 2s infinite;
}

/* ============ FORM CARD ============ */
.form-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  padding:28px;
  box-shadow: var(--shadow);
  margin-bottom:28px;
  animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) .3s both;
}
.form-row {
  display:flex; gap:14px; flex-wrap:wrap; align-items:flex-end;
}
.form-group { display:flex; flex-direction:column; flex:1; min-width:140px; }
.form-group label { font-size:.78rem; color:var(--text-muted); margin-bottom:6px; font-weight:500; text-transform:uppercase; letter-spacing:.06em; }
.form-group input {
  background:#0f172a; border:1px solid rgba(255,255,255,0.1);
  border-radius:var(--radius-sm); padding:12px 16px;
  color:var(--text-primary); font-family:'Poppins',sans-serif; font-size:.92rem;
  transition: border-color .25s, box-shadow .25s;
  outline:none;
}
.form-group input:focus {
  border-color: var(--emerald);
  box-shadow: 0 0 0 3px rgba(16,185,129,0.2);
}
.form-group input::placeholder { color:var(--text-muted); }
.form-group input[type=number]::-webkit-inner-spin-button { opacity:.4; }

.btn-add {
  background: linear-gradient(135deg, var(--emerald), var(--emerald-dark));
  border:none; color:#fff; font-family:'Poppins',sans-serif;
  font-weight:600; font-size:.9rem; padding:12px 28px;
  border-radius:var(--radius-sm); cursor:pointer;
  transition: transform .2s, box-shadow .2s;
  white-space:nowrap;
  position:relative; overflow:hidden;
}
.btn-add:hover { transform:translateY(-2px); box-shadow: 0 6px 20px rgba(16,185,129,0.35); }
.btn-add:active { transform:translateY(0); }
.btn-add::after {
  content:''; position:absolute; top:50%; left:-60%; width:40%; height:200%;
  background:linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transform:translateY(-50%); transition: left .5s;
}
.btn-add:hover::after { left:120%; }

.form-error { color:var(--coral-light); font-size:.78rem; margin-top:8px; min-height:18px; animation:shake .35s; }

/* ============ FILTRES DE PÉRIODE ============ */
.filter-bar {
  display:flex; align-items:center; gap:8px;
  padding: 0 24px 18px;
  flex-wrap:wrap;
}
.filter-label {
  font-size:.76rem; text-transform:uppercase; letter-spacing:.08em;
  color:var(--text-muted); font-weight:500; margin-right:4px;
}
.filter-btn {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  color: var(--text-secondary);
  font-family:'Poppins',sans-serif;
  font-size:.8rem; font-weight:500;
  padding: 6px 16px;
  border-radius: 20px;
  cursor:pointer;
  transition: all .25s cubic-bezier(.22,1,.36,1);
  position:relative; overflow:hidden;
}
.filter-btn:hover {
  background: rgba(255,255,255,0.1);
  color: var(--text-primary);
  border-color: rgba(255,255,255,0.15);
}
.filter-btn.active {
  background: linear-gradient(135deg, var(--sky), #2563eb);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 3px 14px rgba(56,189,248,0.35);
}
.filter-btn.active::before {
  content:'';
  position:absolute; inset:0;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%);
  animation: shimmerPass .8s ease forwards;
}
.filter-count {
  display:inline-block;
  background: rgba(255,255,255,0.15);
  border-radius:10px;
  padding: 1px 7px;
  font-size:.7rem;
  margin-left:5px;
  font-weight:600;
}
.filter-btn.active .filter-count {
  background: rgba(255,255,255,0.25);
}

/* ============ TWO-COL LAYOUT ============ */
.two-col { display:grid; grid-template-columns:1.55fr 1fr; gap:24px; margin-bottom:28px; }
@media(max-width:700px){ .two-col { grid-template-columns:1fr; } }

/* ============ HISTORIQUE TABLE ============ */
.history-card {
  background: var(--card-bg);
  border:1px solid var(--card-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow:hidden;
  animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) .4s both;
}
.history-card .section-title { padding:22px 24px 0; }

.history-table { width:100%; border-collapse:collapse; }
.history-table thead th {
  text-align:left; font-size:.72rem; text-transform:uppercase; letter-spacing:.1em;
  color:var(--text-muted); font-weight:500; padding:10px 24px;
  border-bottom:1px solid var(--card-border);
}
.history-table tbody tr {
  border-bottom:1px solid rgba(255,255,255,0.04);
  animation: rowSlide 0.4s cubic-bezier(.22,1,.36,1) both;
  transition: background .2s;
}
.history-table tbody tr:hover { background: rgba(255,255,255,0.03); }
.history-table tbody td { padding:13px 24px; font-size:.9rem; }
.history-table .col-name { font-weight:500; }
.history-table .col-price { color:var(--emerald); font-weight:600; }
.history-table .col-date  { color:var(--text-muted); font-size:.82rem; }
.history-table .col-del {
  background:none; border:none; color:var(--text-muted); cursor:pointer;
  font-size:1.1rem; padding:4px 8px; border-radius:6px; transition:color .2s, background .2s;
}
.history-table .col-del:hover { color:var(--coral); background:rgba(244,63,94,0.1); }

.empty-msg { text-align:center; color:var(--text-muted); padding:40px 24px; font-size:.88rem; }

/* ============ RIGHT PANEL ============ */
.right-panel { display:flex; flex-direction:column; gap:24px; }

.top-product-card, .bilan-card {
  background: var(--card-bg);
  border:1px solid var(--card-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding:24px;
  animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) .5s both;
}
.bilan-card { animation-delay:.6s; }

.top-badge {
  display:inline-flex; align-items:center; gap:6px;
  background: linear-gradient(135deg, rgba(244,63,94,.18), rgba(251,113,133,.12));
  border:1px solid rgba(244,63,94,.25);
  border-radius:20px; padding:5px 14px;
  font-size:.75rem; font-weight:600; color:var(--coral-light);
  margin-bottom:14px;
  animation: badgePop .5s cubic-bezier(.22,1,.36,1) .7s both;
}
.top-product-name {
  font-family:'Playfair Display',serif; font-size:1.55rem; font-weight:700; color:#fff;
  margin-bottom:6px;
}
.top-product-count { color:var(--text-secondary); font-size:.88rem; }
.top-product-count strong { color:var(--coral-light); }

.freq-bar-wrap { margin-top:14px; }
.freq-bar-label { display:flex; justify-content:space-between; font-size:.76rem; color:var(--text-muted); margin-bottom:5px; }
.freq-bar-bg { height:8px; background:rgba(255,255,255,0.07); border-radius:4px; overflow:hidden; }
.freq-bar-fill {
  height:100%; border-radius:4px;
  background: linear-gradient(90deg, var(--coral), var(--coral-light));
  width:0;
  transition: width 1.2s cubic-bezier(.22,1,.36,1);
}

.bilan-amount {
  font-family:'Playfair Display',serif; font-size:2rem; font-weight:700;
  color:var(--emerald); margin:10px 0 4px;
}
.bilan-sub { color:var(--text-muted); font-size:.82rem; }
.bilan-avg { margin-top:14px; padding-top:14px; border-top:1px solid var(--card-border); display:flex; justify-content:space-between; }
.bilan-avg span:first-child { color:var(--text-muted); font-size:.82rem; }
.bilan-avg span:last-child  { color:var(--amber); font-weight:600; font-size:.9rem; }

/* ============ ARTICLES SECTION ============ */
.articles-section {
  margin-top: 42px;
  animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) .65s both;
}
.articles-grid {
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap:20px; margin-top:18px;
}
.article-card {
  background: var(--card-bg);
  border:1px solid var(--card-border);
  border-radius: var(--radius);
  overflow:hidden;
  box-shadow: var(--shadow);
  transition: transform .3s, box-shadow .3s;
  animation: cardPop 0.55s cubic-bezier(.22,1,.36,1) both;
  cursor:default;
}
.article-card:nth-child(1){animation-delay:.7s}
.article-card:nth-child(2){animation-delay:.78s}
.article-card:nth-child(3){animation-delay:.86s}
.article-card:hover { transform:translateY(-4px); box-shadow: var(--shadow-lg); }

.article-img {
  height:140px; display:flex; align-items:center; justify-content:center;
  font-size:3rem;
}
.article-img.bg-green  { background:linear-gradient(135deg, #064e3b, #10b981); }
.article-img.bg-orange { background:linear-gradient(135deg, #92400e, #f59e0b); }
.article-img.bg-blue   { background:linear-gradient(135deg, #1e3a5f, #38bdf8); }

.article-body { padding:18px; }
.article-tag {
  display:inline-block; font-size:.7rem; text-transform:uppercase; letter-spacing:.08em;
  font-weight:600; padding:3px 10px; border-radius:12px; margin-bottom:8px;
}
.article-tag.green  { background:rgba(16,185,129,.15); color:var(--emerald); }
.article-tag.orange { background:rgba(245,158,11,.15); color:var(--amber); }
.article-tag.blue   { background:rgba(56,189,248,.15); color:var(--sky); }

.article-body h3 { font-family:'Playfair Display',serif; font-size:1.05rem; font-weight:700; margin-bottom:8px; line-height:1.35; }
.article-body p  { font-size:.82rem; color:var(--text-secondary); line-height:1.6; }
.article-body .read-more { display:inline-block; margin-top:10px; font-size:.78rem; color:var(--emerald); font-weight:600; }

/* ============ KEYFRAMES ============ */
@keyframes fadeDown {
  from { opacity:0; transform:translateY(-28px); }
  to   { opacity:1; transform:translateY(0);     }
}
@keyframes fadeUp {
  from { opacity:0; transform:translateY(24px); }
  to   { opacity:1; transform:translateY(0);    }
}
@keyframes cardPop {
  0%   { opacity:0; transform:scale(0.92) translateY(16px); }
  100% { opacity:1; transform:scale(1)    translateY(0);    }
}
@keyframes rowSlide {
  from { opacity:0; transform:translateX(-12px); }
  to   { opacity:1; transform:translateX(0);     }
}
@keyframes pulse {
  0%,100% { transform:scale(1); opacity:1; }
  50%     { transform:scale(1.35); opacity:.6; }
}
@keyframes badgePop {
  0%   { opacity:0; transform:scale(0.8); }
  100% { opacity:1; transform:scale(1);   }
}
@keyframes shake {
  0%,100% { transform:translateX(0);   }
  25%     { transform:translateX(-6px); }
  75%     { transform:translateX(6px);  }
}
@keyframes countUp {
  from { opacity:0; transform:translateY(8px); }
  to   { opacity:1; transform:translateY(0);   }
}
@keyframes shimmerPass {
  0%   { transform:translateX(-100%); }
  100% { transform:translateX(100%);  }
}
`;

/* ============================================================
   URL DU BACKEND – change ici si vous déployez ailleurs
   ============================================================ */
const API_URL = "http://localhost:3001/purchases";

/* ============================================================
   ARTICLES
   ============================================================ */
const ARTICLES = [
  {
    emoji:"🥦", bgClass:"bg-green", tag:"Conseils", tagClass:"green",
    title:"Comment réduire le gaspillage alimentaire à la maison ?",
    excerpt:"Chaque année, un tiers des aliments achetés finit à la poubelle. Apprendre à bien planifier ses courses est la première étape vers un mode de vie plus durable et économique."
  },
  {
    emoji:"💰", bgClass:"bg-orange", tag:"Économies", tagClass:"orange",
    title:"5 stratégies pour faire des économies sur vos courses",
    excerpt:"Entre les listes bien organisées, les promotions ciblées et les achats en saison, il existe des moyens simples pour maîtriser votre budget alimentaire sans sacrifier la qualité."
  },
  {
    emoji:"📊", bgClass:"bg-blue", tag:"Analyse", tagClass:"blue",
    title:"Suivez vos habitudes alimentaires avec les données",
    excerpt:"Les applications de gestion des courses permettent de visualiser vos tendances de consommation. Connaître quels produits vous achetez le plus vous aide à ajuster votre alimentation."
  }
];

/* ============================================================
   COMPOSANTS UTILITAIRES
   ============================================================ */

function StyleInjector() {
  const injected = useRef(false);
  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const tag = document.createElement("style");
    tag.textContent = CSS;
    document.head.appendChild(tag);
  }, []);
  return null;
}

function AnimatedNumber({ value, prefix="", suffix="", decimals=2 }) {
  const [display, setDisplay] = useState(0);
  const animRef = useRef(null);
  const prevRef = useRef(0);

  useEffect(() => {
    cancelAnimationFrame(animRef.current);
    const start = performance.now();
    const duration = 1000;
    const from = prevRef.current;
    const to = value;
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (to - from) * eased);
      if (progress < 1) animRef.current = requestAnimationFrame(animate);
      else prevRef.current = to;
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [value]);

  return (
    <span style={{ display:"inline-block" }}>
      {prefix}{Number(display).toFixed(decimals)}{suffix}
    </span>
  );
}

function FreqBar({ label, current, max }) {
  const pct = max > 0 ? (current / max) * 100 : 0;
  const barRef = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = pct + "%";
    }, 150);
    return () => clearTimeout(t);
  }, [pct]);
  return (
    <div className="freq-bar-wrap">
      <div className="freq-bar-label">
        <span>{label}</span>
        <span>{current} fois</span>
      </div>
      <div className="freq-bar-bg">
        <div className="freq-bar-fill" ref={barRef} />
      </div>
    </div>
  );
}

/* ============================================================
   LOGIQUE DE FILTRAGE PAR PÉRIODE
   ============================================================ */
function getFilterStart(period) {
  const now = new Date();
  if (period === "week") {
    // lundi de cette semaine
    const day = now.getDay(); // 0=dim, 1=lun ...
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now.setDate(diff));
    monday.setHours(0,0,0,0);
    return monday;
  }
  if (period === "month") {
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }
  return null; // "all" → pas de filtre
}

/* ============================================================
   APP PRINCIPALE
   ============================================================ */
export default function App() {
  const [purchases, setPurchases] = useState([]);
  const [name, setName]           = useState("");
  const [price, setPrice]         = useState("");
  const [date, setDate]           = useState(new Date().toISOString().slice(0,10));
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(true);

  /* ---- état du filtre ---- */
  const [filterPeriod, setFilterPeriod] = useState("all");

  /* ---- chargement initial depuis le backend ---- */
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => { setPurchases(data); setLoading(false); })
      .catch(() => { setError("Impossible de contacter le serveur."); setLoading(false); });
  }, []);

  /* ---- validation & ajout via API ---- */
  const handleAdd = async () => {
    setError("");
    if (!name.trim())                  return setError("Le nom du produit est obligatoire.");
    if (!price || Number(price) <= 0)  return setError("Le prix doit être un nombre positif.");
    if (!date)                         return setError("La date est obligatoire.");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), price: parseFloat(Number(price).toFixed(2)), date })
      });
      if (!res.ok) {
        const err = await res.json();
        return setError(err.message || "Erreur lors de l'ajout.");
      }
      const created = await res.json();
      setPurchases(prev => [...prev, created]);
      setName("");
      setPrice("");
      setDate(new Date().toISOString().slice(0,10));
    } catch {
      setError("Erreur réseau.");
    }
  };

  /* ---- suppression via API ---- */
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPurchases(prev => prev.filter(p => p.id !== id));
      }
    } catch {
      setError("Erreur lors de la suppression.");
    }
  };

  /* ---- tri par date DESC ---- */
  const sorted = [...purchases].sort((a, b) => new Date(b.date) - new Date(a.date));

  /* ---- filtrage selon la période choisie ---- */
  const filtered = (() => {
    if (filterPeriod === "all") return sorted;
    const start = getFilterStart(filterPeriod);
    return sorted.filter(p => new Date(p.date + "T00:00:00") >= start);
  })();

  /* ---- nombre par période (badges sur les boutons) ---- */
  const countWeek  = sorted.filter(p => new Date(p.date+"T00:00:00") >= getFilterStart("week")).length;
  const countMonth = sorted.filter(p => new Date(p.date+"T00:00:00") >= getFilterStart("month")).length;

  /* ---- bilan sur les données FILTRÉES ---- */
  const total = filtered.reduce((s, p) => s + p.price, 0);
  const avg   = filtered.length ? total / filtered.length : 0;

  /* ---- top produit sur les données FILTRÉES ---- */
  const freq = {};
  filtered.forEach(p => {
    const key = p.name.toLowerCase().trim();
    freq[key] = freq[key] || { name: p.name, count: 0 };
    freq[key].count++;
  });
  const sorted_freq = Object.values(freq).sort((a,b) => b.count - a.count);
  const topProduct  = sorted_freq[0] || null;
  const maxCount    = topProduct ? topProduct.count : 1;
  const uniqueCount = Object.keys(freq).length;

  const fmtDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("fr-FR", { day:"2-digit", month:"short", year:"numeric" });
  };

  /* ---- si on attend encore la réponse du serveur ---- */
  if (loading) {
    return (
      <>
        <StyleInjector />
        <div className="bg-mesh" />
        <div style={{ textAlign:"center", padding:"120px 24px", color:"var(--text-muted)", fontFamily:"Poppins,sans-serif" }}>
          <div style={{ fontSize:"2.5rem", marginBottom:16 }}>🛒</div>
          <p>Chargement des données...</p>
        </div>
      </>
    );
  }
  return (
    <>
      <StyleInjector />
      <div className="bg-mesh" />

      <div className="app-wrapper">

        {/* ===== HEADER ===== */}
        <header className="header">
          <h1>🛒 Ma Liste de Courses</h1>
          <p>Gérez, suivez et analysez vos achats alimentaires en un coup d'œil</p>
        </header>

        {/* ===== STAT CARDS ===== */}
        <div className="stats-row">
          <div className="stat-card accent-emerald">
            <span className="stat-icon">💵</span>
            <div className="stat-label">Total dépensé</div>
            <div className="stat-value" style={{ color:"var(--emerald)" }}>
              <AnimatedNumber value={total} suffix=" €" decimals={2} />
            </div>
          </div>
          <div className="stat-card accent-coral">
            <span className="stat-icon">🛍️</span>
            <div className="stat-label">Achats effectués</div>
            <div className="stat-value" style={{ color:"var(--coral-light)" }}>
              <AnimatedNumber value={filtered.length} decimals={0} />
            </div>
          </div>
          <div className="stat-card accent-amber">
            <span className="stat-icon">📦</span>
            <div className="stat-label">Produits uniques</div>
            <div className="stat-value" style={{ color:"var(--amber)" }}>
              <AnimatedNumber value={uniqueCount} decimals={0} />
            </div>
          </div>
          <div className="stat-card accent-sky">
            <span className="stat-icon">📈</span>
            <div className="stat-label">Moy. par achat</div>
            <div className="stat-value" style={{ color:"var(--sky)" }}>
              <AnimatedNumber value={avg} suffix=" €" decimals={2} />
            </div>
          </div>
        </div>

        {/* ===== FORMULAIRE D'AJOUT ===== */}
        <div className="form-card">
          <div className="section-title">
            <span className="dot" style={{"--dot-color":"var(--emerald)"}} />
            Ajouter un achat
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Nom du produit</label>
              <input type="text" placeholder="ex: Riz Basmati" value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAdd()} />
            </div>
            <div className="form-group" style={{ maxWidth:140 }}>
              <label>Prix (€)</label>
              <input type="number" min="0.01" step="0.01" placeholder="0.00" value={price}
                onChange={e => setPrice(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAdd()} />
            </div>
            <div className="form-group" style={{ maxWidth:170 }}>
              <label>Date</label>
              <input type="date" value={date}
                onChange={e => setDate(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAdd()} />
            </div>
            <button className="btn-add" onClick={handleAdd}>+ Ajouter</button>
          </div>
          {error && <div className="form-error">{error}</div>}
        </div>

        {/* ===== DEUX COLONNES ===== */}
        <div className="two-col">

          {/* --- Historique + filtres --- */}
          <div className="history-card">
            <div className="section-title" style={{ padding:"22px 24px 0" }}>
              <span className="dot" style={{"--dot-color":"var(--sky)"}} />
              Historique des achats
            </div>

            {/* BARRE DE FILTRES */}
            <div className="filter-bar">
              <span className="filter-label">Période :</span>
              <button className={"filter-btn" + (filterPeriod==="all" ? " active" : "")}
                onClick={() => setFilterPeriod("all")}>
                Tout <span className="filter-count">{sorted.length}</span>
              </button>
              <button className={"filter-btn" + (filterPeriod==="month" ? " active" : "")}
                onClick={() => setFilterPeriod("month")}>
                Ce mois <span className="filter-count">{countMonth}</span>
              </button>
              <button className={"filter-btn" + (filterPeriod==="week" ? " active" : "")}
                onClick={() => setFilterPeriod("week")}>
                Cette semaine <span className="filter-count">{countWeek}</span>
              </button>
            </div>

            <table className="history-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Prix</th>
                  <th>Date</th>
                  <th style={{ width:40 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={4} className="empty-msg">Aucun achat pour cette période 🛒</td></tr>
                ) : (
                  filtered.map((p, i) => (
                    <tr key={p.id} style={{ animationDelay: i * 0.04 + "s" }}>
                      <td className="col-name">{p.name}</td>
                      <td className="col-price">{p.price.toFixed(2)} €</td>
                      <td className="col-date">{fmtDate(p.date)}</td>
                      <td>
                        <button className="col-del" onClick={() => handleDelete(p.id)} title="Supprimer">🗑</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* --- Panneau droit --- */}
          <div className="right-panel">
            {/* Top Produit */}
            <div className="top-product-card">
              <div className="section-title">
                <span className="dot" style={{"--dot-color":"var(--coral)"}} />
                Top Produit
              </div>
              {topProduct ? (
                <>
                  <div className="top-badge">🏆 Produit le plus acheté</div>
                  <div className="top-product-name">{topProduct.name}</div>
                  <div className="top-product-count">Acheté <strong>{topProduct.count} fois</strong></div>
                  <div style={{ marginTop:18 }}>
                    {sorted_freq.slice(0, 3).map((item, i) => (
                      <FreqBar key={i} label={item.name} current={item.count} max={maxCount} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="empty-msg">Pas encore de données</div>
              )}
            </div>

            {/* Bilan */}
            <div className="bilan-card">
              <div className="section-title">
                <span className="dot" style={{"--dot-color":"var(--emerald)"}} />
                Bilan Financier
              </div>
              <div className="bilan-sub">Montant total des dépenses</div>
              <div className="bilan-amount">
                <AnimatedNumber value={total} suffix=" €" decimals={2} />
              </div>
              <div className="bilan-avg">
                <span>Moyenne par achat</span>
                <span><AnimatedNumber value={avg} suffix=" €" decimals={2} /></span>
              </div>
            </div>
          </div>
        </div>

        {/* ===== ARTICLES ===== */}
        <div className="articles-section">
          <div className="section-title">
            <span className="dot" style={{"--dot-color":"var(--violet)"}} />
            Articles & Conseils
          </div>
          <div className="articles-grid">
            {ARTICLES.map((a, i) => (
              <div className="article-card" key={i}>
                <div className={"article-img " + a.bgClass}>{a.emoji}</div>
                <div className="article-body">
                  <span className={"article-tag " + a.tagClass}>{a.tag}</span>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="read-more">Lire la suite →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}