'use client';

import AdminDataState from '@/components/admin/AdminDataState';

import { useParams, useRouter } from 'next/navigation';
import JobForm from '@/components/admin/forms/JobForm';
import { useGetJobByIdQuery, useUpdateJobMutation } from '@/store/services/jobsService';
import type { JobInput } from '@/store/services/jobsService';

export default function EditJobPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { data: job, isLoading, isError, refetch } = useGetJobByIdQuery(id, { skip: !id });
  const [updateJob, { isLoading: saving }] = useUpdateJobMutation();

  const handleSubmit = async (input: JobInput) => {
    await updateJob({ id, ...input }).unwrap();
    router.push('/admin/dashboard/jobs');
  };

  if (isLoading) return <AdminDataState loading title="Loading job posting…" />;
  if (isError || !job) return <AdminDataState title="Couldn’t load this job posting" detail="It may have been removed or the connection may have dropped." onRetry={() => { void refetch(); }} />;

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
