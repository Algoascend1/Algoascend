// import type { FormEvent, useState } from 'react';
import { Link, useNavigate } from 
'react-router-dom';
import axios from 'axios';

import { useState } from 'react';
import type { FormEvent } from 'react';

import { API_URL } from '../config/api';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setMessage('');
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token');
    if (!token) return setError('This reset link is invalid or incomplete.');
    window.history.replaceState(null, '', window.location.pathname);
    if (password.length < 8) return setError('Use a password with at least 8 characters.');
    if (password !== confirmPassword) return setError('The passwords do not match.');

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/auth/reset-password`, { token, newPassword: password });
      setMessage('Password updated. Redirecting you to sign in…');
      window.setTimeout(() => navigate('/login'), 1600);
    } catch (err: unknown) {
      setError(axios.isAxiosError(err) ? (err.response?.data?.error || 'Unable to reset password.') : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-900 flex items-center justify-center p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-3xl bg-zinc-100 p-8 text-zinc-900 shadow-2xl">
        <h1 className="text-center text-3xl font-bold">Choose a new password</h1>
        {error && <p role="alert" className="rounded-xl bg-red-100 p-3 text-center text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-xl bg-green-100 p-3 text-center text-green-700">{message}</p>}
        <label className="block text-sm font-medium">New password
          <input className="mt-2 w-full rounded-xl border border-zinc-300 bg-white p-3" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label className="block text-sm font-medium">Confirm password
          <input className="mt-2 w-full rounded-xl border border-zinc-300 bg-white p-3" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </label>
        <button disabled={loading} className="w-full rounded-xl bg-blue-600 p-3 font-bold text-white disabled:opacity-50">{loading ? 'Updating…' : 'Update password'}</button>
        <p className="text-center text-sm"><Link to="/login" className="text-blue-700 underline">Back to login</Link></p>
      </form>
    </main>
  );
}
