'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useAppSelector } from '@/store/hooks';
import { useDeleteWebsiteJobApplicationMutation, websiteSecurityError } from '@/store/services/websiteSecurityService';

export default function DeleteJobApplicationButton({ id }: { id: string }) {
  const role = useAppSelector(s => s.auth.user?.role);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState('');
  const [remove, { isLoading }] = useDeleteWebsiteJobApplicationMutation();
  if (role && role !== 'ADMIN') return null;

  async function confirmDelete() {
    if (isLoading) return;
    setIssue('');
    try {
      await remove(id).unwrap();
      router.replace('/admin/dashboard/jobs');
    } catch (error) { setIssue(websiteSecurityError(error, 'Could not delete the application.')); }
  }

  return <div className="border-t border-slate-200 pt-4">
    <Button type="button" variant="outline" className="w-full text-red-700" onClick={() => { setIssue(''); setOpen(true); }}>
      <Trash2 className="mr-2 h-4 w-4" aria-hidden />Delete application
    </Button>
    <Dialog open={open} onOpenChange={next => { if (!isLoading) setOpen(next); }}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle>Permanently delete this application?</DialogTitle>
        <DialogDescription>This removes the application and its uploaded CV from the website. You can’t undo this in the dashboard.</DialogDescription>
        {issue && <p className="text-sm text-red-700" role="alert">{issue}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" disabled={isLoading} onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="button" variant="destructive" disabled={isLoading} onClick={confirmDelete}>{isLoading ? 'Deleting…' : 'Permanently delete'}</Button>
        </div>
      </DialogContent>
    </Dialog>
  </div>;
}
