import './App.css'

import { useState, useEffect, useCallback } from "react";

const API_BASE = "https://news-app-neon-five.vercel.app/api/news";
const CATEGORY_COLORS = {
  Government: { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6" },
  Technology: { bg: "#F0FDF4", text: "#15803D", dot: "#22C55E" },
  Health: { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  Economy: { bg: "#FDF4FF", text: "#7E22CE", dot: "#A855F7" },
  Sports: { bg: "#FFF1F2", text: "#BE123C", dot: "#F43F5E" },
  Education: { bg: "#FFFBEB", text: "#B45309", dot: "#F59E0B" },
  World: { bg: "#F0F9FF", text: "#0369A1", dot: "#0EA5E9" },
  default: { bg: "#F8FAFC", text: "#475569", dot: "#94A3B8" },
};

function getCategoryStyle(cat) {
  return CATEGORY_COLORS[cat] || CATEGORY_COLORS.default;
}

const EMPTY_FORM = { title: "", description: "", imageUrl: "", category: "" };

// ─── API helpers ────────────────────────────────────────────────────────────
async function apiFetch(path = "", options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ─── Sub-components ─────────────────────────────────────────────────────────
function CategoryBadge({ category }) {
  const s = getCategoryStyle(category);
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600,
      background: s.bg, color: s.text, letterSpacing: "0.02em",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      {category}
    </span>
  );
}

function NewsCard({ article, onEdit, onDelete }) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <article style={{
      background: "#fff",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 1px 3px rgba(0,0,0,.07), 0 4px 16px rgba(0,0,0,.05)",
      display: "flex",
      flexDirection: "column",
      transition: "box-shadow .2s",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,.12)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,.07), 0 4px 16px rgba(0,0,0,.05)"}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 196, background: "#F1F5F9", overflow: "hidden" }}>
        {article.imageUrl && !imgErr ? (
          <img
            src={article.imageUrl}
            alt={article.title}
            onError={() => setImgErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}
        <div style={{ position: "absolute", top: 12, left: 12 }}>
          <CategoryBadge category={article.category} />
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "20px 20px 16px", flexGrow: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <h2 style={{
          margin: 0, fontSize: 16, fontWeight: 700, color: "#0F172A", lineHeight: 1.45,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden"
        }}>
          {article.title}
        </h2>
        <p style={{
          margin: 0, fontSize: 13.5, color: "#64748B", lineHeight: 1.6,
          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", flexGrow: 1
        }}>
          {article.description}
        </p>
      </div>

      {/* Actions */}
      <div style={{ padding: "0 20px 16px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button onClick={() => onEdit(article)} style={btnStyle("#F1F5F9", "#334155")}>
          <PenIcon /> Edit
        </button>
        <button onClick={() => onDelete(article)} style={btnStyle("#FEF2F2", "#DC2626")}>
          <TrashIcon /> Delete
        </button>
      </div>
    </article>
  );
}

function btnStyle(bg, color) {
  return {
    display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 13px",
    border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600,
    background: bg, color,
  };
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const close = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(15,23,42,.45)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 20, width: "100%", maxWidth: 520,
        boxShadow: "0 20px 60px rgba(0,0,0,.2)", overflow: "hidden",
      }}>
        <div style={{ padding: "22px 28px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#0F172A" }}>{title}</h2>
          <button onClick={onClose} style={{
            background: "#F1F5F9", border: "none", borderRadius: 8,
            width: 34, height: 34, cursor: "pointer", display: "grid", placeItems: "center"
          }}>
            <CloseIcon />
          </button>
        </div>
        <div style={{ padding: "20px 28px 28px" }}>{children}</div>
      </div>
    </div>
  );
}

function NewsForm({ initial, categories, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = e => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {[
        { label: "Title", key: "title", type: "text", required: true },
        { label: "Image URL", key: "imageUrl", type: "url" },
      ].map(({ label, key, type, required }) => (
        <label key={key} style={labelStyle}>
          <span style={labelTextStyle}>{label}{required && <span style={{ color: "#EF4444" }}> *</span>}</span>
          <input
            type={type}
            value={form[key]}
            onChange={e => set(key, e.target.value)}
            required={required}
            style={inputStyle}
            placeholder={label}
          />
        </label>
      ))}

      <label style={labelStyle}>
        <span style={labelTextStyle}>Category<span style={{ color: "#EF4444" }}> *</span></span>
        <select value={form.category} onChange={e => set("category", e.target.value)} required style={inputStyle}>
          <option value="">Select category</option>
          {(categories.length ? categories : Object.keys(CATEGORY_COLORS).filter(c => c !== "default"))
            .map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <label style={labelStyle}>
        <span style={labelTextStyle}>Description<span style={{ color: "#EF4444" }}> *</span></span>
        <textarea
          value={form.description}
          onChange={e => set("description", e.target.value)}
          required rows={4}
          style={{ ...inputStyle, resize: "vertical", minHeight: 90 }}
          placeholder="Brief description of the article..."
        />
      </label>

      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 4 }}>
        <button type="button" onClick={onCancel} style={{ ...btnStyle("#F1F5F9", "#334155"), padding: "10px 18px" }}>
          Cancel
        </button>
        <button type="submit" disabled={loading}
          style={{ ...btnStyle("#1D4ED8", "#fff"), padding: "10px 22px", opacity: loading ? 0.7 : 1 }}>
          {loading ? "Saving…" : "Save Article"}
        </button>
      </div>
    </form>
  );
}

const labelStyle = { display: "flex", flexDirection: "column", gap: 6 };
const labelTextStyle = { fontSize: 13, fontWeight: 600, color: "#374151" };
const inputStyle = {
  padding: "10px 13px", border: "1.5px solid #E2E8F0", borderRadius: 10,
  fontSize: 14, color: "#0F172A", outline: "none", background: "#FAFAFA",
  fontFamily: "inherit", width: "100%", boxSizing: "border-box",
};

function ConfirmModal({ article, onConfirm, onCancel, loading }) {
  return (
    <Modal title="Delete Article" onClose={onCancel}>
      <p style={{ margin: "0 0 8px", color: "#475569", lineHeight: 1.6 }}>
        Are you sure you want to delete
      </p>
      <p style={{ margin: "0 0 24px", fontWeight: 700, color: "#0F172A" }}>"{article.title}"?</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button onClick={onCancel} style={{ ...btnStyle("#F1F5F9", "#334155"), padding: "10px 18px" }}>Cancel</button>
        <button onClick={onConfirm} disabled={loading}
          style={{ ...btnStyle("#DC2626", "#fff"), padding: "10px 22px", opacity: loading ? 0.7 : 1 }}>
          {loading ? "Deleting…" : "Delete"}
        </button>
      </div>
    </Modal>
  );
}

// ─── Tiny SVG icons ──────────────────────────────────────────────────────────
const PenIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z" />
  </svg>
);
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
  </svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);



// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Modal state
  const [modal, setModal] = useState(null); // null | "create" | "edit" | "delete"
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchNews = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const data = await apiFetch();
      setNews(Array.isArray(data) ? data : data.news ?? data.data ?? []);
    } catch (e) {
      setError("Couldn't load articles. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await apiFetch("/categories");
      setCategories(Array.isArray(data) ? data : data.categories ?? []);
    } catch { /* silent */ }
  }, []);

  useEffect(() => { fetchNews(); fetchCategories(); }, [fetchNews, fetchCategories]);

  // CRUD
  const handleCreate = async (form) => {
    setSaving(true);
    try {
      const created = await apiFetch("", { method: "POST", body: JSON.stringify(form) });
      setNews(n => [created, ...n]);
      setModal(null);
    } catch { alert("Failed to create article."); }
    finally { setSaving(false); }
  };

  const handleUpdate = async (form) => {
    setSaving(true);
    try {
      const updated = await apiFetch(`/${selected._id ?? selected.id}`, { method: "PUT", body: JSON.stringify(form) });
      setNews(n => n.map(a => (a._id ?? a.id) === (selected._id ?? selected.id) ? updated : a));
      setModal(null);
    } catch { alert("Failed to update article."); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      await apiFetch(`/${selected._id ?? selected.id}`, { method: "DELETE" });
      setNews(n => n.filter(a => (a._id ?? a.id) !== (selected._id ?? selected.id)));
      setModal(null);
    } catch { alert("Failed to delete article."); }
    finally { setSaving(false); }
  };

  const openEdit = (article) => { setSelected(article); setModal("edit"); };
  const openDelete = (article) => { setSelected(article); setModal("delete"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  // Filter
  const allCategories = ["All", ...new Set([
    ...categories,
    ...news.map(n => n.category).filter(Boolean),
  ])];

  const filtered = news.filter(a => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch = !q || a.title?.toLowerCase().includes(q) || a.description?.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>

      {/* Header */}
      <header style={{
        background: "#fff", borderBottom: "1px solid #E2E8F0",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between", height: 64
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, background: "#1D4ED8", borderRadius: 8,
              display: "grid", placeItems: "center"
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
                <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a4 4 0 0 1-4 4Z" />
                <path d="M18 14H12" /><path d="M15 10H12" /><path d="M12 18H12" />
              </svg>
            </div>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>NewsDesk</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}>
                <SearchIcon />
              </span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search articles…"
                style={{ ...inputStyle, paddingLeft: 36, width: 220, background: "#F8FAFC" }}
              />
            </div>
            <button onClick={() => setModal("create")} style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              padding: "9px 18px", background: "#1D4ED8", color: "#fff",
              border: "none", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer",
            }}>
              <PlusIcon /> New Article
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>

        {/* Category filter pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
          {allCategories.map(cat => {
            const active = activeCategory === cat;
            return (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: "7px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600,
                border: active ? "none" : "1.5px solid #E2E8F0",
                background: active ? "#1D4ED8" : "#fff",
                color: active ? "#fff" : "#475569",
                cursor: "pointer", transition: "all .15s",
              }}>
                {cat}
              </button>
            );
          })}
        </div>

        {/* Stats bar */}
        <div style={{ marginBottom: 24, color: "#64748B", fontSize: 14 }}>
          {!loading && !error && (
            <span>{filtered.length} article{filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "All" && ` in ${activeCategory}`}
              {search && ` matching "${search}"`}
            </span>
          )}
        </div>

        {/* Content states */}
        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{
                borderRadius: 16, overflow: "hidden", background: "#fff",
                boxShadow: "0 1px 3px rgba(0,0,0,.07)"
              }}>
                <div style={{
                  height: 196, background: "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)",
                  backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite"
                }} />
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                  {[80, 55, 100, 70].map((w, j) => (
                    <div key={j} style={{
                      height: 12, borderRadius: 6, width: `${w}%`,
                      background: "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)",
                      backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite"
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div style={{ textAlign: "center", padding: "80px 16px" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>⚠️</div>
            <p style={{ color: "#EF4444", fontWeight: 600, marginBottom: 12 }}>{error}</p>
            <button onClick={fetchNews} style={{ ...btnStyle("#1D4ED8", "#fff"), padding: "10px 22px" }}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 16px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
            <p style={{ color: "#94A3B8", fontWeight: 600, fontSize: 16 }}>No articles found</p>
            <p style={{ color: "#CBD5E1", fontSize: 14, marginTop: 4 }}>
              {search ? `Try a different search term` : `Create your first article to get started`}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {filtered.map(article => (
              <NewsCard
                key={article._id ?? article.id}
                article={article}
                onEdit={openEdit}
                onDelete={openDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      {modal === "create" && (
        <Modal title="New Article" onClose={closeModal}>
          <NewsForm categories={categories} onSubmit={handleCreate} onCancel={closeModal} loading={saving} />
        </Modal>
      )}

      {modal === "edit" && selected && (
        <Modal title="Edit Article" onClose={closeModal}>
          <NewsForm initial={selected} categories={categories} onSubmit={handleUpdate} onCancel={closeModal} loading={saving} />
        </Modal>
      )}

      {modal === "delete" && selected && (
        <ConfirmModal article={selected} onConfirm={handleDelete} onCancel={closeModal} loading={saving} />
      )}

      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0 }
          100% { background-position: -200% 0 }
        }
        * { box-sizing: border-box; }
        input:focus, select:focus, textarea:focus {
          border-color: #3B82F6 !important;
          outline: 2px solid rgba(59,130,246,.2) !important;
          background: #fff !important;
        }
      `}</style>
    </div>
  );
}
