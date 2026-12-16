'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { postInvitation } from '@/store/services/websiteInvitations';

const field = 'mt-1 block w-full rounded-lg border border-slate-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-red-600';

export default function AcceptInvitationPage() {
  const initialized = useRef(false);
  const token = useRef('');
  const pending = useRef(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const value = new URLSearchParams(location.hash.slice(1)).get('token') ?? '';
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    if (!value || value.length > 256) {
      setError('This invitation link is missing or invalid. Open the link from your invitation email.');
      return;
    }
    token.current = value;
    setReady(true);
  }, []);

  async function accept(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token.current || pending.current || done) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const password = String(values.get('password') ?? '');
    setError('');
    if ([...password].length < 15 || new TextEncoder().encode(password).length > 72) {
      setError('Use at least 15 characters. Long phrases with simple letters fit best within the password limit.');
      return;
    }
    if (password !== values.get('confirm')) {
      setError('The passwords don’t match.');
      return;
    }
    pending.current = true;
    setBusy(true);
    form.reset();
    try {
      await postInvitation('/admin/invitations/accept', { token: token.current, password });
      token.current = '';
      setReady(false);
      setDone(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not accept the invitation.');
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return <main className="mx-auto max-w-lg px-4 py-12 sm:py-20">
    <section className="space-y-5 rounded-2xl border bg-white p-5 text-slate-950 shadow-sm sm:p-8">
      <header>
        <p className="text-sm font-semibold text-red-700">NBU Website Admin</p>
        <h1 className="mt-1 text-2xl font-bold">Accept your invitation</h1>
      </header>
      {error && <p className="rounded-lg bg-red-50 p-3 text-red-900" role="alert">{error}</p>}
      {done ? <div className="space-y-4">
        <p role="status">Your Super Admin account is ready.</p>
        <Link href="/admin/login" className="font-semibold text-red-700 underline">Sign in to Website Admin</Link>
      </div> : ready ? <form className="space-y-4" onSubmit={accept} aria-busy={busy}>
        <p id="password-hint" className="text-sm text-slate-600">Set a new password with at least 15 characters.</p>
        <label className="block text-sm font-semibold">New password <input type="password" className={field} name="password" autoComplete="new-password" aria-describedby="password-hint" minLength={15} required /></label>
        <label className="block text-sm font-semibold">Confirm new password <input type="password" className={field} name="confirm" autoComplete="new-password" minLength={15} required /></label>
        <button disabled={busy} className="min-h-11 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
          {busy ? 'Accepting…' : 'Accept invitation'}
        </button>
      </form> : !error && <p role="status">Checking your invitation link…</p>}
    </section>
  </main>;
}
