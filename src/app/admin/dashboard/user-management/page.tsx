'use client';

import { useRef, useState, type FormEvent } from 'react';
import { type Invitation, postInvitation, useWebsiteInvitationsQuery, useWebsiteRole } from '@/store/services/websiteInvitations';

const field = 'mt-1 block w-full rounded-lg border border-slate-400 px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-red-600';
const button = 'min-h-11 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700';
const dates = new Intl.DateTimeFormat('en-NG', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Lagos' });
const statusLabels = { PENDING: 'Pending', ACCEPTED: 'Accepted', REVOKED: 'Revoked', EXPIRED: 'Expired' };

export default function UserManagementPage() {
  const { token, role, isFetching, isError, refetch } = useWebsiteRole();
  const allowed = role === 'SUPER_ADMIN' && Boolean(token);
  const list = useWebsiteInvitationsQuery(token ?? '', { skip: !allowed, refetchOnMountOrArgChange: true });
  const [selected, setSelected] = useState<Invitation | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const lock = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>, revoke?: Invitation) {
    event.preventDefault();
    if (!allowed || !token || lock.current) return;
    const form = event.currentTarget;
    const input = new FormData(form);
    const password = form.elements.namedItem('currentPassword') as HTMLInputElement;
    const currentPassword = password.value;
    password.value = '';
    lock.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      if (revoke) {
        await postInvitation('/admin/invitations/' + encodeURIComponent(revoke.id) + '/revoke', { currentPassword }, token);
        setSelected(null);
        setNotice('Invitation revoked.');
      } else {
        await postInvitation('/admin/invitations', {
          name: String(input.get('name') ?? '').trim(),
          title: String(input.get('title') ?? '').trim(),
          email: String(input.get('email') ?? '').trim(),
          currentPassword,
        }, token);
        form.reset();
        setNotice('Invitation sent.');
      }
      void list.refetch();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not complete the request.');
      void list.refetch();
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return <section className="mx-auto max-w-5xl space-y-6 text-slate-950">
    <header>
      <p className="font-semibold text-red-700">Administration</p>
      <h1 className="text-3xl font-bold">User Management</h1>
      <p className="mt-1 text-slate-600">Manage Super Admin invitations for the university website.</p>
    </header>
    {!allowed ? <div className="rounded-xl border bg-white p-5" role="status">
      {isFetching ? 'Checking your access…' : isError ? <>
        Could not verify your access. <button type="button" className="underline" onClick={() => void refetch()}>Try again</button>
      </> : 'Only a Super Admin can manage invitations.'}
    </div> : <>
      {notice && <p className="rounded-lg bg-green-50 p-3 text-green-900" role="status">{notice}</p>}
      {error && <p className="rounded-lg bg-red-50 p-3 text-red-900" role="alert">{error}</p>}
      <form className="space-y-4 rounded-xl border bg-white p-4 sm:p-6" onSubmit={submitEvent => void submit(submitEvent)}>
        <h2 className="text-xl font-bold">Invite Super Admin</h2>
        <p className="text-sm text-slate-600">The recipient gets a link to set their own password. It can be used once and expires in seven working days.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Full name <input className={field} name="name" autoComplete="off" maxLength={120} required /></label>
          <label className="text-sm font-semibold">Job title <input className={field} name="title" autoComplete="off" maxLength={120} required /></label>
          <label className="text-sm font-semibold">Work email <input className={field} name="email" type="email" autoComplete="off" maxLength={254} required /></label>
          <label className="text-sm font-semibold">Your current password <input className={field} name="currentPassword" type="password" autoComplete="current-password" required /></label>
        </div>
        <button className={button} disabled={busy || Boolean(selected)}>Send invitation</button>
      </form>
      <section className="space-y-4 rounded-xl border bg-white p-4 sm:p-6" aria-labelledby="invites-heading">
        <h2 id="invites-heading" className="text-xl font-bold">Invitations</h2>
        {list.isError ? <p role="alert">Could not load invitations. <button type="button" className="underline" onClick={() => void list.refetch()}>Try again</button></p>
          : list.isLoading ? <p role="status">Loading invitations…</p>
          : !list.currentData?.invitations.length ? <p>No invitations yet.</p>
          : <ul className="divide-y divide-slate-200">{list.currentData.invitations.map(invite =>
            <li key={invite.id} className="space-y-3 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 break-words">
                  <p className="font-semibold">{invite.name} <span className="font-normal text-slate-600">· {invite.title}</span></p>
                  <p className="text-sm text-slate-700">{invite.email}</p>
                  <p className="text-sm text-slate-600">{statusLabels[invite.status]} · Expires {dates.format(new Date(invite.expiresAt))} (Nigeria time)</p>
                </div>
                {invite.status === 'PENDING' && <button type="button" disabled={busy || Boolean(selected)} className="min-h-11 rounded-lg border px-3 py-2 font-medium hover:bg-slate-50"
                  onClick={() => { setError(''); setSelected(invite); }} aria-label={'Revoke invitation for ' + invite.email}>Revoke</button>}
              </div>
              {selected?.id === invite.id && <form className="space-y-3 rounded-lg bg-slate-50 p-4" onSubmit={event => void submit(event, invite)}>
                <p>Revoke the invitation for <strong>{invite.email}</strong>? Their link will stop working.</p>
                <label className="block text-sm font-semibold">Your current password <input className={field} name="currentPassword" type="password" autoComplete="current-password" required /></label>
                <div className="flex flex-wrap gap-3">
                  <button className={button} disabled={busy}>Revoke invitation</button>
                  <button type="button" disabled={busy} onClick={() => setSelected(null)} className="min-h-11 rounded-lg border px-4">Cancel</button>
                </div>
              </form>}
            </li>)}
          </ul>}
      </section>
    </>}
  </section>;
}
