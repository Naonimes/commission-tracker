'use client';

import { useState, useEffect } from 'react';

interface Commission {
  id: number;
  clientName: string;
  type: string;
  price: number;
  status: string;
}

const API_URL = 'http://localhost:3000';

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

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-1">Commission Queue Tracker</h1>
          <p className="text-sm text-slate-400 text-center mb-6">
            {isRegister ? 'Buat akun baru' : 'Masuk ke akunmu'}
          </p>

          {message && (
            <div className="mb-4 p-3 rounded bg-slate-800 text-amber-300 text-sm">
              {message}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-sm mb-1">Nama</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 rounded bg-slate-800 border border-slate-700"
                />
              </div>
            )}
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 rounded bg-slate-800 border border-slate-700"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 rounded bg-slate-800 border border-slate-700"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded bg-indigo-600 hover:bg-indigo-500 font-semibold"
            >
              {isRegister ? 'Register' : 'Login'}
            </button>
          </form>

          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage('');
            }}
            className="w-full mt-4 text-sm text-indigo-400 hover:underline"
          >
            {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun? Register'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Commission Queue Tracker</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded bg-rose-600 hover:bg-rose-500 text-sm font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="bg-slate-900 border border-indigo-500/40 rounded-xl p-5 mb-6">
          <h2 className="font-semibold text-indigo-300 mb-2">
            AI Smart Draft (Tempel Pesan Klien)
          </h2>
          <textarea
            rows={3}
            placeholder="Contoh: Halo kak, aku Raka mau pesen ilustrasi half body ya, budget sekitar 250000, masukin antrean dulu"
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-sm mb-3"
          />
          {aiError && (
            <div className="mb-3 p-3 rounded bg-rose-950/60 border border-rose-700 text-rose-300 text-sm">
              {aiError}
            </div>
          )}
          <button
            type="button"
            onClick={handleGenerateDraft}
            disabled={aiLoading || !aiInput.trim()}
            className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-semibold"
          >
            {aiLoading ? 'Memproses dengan AI...' : 'Isi Form dengan AI'}
          </button>
        </div>

        <form
          onSubmit={handleAddCommission}
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {isDraftReady && (
            <div className="md:col-span-2 p-3 rounded bg-amber-950/50 border border-amber-600/50 text-amber-300 text-sm">
              Draf diisi oleh AI. Periksa kembali datanya sebelum menekan tombol Tambah Antrean.
            </div>
          )}
          <input
            type="text"
            placeholder="Nama Klien"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="p-2 rounded bg-slate-800 border border-slate-700"
          />
          <input
            type="text"
            placeholder="Jenis (misal: Half Body)"
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="p-2 rounded bg-slate-800 border border-slate-700"
          />
          <input
            type="number"
            placeholder="Harga (Rp)"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="p-2 rounded bg-slate-800 border border-slate-700"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="p-2 rounded bg-slate-800 border border-slate-700"
          >
            <option value="Queue">Queue</option>
            <option value="Sketch">Sketch</option>
            <option value="Rendering">Rendering</option>
            <option value="Done">Done</option>
          </select>
          <button
            type="submit"
            className="md:col-span-2 py-2 rounded bg-indigo-600 hover:bg-indigo-500 font-semibold"
          >
            Tambah Antrean
          </button>
        </form>

        <div className="space-y-3">
          {commissions.length === 0 ? (
            <p className="text-slate-400 text-center">Belum ada antrean commission.</p>
          ) : (
            commissions.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h2 className="font-semibold text-lg">{item.clientName}</h2>
                  <p className="text-sm text-slate-400">
                    {item.type} — Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                    className="p-1.5 rounded bg-slate-800 border border-slate-700 text-sm"
                  >
                    <option value="Queue">Queue</option>
                    <option value="Sketch">Sketch</option>
                    <option value="Rendering">Rendering</option>
                    <option value="Done">Done</option>
                  </select>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1.5 rounded bg-rose-600/20 text-rose-400 hover:bg-rose-600/30 text-sm"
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