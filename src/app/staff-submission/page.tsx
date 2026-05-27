'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Plus, Send, Trash2, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useGetDepartmentsQuery, useGetFacultiesQuery, useGetNonAcademicUnitsQuery } from '@/store/services/academicsService';
import { useSubmitStaffProfileMutation } from '@/store/services/staffService';

type StaffType = 'ACADEMIC' | 'NON_ACADEMIC';

type Qualification = {
  degree: string;
  institution: string;
  year: string;
};

type SubmissionErrorResponse = {
  data?: {
    error?: string;
    details?: Record<string, string>;
  };
};

const emptyQualification: Qualification = {
  degree: '',
  institution: '',
  year: '',
};

export default function StaffSubmissionPage() {
  const { data: faculties = [] } = useGetFacultiesQuery();
  const { data: departments = [] } = useGetDepartmentsQuery();
  const { data: units = [] } = useGetNonAcademicUnitsQuery();
  const [submitStaffProfile, { isLoading }] = useSubmitStaffProfileMutation();

  const [submittedName, setSubmittedName] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    inviteToken: '',
    name: '',
    position: '',
    image: '',
    bio: '',
    type: 'ACADEMIC' as StaffType,
    facultyId: '',
    departmentId: '',
    unitId: '',
    personalInfo: {
      phone: '',
      contactEmail: '',
      nationality: '',
    },
    professionalInfo: {
      employeeId: '',
      hireDate: '',
      employmentType: 'FULL_TIME',
      experience: '',
    },
    academicInfo: {
      highestDegree: '',
      almaMater: '',
      qualifications: [] as Qualification[],
      researchInterests: '',
      publications: '',
    },
  });

  const filteredDepartments = useMemo(
    () => departments.filter((department) => department.facultyId === formData.facultyId),
    [departments, formData.facultyId]
  );

  const updateField = (key: keyof typeof formData, value: string | StaffType) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const updatePersonalField = (key: keyof typeof formData.personalInfo, value: string) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [key]: value },
    }));
  };

  const updateProfessionalField = (key: keyof typeof formData.professionalInfo, value: string) => {
    setFormData((prev) => ({
      ...prev,
      professionalInfo: { ...prev.professionalInfo, [key]: value },
    }));
  };

  const updateAcademicField = (key: keyof typeof formData.academicInfo, value: string) => {
    setFormData((prev) => ({
      ...prev,
      academicInfo: { ...prev.academicInfo, [key]: value },
    }));
  };

  const addQualification = () => {
    setFormData((prev) => ({
      ...prev,
      academicInfo: {
        ...prev.academicInfo,
        qualifications: [...prev.academicInfo.qualifications, { ...emptyQualification }],
      },
    }));
  };

  const removeQualification = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      academicInfo: {
        ...prev.academicInfo,
        qualifications: prev.academicInfo.qualifications.filter((_, currentIndex) => currentIndex !== index),
      },
    }));
  };

  const updateQualification = (index: number, field: keyof Qualification, value: string) => {
    setFormData((prev) => {
      const qualifications = [...prev.academicInfo.qualifications];
      qualifications[index] = { ...qualifications[index], [field]: value };

      return {
        ...prev,
        academicInfo: { ...prev.academicInfo, qualifications },
      };
    });
  };

  const handleTypeChange = (type: StaffType) => {
    setFormData((prev) => ({
      ...prev,
      type,
      facultyId: type === 'ACADEMIC' ? prev.facultyId : '',
      departmentId: type === 'ACADEMIC' ? prev.departmentId : '',
      unitId: type === 'NON_ACADEMIC' ? prev.unitId : '',
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      position: '',
      image: '',
      bio: '',
      type: 'ACADEMIC',
      inviteToken: '',
      facultyId: '',
      departmentId: '',
      unitId: '',
      personalInfo: {
        phone: '',
        contactEmail: '',
        nationality: '',
      },
      professionalInfo: {
        employeeId: '',
        hireDate: '',
        employmentType: 'FULL_TIME',
        experience: '',
      },
      academicInfo: {
        highestDegree: '',
        almaMater: '',
        qualifications: [],
        researchInterests: '',
        publications: '',
      },
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (formData.type === 'ACADEMIC' && !formData.facultyId) {
      setError('Please select your faculty.');
      return;
    }

    if (formData.type === 'NON_ACADEMIC' && !formData.unitId) {
      setError('Please select your unit or directorate.');
      return;
    }

    const payload = {
      inviteToken: formData.inviteToken.trim(),
      name: formData.name.trim(),
      position: formData.position.trim(),
      image: formData.image.trim(),
      bio: formData.bio.trim(),
      type: formData.type,
      facultyId: formData.type === 'ACADEMIC' ? formData.facultyId : '',
      departmentId: formData.type === 'ACADEMIC' ? formData.departmentId : '',
      unitId: formData.type === 'NON_ACADEMIC' ? formData.unitId : '',
      personalInfo: {
        phone: formData.personalInfo.phone.trim(),
        contactEmail: formData.personalInfo.contactEmail.trim(),
        nationality: formData.personalInfo.nationality.trim(),
      },
      professionalInfo: {
        employeeId: formData.professionalInfo.employeeId.trim(),
        hireDate: formData.professionalInfo.hireDate,
        employmentType: formData.professionalInfo.employmentType,
        status: 'ACTIVE',
        experience: formData.professionalInfo.experience.trim(),
      },
      academicInfo:
        formData.type === 'ACADEMIC'
          ? {
              highestDegree: formData.academicInfo.highestDegree.trim(),
              almaMater: formData.academicInfo.almaMater.trim(),
              qualifications: formData.academicInfo.qualifications.filter(
                (qualification) => qualification.degree || qualification.institution || qualification.year
              ),
              researchInterests: formData.academicInfo.researchInterests
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean),
              publications: formData.academicInfo.publications
                .split('\n')
                .map((item) => item.trim())
                .filter(Boolean),
            }
          : undefined,
    };

    try {
      const createdStaff = await submitStaffProfile(payload).unwrap();
      setSubmittedName(createdStaff.name);
      resetForm();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (submissionError: unknown) {
      const response = submissionError as SubmissionErrorResponse;
      const details = response.data?.details;
      const message = response.data?.error;
      const firstDetail = details && typeof details === 'object' ? Object.values(details)[0] : null;
      setError(
        typeof firstDetail === 'string'
          ? firstDetail
          : message || 'We could not submit your information. Please check the form and try again.'
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-600">
              <UserRound className="h-3.5 w-3.5" />
              Staff Directory
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
              Staff Information Submission
            </h1>
            <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-slate-500">
              Submit your official profile details for the Nigerian British University staff directory.
            </p>
          </div>
        </div>

        {submittedName && (
          <div className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-emerald-800">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-black">Submitted successfully</p>
                <p className="mt-1 text-sm font-medium">{submittedName}&apos;s profile has been saved.</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
          <div className="space-y-10 p-6 md:p-10">
            <section className="space-y-6">
              <SectionHeader label="00" title="Invite Verification" />
              <Field label="Invite Token" required>
                <Input
                  required
                  value={formData.inviteToken}
                  onChange={(event) => updateField('inviteToken', event.target.value)}
                  placeholder="Enter the token shared by the university"
                  className="h-12 rounded-xl font-mono uppercase tracking-wider"
                />
              </Field>
            </section>

            <div className="border-t border-slate-100" />

            <section className="space-y-6">
              <SectionHeader label="01" title="Basic Information" />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field label="Full Name" required>
                  <Input
                    required
                    value={formData.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Professor Jane Smith"
                    className="h-12 rounded-xl"
                  />
                </Field>

                <Field label="Primary Position / Role" required>
                  <Input
                    required
                    value={formData.position}
                    onChange={(event) => updateField('position', event.target.value)}
                    placeholder="Senior Lecturer"
                    className="h-12 rounded-xl"
                  />
                </Field>

                <Field label="Staff Category" required>
                  <select
                    required
                    value={formData.type}
                    onChange={(event) => handleTypeChange(event.target.value as StaffType)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  >
                    <option value="ACADEMIC">Academic Staff</option>
                    <option value="NON_ACADEMIC">Non-Academic Staff</option>
                  </select>
                </Field>

                <Field label="Profile Image URL">
                  <Input
                    value={formData.image}
                    onChange={(event) => updateField('image', event.target.value)}
                    placeholder="https://..."
                    className="h-12 rounded-xl"
                  />
                </Field>
              </div>

              {formData.type === 'ACADEMIC' ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label="Faculty" required>
                    <select
                      required
                      value={formData.facultyId}
                      onChange={(event) => {
                        updateField('facultyId', event.target.value);
                        updateField('departmentId', '');
                      }}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    >
                      <option value="">Select faculty</option>
                      {faculties.map((faculty) => (
                        <option key={faculty.id} value={faculty.id}>
                          {faculty.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Department">
                    <select
                      value={formData.departmentId}
                      onChange={(event) => updateField('departmentId', event.target.value)}
                      disabled={!formData.facultyId}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      <option value="">Select department</option>
                      {filteredDepartments.map((department) => (
                        <option key={department.id} value={department.id}>
                          {department.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              ) : (
                <Field label="Unit / Directorate" required>
                  <select
                    required
                    value={formData.unitId}
                    onChange={(event) => updateField('unitId', event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  >
                    <option value="">Select unit</option>
                    {units.map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.name}
                      </option>
                    ))}
                  </select>
                </Field>
              )}
            </section>

            <section className="space-y-6 border-t border-slate-100 pt-10">
              <SectionHeader label="02" title="Contact & Biography" />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Field label="Phone Number">
                  <Input
                    value={formData.personalInfo.phone}
                    onChange={(event) => updatePersonalField('phone', event.target.value)}
                    placeholder="+234..."
                    className="h-12 rounded-xl"
                  />
                </Field>

                <Field label="Contact Email">
                  <Input
                    type="email"
                    value={formData.personalInfo.contactEmail}
                    onChange={(event) => updatePersonalField('contactEmail', event.target.value)}
                    placeholder="name@nbu.edu.ng"
                    className="h-12 rounded-xl"
                  />
                </Field>

                <Field label="Nationality">
                  <Input
                    value={formData.personalInfo.nationality}
                    onChange={(event) => updatePersonalField('nationality', event.target.value)}
                    placeholder="Nigerian"
                    className="h-12 rounded-xl"
                  />
                </Field>
              </div>

              <Field label="Professional Biography">
                <Textarea
                  value={formData.bio}
                  onChange={(event) => updateField('bio', event.target.value)}
                  placeholder="Brief profile for the staff directory."
                  rows={5}
                  className="rounded-2xl"
                />
              </Field>
            </section>

            <section className="space-y-6 border-t border-slate-100 pt-10">
              <SectionHeader label="03" title="Employment Information" />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Field label="Employee ID">
                  <Input
                    value={formData.professionalInfo.employeeId}
                    onChange={(event) => updateProfessionalField('employeeId', event.target.value)}
                    placeholder="NBU/STAFF/001"
                    className="h-12 rounded-xl"
                  />
                </Field>

                <Field label="Employment Type">
                  <select
                    value={formData.professionalInfo.employmentType}
                    onChange={(event) => updateProfessionalField('employmentType', event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="ADJUNCT">Adjunct / Visiting</option>
                  </select>
                </Field>

                <Field label="Hire Date">
                  <Input
                    type="date"
                    value={formData.professionalInfo.hireDate}
                    onChange={(event) => updateProfessionalField('hireDate', event.target.value)}
                    className="h-12 rounded-xl"
                  />
                </Field>
              </div>

              <Field label="Professional Experience">
                <Textarea
                  value={formData.professionalInfo.experience}
                  onChange={(event) => updateProfessionalField('experience', event.target.value)}
                  placeholder="Previous roles, duties, achievements, and relevant experience."
                  rows={5}
                  className="rounded-2xl"
                />
              </Field>
            </section>

            {formData.type === 'ACADEMIC' && (
              <section className="space-y-6 border-t border-slate-100 pt-10">
                <SectionHeader label="04" title="Academic Information" />
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label="Highest Degree">
                    <Input
                      value={formData.academicInfo.highestDegree}
                      onChange={(event) => updateAcademicField('highestDegree', event.target.value)}
                      placeholder="PhD Computer Science"
                      className="h-12 rounded-xl"
                    />
                  </Field>

                  <Field label="Alma Mater">
                    <Input
                      value={formData.academicInfo.almaMater}
                      onChange={(event) => updateAcademicField('almaMater', event.target.value)}
                      placeholder="University name"
                      className="h-12 rounded-xl"
                    />
                  </Field>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-500">Qualifications</Label>
                    <Button type="button" variant="ghost" onClick={addQualification} className="h-9 rounded-xl text-xs font-black uppercase text-red-600">
                      <Plus className="mr-2 h-4 w-4" />
                      Add
                    </Button>
                  </div>

                  {formData.academicInfo.qualifications.map((qualification, index) => (
                    <div key={index} className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 md:grid-cols-12">
                      <Input
                        value={qualification.degree}
                        onChange={(event) => updateQualification(index, 'degree', event.target.value)}
                        placeholder="Degree / certification"
                        className="h-11 rounded-xl bg-white md:col-span-5"
                      />
                      <Input
                        value={qualification.institution}
                        onChange={(event) => updateQualification(index, 'institution', event.target.value)}
                        placeholder="Institution"
                        className="h-11 rounded-xl bg-white md:col-span-5"
                      />
                      <Input
                        value={qualification.year}
                        onChange={(event) => updateQualification(index, 'year', event.target.value)}
                        placeholder="Year"
                        className="h-11 rounded-xl bg-white md:col-span-1"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeQualification(index)}
                        className="h-11 w-11 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 md:col-span-1"
                        aria-label="Remove qualification"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Field label="Research Interests">
                    <Textarea
                      value={formData.academicInfo.researchInterests}
                      onChange={(event) => updateAcademicField('researchInterests', event.target.value)}
                      placeholder="Artificial Intelligence, Public Health, ..."
                      rows={4}
                      className="rounded-2xl"
                    />
                  </Field>

                  <Field label="Key Publications">
                    <Textarea
                      value={formData.academicInfo.publications}
                      onChange={(event) => updateAcademicField('publications', event.target.value)}
                      placeholder="One publication per line"
                      rows={4}
                      className="rounded-2xl"
                    />
                  </Field>
                </div>
              </section>
            )}

            {error && (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-bold text-red-700">
                {error}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50 p-6 md:flex-row md:items-center md:justify-between md:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Your entry will be available to the university directory after submission.
            </p>
            <Button
              type="submit"
              disabled={isLoading}
              className="h-13 rounded-2xl bg-red-600 px-8 text-xs font-black uppercase tracking-widest text-white hover:bg-red-700"
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Submit Information
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-[10px] font-black text-white">
        {label}
      </span>
      <h2 className="text-lg font-black uppercase tracking-tight text-slate-950">{title}</h2>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-black uppercase tracking-widest text-slate-500">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </Label>
      {children}
    </div>
  );
}
