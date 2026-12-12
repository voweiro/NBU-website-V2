'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/authSlice';
import { apiSlice } from '@/store/apiSlice';

const inputStyle = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 focus:border-red-700 focus:outline-none focus:ring-1 focus:ring-red-700';

export default function ChangePasswordPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector(state => state.auth);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function signOut() {
    router.replace('/admin/login');
    dispatch(logout());
    dispatch(apiSlice.util.resetApiState());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError('');
    if (!token) { signOut(); return; }
    const form = event.currentTarget;
    const fields = new FormData(form);
    const currentPassword = String(fields.get('currentPassword') ?? '');
    const newPassword = String(fields.get('newPassword') ?? '');
    const confirmation = String(fields.get('confirmation') ?? '');
    if (newPassword !== confirmation) { setError('The new passwords do not match.'); return; }
    if ([...newPassword].length < 15 || new TextEncoder().encode(newPassword).length > 72) {
      setError('Use at least 15 characters and at most 72 UTF-8 bytes.');
      return;
    }
    const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
    if (!api) { setError('The website API is not configured. Contact ICT.'); return; }
    setBusy(true);
    try {
      const result = await fetch(api + '/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ currentPassword, newPassword }),
        cache: 'no-store',
      });
      if (result.status === 401) { signOut(); return; }
      if (result.status === 204) { form.reset(); signOut(); return; }
      const payload = await result.json().catch(() => null);
      setError(typeof payload?.error === 'string' ? payload.error : 'Could not change your password. Please try again.');
    } catch {
      setError('Could not reach the website API. Please try again.');
    } finally { setBusy(false); }
  }

  if (user && user.role !== 'ADMIN') return <p className="text-sm text-slate-700">This page is for website administrators only.</p>;

  return (
    <section className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <KeyRound className="mb-4 h-6 w-6 text-red-700" aria-hidden />
        <h1 className="text-2xl font-semibold text-slate-950">Change password</h1>
        <p className="mt-2 text-sm text-slate-600">This only changes your public website admin password. After saving, sign in again with your new password.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-slate-800">Current password
            <input name="currentPassword" type="password" autoComplete="current-password" required className={inputStyle} />
          </label>
          <label className="block text-sm font-medium text-slate-800">New password
            <input name="newPassword" type="password" autoComplete="new-password" aria-describedby="password-hint" required className={inputStyle} />
          </label>
          <p id="password-hint" className="text-xs text-slate-600">Use at least 15 characters. A unique passphrase works well.</p>
          <label className="block text-sm font-medium text-slate-800">Confirm new password
            <input name="confirmation" type="password" autoComplete="new-password" required className={inputStyle} />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60">
            {busy ? 'Changing password…' : 'Change password'}
          </button>
        </form>
      </div>
    </section>
  );
}
