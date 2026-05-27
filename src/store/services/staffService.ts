import { apiSlice } from '../apiSlice';

export interface StaffMember {
  id: string;
  name: string;
  position: string;
  image?: string;
  bio?: string;
  type: 'ACADEMIC' | 'NON_ACADEMIC';
  faculty?: string;
  department?: string;
  unit?: string;
  facultyId?: string;
  departmentId?: string;
  unitId?: string;
  facultyRel?: { id: string; name: string };
  departmentRel?: { id: string; name: string };
  unitRel?: { id: string; name: string };
  order: number;
  personalInfo?: {
    dob?: string;
    gender?: string;
    address?: string;
    phone?: string;
    contactEmail?: string;
    nationality?: string;
    maritalStatus?: string;
  };
  professionalInfo?: {
    employeeId?: string;
    hireDate?: string;
    employmentType?: string;
    status?: string;
    experience?: string;
  };
  academicInfo?: {
    highestDegree?: string;
    almaMater?: string;
    qualifications?: {
      degree: string;
      institution: string;
      year: string;
    }[];
    researchInterests?: string[];
    publications?: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface StaffQuery {
  type?: 'ACADEMIC' | 'NON_ACADEMIC';
  faculty?: string;
  department?: string;
  unit?: string;
  facultyId?: string;
  departmentId?: string;
  unitId?: string;
}

export type StaffSubmissionPayload = Partial<StaffMember> & {
  inviteToken: string;
};

export const staffApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getStaff: builder.query<StaffMember[], StaffQuery>({
      query: (params) => {
        const searchParams = new URLSearchParams(params as Record<string, string>);
        return `/staff?${searchParams.toString()}`;
      },
      providesTags: ['Staff'],
    }),
    getStaffById: builder.query<StaffMember, string>({
      query: (id) => `/staff/${id}`,
      providesTags: ['Staff'],
    }),
    createStaff: builder.mutation<StaffMember, Partial<StaffMember>>({
      query: (body) => ({ url: '/staff', method: 'POST', body }),
      invalidatesTags: ['Staff'],
    }),
    submitStaffProfile: builder.mutation<StaffMember, StaffSubmissionPayload>({
      query: (body) => ({ url: '/staff/submit', method: 'POST', body }),
      invalidatesTags: ['Staff'],
    }),
    updateStaff: builder.mutation<StaffMember, { id: string } & Partial<StaffMember>>({
      query: ({ id, ...body }) => ({ url: `/staff/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Staff'],
    }),
    deleteStaff: builder.mutation<void, string>({
      query: (id) => ({ url: `/staff/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Staff'],
    }),
  }),
});

export const {
  useGetStaffQuery,
  useGetStaffByIdQuery,
  useCreateStaffMutation,
  useSubmitStaffProfileMutation,
  useUpdateStaffMutation,
  useDeleteStaffMutation,
} = staffApi;
