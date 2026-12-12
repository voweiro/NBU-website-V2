'use client';

import { useRouter } from 'next/navigation';
import { useCreateOfficerMutation } from '@/store/services/officersService';
import OfficerForm from '@/components/admin/forms/OfficerForm';

export default function CreateOfficerPage() {
  const router = useRouter();
  const [createOfficer, { isLoading }] = useCreateOfficerMutation();

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      await createOfficer(data).unwrap();
      router.push('/admin/dashboard/officers');
    } catch {
      alert('Failed to create officer profile');
    }
  };

  return (
    <div className="space-y-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Add principal officer</h1>
        <p className="text-sm text-slate-400">Initialize a new principal officer record</p>
      </div>
      <OfficerForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
