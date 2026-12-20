'use client';

import { useState, useEffect } from 'react';

interface Commission {
  id: number;
  clientName: string;
  type: string;
  price: number;
  status: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

function ArtistBackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Subtle sketchbook dot-grid texture */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Soft pastel studio glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-rose-200/45 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-sky-200/45 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-amber-200/35 blur-3xl" />

      {/* Left Side: Artist Palette & Pen Tool Bezier */}
      <div className="hidden xl:flex flex-col gap-6 fixed left-8 top-24 w-48 opacity-90">
        {/* Painter Palette Card */}
        <div className="bg-white/80 backdrop-blur-sm border border-rose-200/80 rounded-2xl p-4 shadow-sm -rotate-3">
          <svg viewBox="0 0 180 95" className="w-full h-auto">
            <path
              d="M32 48 C25 22, 65 8, 108 14 C148 19, 165 44, 152 66 C141 84, 114 82, 102 72 C92 64, 82 70, 74 78 C58 90, 38 72, 32 48 Z"
              fill="#FFFBF5"
              stroke="#FDA4AF"
              strokeWidth="2.5"
            />
            <circle cx="128" cy="56" r="8" fill="#FFE4E6" stroke="#FDA4AF" strokeWidth="2" />
            <circle cx="55" cy="40" r="8.5" fill="#FB7185" />
            <circle cx="78" cy="28" r="8.5" fill="#FBBF24" />
            <circle cx="106" cy="27" r="8.5" fill="#34D399" />
            <circle cx="132" cy="36" r="8.5" fill="#38BDF8" />
            <circle cx="62" cy="61" r="7.5" fill="#A78BFA" />
          </svg>
        </div>

        {/* Pen Tool / Bezier Curve Card */}
        <div className="bg-white/80 backdrop-blur-sm border border-amber-200/80 rounded-2xl p-4 shadow-sm rotate-2">
          <svg viewBox="0 0 180 75" className="w-full h-auto">
            <path
              d="M15 58 C 55 10, 115 68, 165 18"
              fill="none"
              stroke="#6366F1"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <line x1="15" y1="58" x2="55" y2="10" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="165" y1="18" x2="115" y2="68" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="55" cy="10" r="4" fill="#F59E0B" />
            <circle cx="115" cy="68" r="4" fill="#F59E0B" />
            <rect x="11" y="54" width="8" height="8" rx="1.5" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
            <rect x="161" y="14" width="8" height="8" rx="1.5" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Right Side: Color Swatches & Stylus / Brush */}
      <div className="hidden xl:flex flex-col gap-6 fixed right-8 top-28 w-48 opacity-90">
        {/* Swatch Card */}
        <div className="bg-white/80 backdrop-blur-sm border border-sky-200/80 rounded-2xl p-4 shadow-sm rotate-3">
          <div className="grid grid-cols-4 gap-2">
            <div className="h-9 rounded-lg bg-rose-400 shadow-xs" />
            <div className="h-9 rounded-lg bg-amber-300 shadow-xs" />
            <div className="h-9 rounded-lg bg-emerald-400 shadow-xs" />
            <div className="h-9 rounded-lg bg-indigo-400 shadow-xs" />
          </div>
          <div className="grid grid-cols-4 gap-2 mt-2">
            <div className="h-5 rounded-md bg-rose-200" />
            <div className="h-5 rounded-md bg-amber-100" />
            <div className="h-5 rounded-md bg-emerald-200" />
            <div className="h-5 rounded-md bg-indigo-200" />
          </div>
        </div>

        {/* Digital Stylus / Brush Illustration */}
        <div className="bg-white/80 backdrop-blur-sm border border-indigo-200/80 rounded-2xl p-4 shadow-sm -rotate-2">
          <svg viewBox="0 0 180 80" className="w-full h-auto">
            <g transform="rotate(-18 90 40)">
              <rect x="28" y="33" width="96" height="14" rx="7" fill="#6366F1" />
              <rect x="44" y="33" width="14" height="14" fill="#A5B4FC" />
              <polygon points="124,33 148,40 124,47" fill="#E2E8F0" />
              <polygon points="141,38 152,40 141,42" fill="#0F172A" />
            </g>
            <path d="M26 22 L29 14 L32 22 L40 25 L32 28 L29 36 L26 28 L18 25 Z" fill="#FBBF24" />
            <path d="M150 56 L152 51 L154 56 L159 58 L154 60 L152 65 L150 60 L145 58 Z" fill="#FB7185" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [clientName, setClientName] = useState('');
  const [type, setType] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('Queue');

  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [isDraftReady, setIsDraftReady] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('accessToken');
    if (savedToken) {
      setToken(savedToken);
      fetchCommissions(savedToken);
    }
  }, []);

  const fetchCommissions = async (authToken: string) => {
    try {
      const res = await fetch(`${API_URL}/commissions`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      setCommissions(data);
    } catch {
      setMessage('Gagal mengambil data commission');
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const endpoint = isRegister ? '/auth/register' : '/auth/login';
    const body = isRegister ? { name, email, password } : { email, password };

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || 'Terjadi kesalahan');
        return;
      }

      if (isRegister) {
        setMessage('Registrasi berhasil! Silakan login.');
        setIsRegister(false);
        setPassword('');
      } else {
        localStorage.setItem('accessToken', data.accessToken);
        setToken(data.accessToken);
        fetchCommissions(data.accessToken);
      }
    } catch {
      setMessage('Tidak dapat terhubung ke server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setToken(null);
    setCommissions([]);
  };

  const handleGenerateDraft = async () => {
    if (!token || !aiInput.trim()) return;

    setAiLoading(true);
    setAiError('');
    setIsDraftReady(false);

    try {
      const res = await fetch(`${API_URL}/ai/parse-commission`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: aiInput }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errMsg = Array.isArray(data.message)
          ? data.message[0]
          : data.message;
        setAiError(errMsg || 'Gagal memproses teks dengan AI.');
        return;
      }

      setClientName(data.clientName);
      setType(data.type);
      setPrice(String(data.price));
      setStatus(data.status);
      setIsDraftReady(true);
    } catch {
      setAiError('Tidak dapat terhubung ke server AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleAddCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const res = await fetch(`${API_URL}/commissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          clientName,
          type,
          price: Number(price),
          status,
        }),
      });

      if (res.ok) {
        setClientName('');
        setType('');
        setPrice('');
        setStatus('Queue');
        setAiInput('');
        setIsDraftReady(false);
        fetchCommissions(token);
      }
    } catch {
      setMessage('Gagal menambah data');
    }
  };

  const handleUpdateStatus = async (id: number, newStatus: string) => {
    if (!token) return;

    try {
      const res = await fetch(`${API_URL}/commissions/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        fetchCommissions(token);
      }
    } catch {
      setMessage('Gagal mengubah status');
    }
  };

  const handleDelete = async (id: number) => {
    if (!token) return;

    try {
      const res = await fetch(`${API_URL}/commissions/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        fetchCommissions(token);
      }
    } catch {
      setMessage('Gagal menghapus data');
    }
  };

  const statusBadgeStyle: Record<string, string> = {
    Queue: 'bg-slate-100 text-slate-700 border-slate-200',
    Sketch: 'bg-amber-50 text-amber-700 border-amber-200',
    Rendering: 'bg-sky-50 text-sky-700 border-sky-200',
    Done: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  if (!token) {
    return (
      <div className="relative min-h-screen bg-gradient-to-br from-rose-50/80 via-amber-50/40 to-sky-50/90 text-slate-900 flex items-center justify-center p-4">
        <ArtistBackgroundDecor />
        <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-8 shadow-md">
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold tracking-wide mb-3">
              Commission Workspace
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Commission Queue Tracker</h1>
            <p className="text-sm text-slate-500 mt-1">
              {isRegister ? 'Buat akun baru untuk mulai mencatat antrean' : 'Masuk ke akunmu untuk mengelola antrean'}
            </p>
          </div>

          {message && (
            <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
              {message}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xs transition cursor-pointer"
            >
              {isRegister ? 'Register' : 'Login'}
            </button>
          </form>

          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage('');
            }}
            className="w-full mt-5 text-sm text-indigo-600 hover:text-indigo-700 font-medium hover:underline cursor-pointer"
          >
            {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun? Register'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-50/80 via-amber-50/40 to-sky-50/90 text-slate-900 py-8 px-4 sm:px-6">
      <ArtistBackgroundDecor />
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Commission Queue Tracker</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Kelola antrean ilustrasi dan ekstrak pesanan otomatis dengan AI
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="self-start sm:self-auto px-4 py-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 text-sm font-semibold transition cursor-pointer"
          >
            Logout
          </button>
        </div>

        <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-5 mb-6 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-indigo-900">
              AI Smart Draft (Tempel Pesan Klien)
            </h2>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
              Gemini AI
            </span>
          </div>
          <textarea
            rows={3}
            placeholder="Contoh: Halo kak, aku Raka mau pesen ilustrasi half body ya, budget sekitar 250000, masukin antrean dulu"
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            className="w-full p-3 rounded-xl bg-white border border-indigo-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition mb-3"
          />
          {aiError && (
            <div className="mb-3 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
              {aiError}
            </div>
          )}
          <button
            type="button"
            onClick={handleGenerateDraft}
            disabled={aiLoading || !aiInput.trim()}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            {aiLoading ? 'Memproses dengan AI...' : 'Isi Form dengan AI'}
          </button>
        </div>

        <form
          onSubmit={handleAddCommission}
          className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {isDraftReady && (
            <div className="md:col-span-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
              Draf diisi oleh AI. Periksa kembali datanya sebelum menekan tombol Tambah Antrean.
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Nama Klien</label>
            <input
              type="text"
              placeholder="Nama Klien"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Jenis Ilustrasi</label>
            <input
              type="text"
              placeholder="Jenis (misal: Half Body)"
              required
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Harga (Rp)</label>
            <input
              type="number"
              placeholder="Harga (Rp)"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
            >
              <option value="Queue">Queue</option>
              <option value="Sketch">Sketch</option>
              <option value="Rendering">Rendering</option>
              <option value="Done">Done</option>
            </select>
          </div>
          <button
            type="submit"
            className="md:col-span-2 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xs transition cursor-pointer mt-1"
          >
            Tambah Antrean
          </button>
        </form>

        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wider">
              Daftar Antrean ({commissions.length})
            </h2>
          </div>

          {commissions.length === 0 ? (
            <div className="border border-dashed border-slate-300 rounded-2xl p-8 text-center text-slate-500">
              Belum ada antrean commission.
            </div>
          ) : (
            commissions.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-semibold text-base text-slate-900">{item.clientName}</h2>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                        statusBadgeStyle[item.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    {item.type} — <span className="font-medium text-slate-700">Rp {item.price.toLocaleString('id-ID')}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="Queue">Queue</option>
                    <option value="Sketch">Sketch</option>
                    <option value="Rendering">Rendering</option>
                    <option value="Done">Done</option>
                  </select>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 text-sm font-medium transition cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}