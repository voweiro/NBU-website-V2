'use client';
import { useState, type FormEvent } from 'react';
import { useAddWebsiteBlockedIpMutation, useGetWebsiteBlockedIpsQuery, useRemoveWebsiteBlockedIpMutation, websiteSecurityError } from '@/store/services/websiteSecurityService';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminDataState from '@/components/admin/AdminDataState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function WebsiteSecurityPage() {
  const { data, isLoading, isError, error, refetch } = useGetWebsiteBlockedIpsQuery();
  const [add, { isLoading: adding }] = useAddWebsiteBlockedIpMutation();
  const [remove, { isLoading: removing }] = useRemoveWebsiteBlockedIpMutation();
  const [ip, setIp] = useState('');
  const [reason, setReason] = useState('');
  const [issue, setIssue] = useState('');
  const [message, setMessage] = useState('');

  async function addBlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (adding) return;
    setIssue(''); setMessage('');
    try {
      await add({ ip: ip.trim(), reason: reason.trim() }).unwrap();
      setIp(''); setReason('');
      setMessage('Address added to the block list.');
    } catch (error) { setIssue(websiteSecurityError(error, 'Could not add that address.')); }
  }

  async function removeBlock(id: string) {
    if (removing) return;
    setIssue(''); setMessage('');
    try {
      await remove(id).unwrap();
      setMessage('Address removed from the block list.');
    } catch (error) { setIssue(websiteSecurityError(error, 'Could not remove that address.')); }
  }

  return <section className="mx-auto max-w-5xl space-y-5">
    <AdminPageHeader title="Website security" description="Manage exact IP addresses blocked from public website pages and job submissions. An IP may be shared or change over time." />
    {isLoading ? <AdminDataState loading title="Loading blocked addresses…" /> : isError || !data ?
      <AdminDataState title="Couldn’t open website security" detail={websiteSecurityError(error, 'This page needs an active website administrator account.')} onRetry={() => { void refetch(); }} /> : <>
      {!data.enabled && <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">IP blocking is not enabled. Adding an address here won’t block it yet.</p>}
      <form onSubmit={addBlock} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Add an IP address</h2>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:items-end">
          <div className="space-y-1.5"><Label htmlFor="blocked-ip">IP address</Label><Input id="blocked-ip" value={ip} onChange={e => setIp(e.target.value)} required maxLength={45} /></div>
          <div className="space-y-1.5"><Label htmlFor="block-reason">Reason</Label><Input id="block-reason" value={reason} onChange={e => setReason(e.target.value)} required minLength={5} maxLength={200} /></div>
          <Button type="submit" disabled={adding} className="bg-red-700 text-white hover:bg-red-800">{adding ? 'Adding…' : 'Add to block list'}</Button>
        </div>
      </form>
      {issue && <p role="alert" className="text-sm text-red-700">{issue}</p>}
      {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Blocked addresses</h2>
        {data.entries.length === 0 && <AdminDataState title="No blocked IP addresses" />}
        {data.entries.map(entry => <div key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="min-w-0"><p className="break-all font-mono text-sm font-semibold">{entry.ip}</p><p className="break-words text-sm text-slate-600">{entry.reason}</p></div>
          <Button type="button" variant="outline" disabled={removing} onClick={() => removeBlock(entry.id)} aria-label={'Remove block for ' + entry.ip}>Remove block</Button>
        </div>)}
      </div>
    </>}
  </section>;
}
