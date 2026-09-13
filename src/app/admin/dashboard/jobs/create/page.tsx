'use client';

import { useRouter } from 'next/navigation';
import JobForm from '@/components/admin/forms/JobForm';
import { useCreateJobMutation } from '@/store/services/jobsService';
import type { JobInput } from '@/store/services/jobsService';

export default function CreateJobPage() {
  const router = useRouter();
  const [createJob, { isLoading }] = useCreateJobMutation();

  const handleSubmit = async (input: JobInput) => {
    await createJob(input).unwrap();
    router.push('/admin/dashboard/jobs');
  };

  return (
    <JobForm
      title="Create Job Post"
      subtitle="Publish a vacancy and collect applications"
      submitLabel="Create Job"
      isLoading={isLoading}
      onSubmit={handleSubmit}
    />
  );
}
