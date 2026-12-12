'use client';

import { useRouter, useParams } from 'next/navigation';
import { useGetOfficerByIdQuery, useUpdateOfficerMutation } from '@/store/services/officersService';
import OfficerForm from '@/components/admin/forms/OfficerForm';
import { Loader2 } from 'lucide-react';

export default function EditOfficerPage() {
  const router = useRouter();
  const { id } = useParams();
  const { data: officer, isLoading: loading } = useGetOfficerByIdQuery(id as string);
  const [updateOfficer, { isLoading: updating }] = useUpdateOfficerMutation();

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      await updateOfficer({ id: id as string, ...data }).unwrap();
      router.push('/admin/dashboard/officers');
    } catch {
      alert('Failed to update officer profile');
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-brand-red" />
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">Loading profile...</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Edit Profile</h1>
        <p className="text-sm text-slate-400">Modify the professional record of {officer?.name}</p>
      </div>
      <OfficerForm initialData={officer} onSubmit={handleSubmit} isLoading={updating} />
    </div>
  );
}
