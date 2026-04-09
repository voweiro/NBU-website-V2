import { apiSlice } from '../apiSlice';

export interface Faculty {
  id: string;
  name: string;
  description?: string;
  image?: string;
  departments?: Department[];
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  facultyId: string;
  faculty?: Faculty;
  programs?: Program[];
  createdAt: string;
  updatedAt: string;
}

export interface ProgramType {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  id: string;
  name: string;
  description?: string;
  departmentId: string;
  department?: Department;
  programTypeId: string;
  programType?: ProgramType;
  createdAt: string;
  updatedAt: string;
}

export interface NonAcademicUnit {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export type CalendarCategory = "ACADEMIC" | "HOLIDAY" | "EXAM" | "SOCIAL" | "ADMINISTRATIVE";

export interface CalendarEvent {
  id: string;
  date: string;
  event: string;
  category: CalendarCategory;
  semesterId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Semester {
  id: string;
  name: string;
  sessionId: string;
  events?: CalendarEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface AcademicSession {
  id: string;
  name: string;
  isActive: boolean;
  semesters?: Semester[];
  createdAt: string;
  updatedAt: string;
}

export const academicsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Faculties
    getFaculties: builder.query<Faculty[], void>({
      query: () => '/faculties',
      providesTags: ['Academics'],
    }),
    createFaculty: builder.mutation<Faculty, Partial<Faculty>>({
      query: (body) => ({ url: '/faculties', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateFaculty: builder.mutation<Faculty, { id: string } & Partial<Faculty>>({
      query: ({ id, ...body }) => ({ url: `/faculties/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteFaculty: builder.mutation<void, string>({
      query: (id) => ({ url: `/faculties/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Departments
    getDepartments: builder.query<Department[], void>({
      query: () => '/departments',
      providesTags: ['Academics'],
    }),
    createDepartment: builder.mutation<Department, Partial<Department>>({
      query: (body) => ({ url: '/departments', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateDepartment: builder.mutation<Department, { id: string } & Partial<Department>>({
      query: ({ id, ...body }) => ({ url: `/departments/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteDepartment: builder.mutation<void, string>({
      query: (id) => ({ url: `/departments/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Program Types
    getProgramTypes: builder.query<ProgramType[], void>({
      query: () => '/program-types',
      providesTags: ['Academics'],
    }),
    createProgramType: builder.mutation<ProgramType, Partial<ProgramType>>({
      query: (body) => ({ url: '/program-types', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateProgramType: builder.mutation<ProgramType, { id: string } & Partial<ProgramType>>({
      query: ({ id, ...body }) => ({ url: `/program-types/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteProgramType: builder.mutation<void, string>({
      query: (id) => ({ url: `/program-types/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Programs
    getPrograms: builder.query<Program[], void>({
      query: () => '/programs',
      providesTags: ['Academics'],
    }),
    createProgram: builder.mutation<Program, Partial<Program>>({
      query: (body) => ({ url: '/programs', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateProgram: builder.mutation<Program, { id: string } & Partial<Program>>({
      query: ({ id, ...body }) => ({ url: `/programs/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteProgram: builder.mutation<void, string>({
      query: (id) => ({ url: `/programs/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Non-Academic Units
    getNonAcademicUnits: builder.query<NonAcademicUnit[], void>({
      query: () => '/non-academic-units',
      providesTags: ['Academics'],
    }),
    createNonAcademicUnit: builder.mutation<NonAcademicUnit, Partial<NonAcademicUnit>>({
      query: (body) => ({ url: '/non-academic-units', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateNonAcademicUnit: builder.mutation<NonAcademicUnit, { id: string } & Partial<NonAcademicUnit>>({
      query: ({ id, ...body }) => ({ url: `/non-academic-units/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteNonAcademicUnit: builder.mutation<void, string>({
      query: (id) => ({ url: `/non-academic-units/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Academic Sessions & Calendar
    getSessions: builder.query<AcademicSession[], void>({
      query: () => '/academic-sessions',
      providesTags: ['Academics'],
    }),
    getActiveSession: builder.query<AcademicSession, void>({
      query: () => '/academic-sessions/active',
      providesTags: ['Academics'],
    }),
    createSession: builder.mutation<AcademicSession, Partial<AcademicSession>>({
      query: (body) => ({ url: '/academic-sessions', method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateSession: builder.mutation<AcademicSession, { id: string } & Partial<AcademicSession>>({
      query: ({ id, ...body }) => ({ url: `/academic-sessions/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteSession: builder.mutation<void, string>({
      query: (id) => ({ url: `/academic-sessions/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Semesters
    createSemester: builder.mutation<Semester, { sessionId: string; name: string }>({
      query: ({ sessionId, ...body }) => ({ url: `/academic-sessions/${sessionId}/semesters`, method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateSemester: builder.mutation<Semester, { id: string; name: string }>({
      query: ({ id, ...body }) => ({ url: `/academic-sessions/semesters/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteSemester: builder.mutation<void, string>({
      query: (id) => ({ url: `/academic-sessions/semesters/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),

    // Events
    createEvent: builder.mutation<CalendarEvent, { semesterId: string } & Partial<CalendarEvent>>({
      query: ({ semesterId, ...body }) => ({ url: `/academic-sessions/semesters/${semesterId}/events`, method: 'POST', body }),
      invalidatesTags: ['Academics'],
    }),
    updateEvent: builder.mutation<CalendarEvent, { id: string } & Partial<CalendarEvent>>({
      query: ({ id, ...body }) => ({ url: `/academic-sessions/events/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Academics'],
    }),
    deleteEvent: builder.mutation<void, string>({
      query: (id) => ({ url: `/academic-sessions/events/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Academics'],
    }),
  }),
});

export const {
  useGetFacultiesQuery,
  useCreateFacultyMutation,
  useUpdateFacultyMutation,
  useDeleteFacultyMutation,
  useGetDepartmentsQuery,
  useCreateDepartmentMutation,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
  useGetProgramTypesQuery,
  useCreateProgramTypeMutation,
  useUpdateProgramTypeMutation,
  useDeleteProgramTypeMutation,
  useGetProgramsQuery,
  useCreateProgramMutation,
  useUpdateProgramMutation,
  useDeleteProgramMutation,
  useGetNonAcademicUnitsQuery,
  useCreateNonAcademicUnitMutation,
  useUpdateNonAcademicUnitMutation,
  useDeleteNonAcademicUnitMutation,
  useGetSessionsQuery,
  useGetActiveSessionQuery,
  useCreateSessionMutation,
  useUpdateSessionMutation,
  useDeleteSessionMutation,
  useCreateSemesterMutation,
  useUpdateSemesterMutation,
  useDeleteSemesterMutation,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
} = academicsApi;
