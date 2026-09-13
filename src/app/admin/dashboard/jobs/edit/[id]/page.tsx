'use client';

import { useParams, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import JobForm from '@/components/admin/forms/JobForm';
import { useGetJobByIdQuery, useUpdateJobMutation } from '@/store/services/jobsService';
import type { JobInput } from '@/store/services/jobsService';

export default function EditJobPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { data: job, isLoading } = useGetJobByIdQuery(id, { skip: !id });
  const [updateJob, { isLoading: saving }] = useUpdateJobMutation();

  const handleSubmit = async (input: JobInput) => {
    await updateJob({ id, ...input }).unwrap();
    router.push('/admin/dashboard/jobs');
  };

  if (isLoading || !job) {
    return <div className="flex justify-center py-24"><Loader2 className="w-10 h-10 animate-spin text-red-600" /></div>;
  }

  return (
    <JobForm
      title="Edit Job Post"
      subtitle="Update vacancy details and publishing status"
      submitLabel="Save Job"
      job={job}
      isLoading={saving}
      onSubmit={handleSubmit}
    />
  );
}
