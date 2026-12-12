import { apiSlice } from '../apiSlice';

export type ApplicationStatus = 'SUBMITTED' | 'REVIEWING' | 'APPROVED' | 'REJECTED';
export type WorkArrangement = 'ONSITE' | 'REMOTE' | 'HYBRID';

export interface JobPost {
  id: string;
  title: string;
  slug: string;
  department?: string | null;
  location?: string | null;
  employmentType?: string | null;
  workArrangement: WorkArrangement;
  summary: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  requirements: string[];
  benefits: string[];
  closingDate?: string | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: { applications: number };
  applications?: JobApplication[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  job?: Pick<JobPost, 'id' | 'title' | 'slug' | 'department'>;
  fullName: string;
  email: string;
  phone?: string | null;
  currentRole?: string | null;
  yearsOfExperience?: string | null;
  portfolioUrl?: string | null;
  linkedInUrl?: string | null;
  resumeUrl?: string | null;
  submissionIp?: string | null;
  submissionUserAgent?: string | null;
  coverLetter: string;
  status: ApplicationStatus;
  isSaved: boolean;
  adminNotes?: string | null;
  interviewLink?: string | null;
  nextStepInstructions?: string | null;
  decidedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type JobInput = Omit<Partial<JobPost>, 'id' | 'createdAt' | 'updatedAt' | '_count' | 'applications'>;
export type ApplicationInput = Pick<JobApplication, 'fullName' | 'email' | 'phone' | 'currentRole' | 'yearsOfExperience' | 'portfolioUrl' | 'linkedInUrl' | 'coverLetter'>;

export const jobsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getJobs: builder.query<JobPost[], void>({
      query: () => '/jobs',
      providesTags: ['Jobs'],
    }),
    getJobBySlug: builder.query<JobPost, string>({
      query: (slug) => '/jobs/' + slug,
      providesTags: ['Jobs'],
    }),
    getAllJobs: builder.query<JobPost[], void>({
      query: () => '/jobs/admin/all',
      providesTags: ['Jobs'],
    }),
    getJobById: builder.query<JobPost, string>({
      query: (id) => '/jobs/admin/' + id,
      providesTags: (result, error, id) => [{ type: 'Jobs', id }],
    }),
    createJob: builder.mutation<JobPost, JobInput>({
      query: (body) => ({ url: '/jobs', method: 'POST', body }),
      invalidatesTags: ['Jobs'],
    }),
    updateJob: builder.mutation<JobPost, { id: string } & JobInput>({
      query: ({ id, ...body }) => ({ url: '/jobs/' + id, method: 'PUT', body }),
      invalidatesTags: ['Jobs'],
    }),
    deleteJob: builder.mutation<void, string>({
      query: (id) => ({ url: '/jobs/' + id, method: 'DELETE' }),
      invalidatesTags: ['Jobs', 'JobApplications'],
    }),
    applyForJob: builder.mutation<{ application: JobApplication; mail?: { applicant?: { sent?: boolean } } }, { jobId: string; body: ApplicationInput | FormData }>({
      query: ({ jobId, body }) => ({ url: '/jobs/' + jobId + '/apply', method: 'POST', body }),
      invalidatesTags: ['JobApplications'],
    }),
    getJobApplications: builder.query<JobApplication[], void>({
      query: () => '/jobs/admin/applications',
      providesTags: ['JobApplications'],
    }),
    getJobApplicationById: builder.query<JobApplication, string>({
      query: (id) => '/jobs/admin/applications/' + id,
      providesTags: (result, error, id) => [{ type: 'JobApplications', id }],
    }),
    updateJobApplicationStatus: builder.mutation<{ application: JobApplication; mail: { sent: boolean; reason?: string } }, { id: string; status: ApplicationStatus; adminNotes?: string; interviewLink?: string; nextStepInstructions?: string; sendEmail?: boolean }>({
      query: ({ id, ...body }) => ({ url: '/jobs/admin/applications/' + id + '/status', method: 'PUT', body }),
      invalidatesTags: ['JobApplications'],
    }),
    setJobApplicationSaved: builder.mutation<JobApplication, { id: string; saved: boolean }>({
      query: ({ id, saved }) => ({ url: '/jobs/admin/applications/' + id + '/save', method: 'PATCH', body: { saved } }),
      invalidatesTags: ['JobApplications'],
    }),
  }),
});

export const {
  useGetJobsQuery,
  useGetJobBySlugQuery,
  useGetAllJobsQuery,
  useGetJobByIdQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useApplyForJobMutation,
  useGetJobApplicationsQuery,
  useGetJobApplicationByIdQuery,
  useUpdateJobApplicationStatusMutation,
  useSetJobApplicationSavedMutation,
} = jobsApi;


