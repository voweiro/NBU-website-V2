'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  useGetStaffByIdQuery, 
  useUpdateStaffMutation 
} from '@/store/services/staffService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, ArrowLeft, Save, UserCircle2, Briefcase, GraduationCap, Phone, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import MediaUpload from '@/components/admin/MediaUpload';
import { cn } from '@/lib/utils';

export default function EditStaffPage() {
  const router = useRouter();
  const { id } = useParams();
  const { data: staff, isLoading: loadingItem, isError } = useGetStaffByIdQuery(id as string);
  const [updateStaff, { isLoading: updating }] = useUpdateStaffMutation();
  const [activeTab, setActiveTab] = useState<'basic' | 'personal' | 'professional' | 'academic'>('basic');

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    image: '',
    bio: '',
    type: 'ACADEMIC' as 'ACADEMIC' | 'NON_ACADEMIC',
    faculty: '',
    department: '',
    unit: '',
    order: 0,
    personalInfo: {
      dob: '',
      gender: '',
      phone: '',
      contactEmail: '',
      nationality: '',
    },
    professionalInfo: {
      employeeId: '',
      hireDate: '',
      employmentType: 'FULL_TIME',
      status: 'ACTIVE',
    },
    academicInfo: {
      highestDegree: '',
      almaMater: '',
      researchInterests: [] as string[],
    }
  });

  // Sync with fetched data
  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name || '',
        position: staff.position || '',
        image: staff.image || '',
        bio: staff.bio || '',
        type: staff.type || 'ACADEMIC',
        faculty: staff.faculty || '',
        department: staff.department || '',
        unit: staff.unit || '',
        order: staff.order || 0,
        personalInfo: {
          dob: staff.personalInfo?.dob || '',
          gender: staff.personalInfo?.gender || '',
          phone: staff.personalInfo?.phone || '',
          contactEmail: staff.personalInfo?.contactEmail || '',
          nationality: staff.personalInfo?.nationality || '',
        },
        professionalInfo: {
          employeeId: staff.professionalInfo?.employeeId || '',
          hireDate: staff.professionalInfo?.hireDate || '',
          employmentType: staff.professionalInfo?.employmentType || 'FULL_TIME',
          status: staff.professionalInfo?.status || 'ACTIVE',
        },
        academicInfo: {
          highestDegree: staff.academicInfo?.highestDegree || '',
          almaMater: staff.academicInfo?.almaMater || '',
          researchInterests: staff.academicInfo?.researchInterests || [],
        }
      });
    }
  }, [staff]);

  const updateField = (key: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const updateNestedField = (objKey: 'personalInfo' | 'professionalInfo' | 'academicInfo', key: string, value: string | number | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [objKey]: { ...prev[objKey], [key]: value }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateStaff({ id: id as string, ...formData }).unwrap();
      router.push('/admin/dashboard/staff');
    } catch {
      alert('Failed to update staff member');
    }
  };

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: React.ElementType }) => (
    <button
      type="button"
      onClick={() => setActiveTab(id)}
      className={cn(
        "flex flex-col items-center gap-2 pb-4 border-b-2 transition-all duration-300 px-4 group",
        activeTab === id 
          ? "border-red-600 text-red-600 scale-105" 
          : "border-transparent text-slate-400 hover:text-slate-600"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm",
        activeTab === id ? "bg-red-50 text-red-600" : "bg-white group-hover:bg-slate-50"
      )}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-black uppercase tracking-[0.1em]">{label}</span>
    </button>
  );

  if (loadingItem) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-red-600" />
        <p className="text-slate-400 font-medium">Loading staff profile...</p>
      </div>
    );
  }

  if (isError || !staff) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center space-y-4">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
           <RefreshCcw className="w-10 h-10 text-red-600" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">Member not found</h2>
        <p className="text-slate-500">The profile you are looking for does not exist or has been deleted.</p>
        <Link href="/admin/dashboard/staff" className="inline-block text-red-600 font-bold hover:underline">
          Go back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/dashboard/staff" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Edit Staff Profile</h2>
            <p className="text-sm text-slate-500">Make adjustments to {staff.name}&apos;s official record</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center justify-center gap-8 pt-4 pb-2">
        <TabButton id="basic" label="Basic Info" icon={UserCircle2} />
        <TabButton id="personal" label="Contact & Bio" icon={Phone} />
        <TabButton id="professional" label="Employment" icon={Briefcase} />
        <TabButton id="academic" label="Academic" icon={GraduationCap} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden min-h-[500px]">
          <div className="p-10">
            {activeTab === 'basic' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                   <div className="md:col-span-1">
                      <MediaUpload 
                        label="Profile Portrait"
                        value={formData.image}
                        onChange={(url) => updateField('image', url)}
                      />
                   </div>
                   <div className="md:col-span-2 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Full Legal Name</Label>
                          <Input
                            required
                            value={formData.name}
                            onChange={(e) => updateField('name', e.target.value)}
                            placeholder="e.g. Professor Jane Smith"
                            className="rounded-xl border-slate-200 h-12 font-bold"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Staff Classification</Label>
                          <Select value={formData.type} onValueChange={(v: 'ACADEMIC' | 'NON_ACADEMIC') => updateField('type', v)}>
                            <SelectTrigger className="rounded-xl border-slate-200 h-12 font-bold">
                              <SelectValue placeholder="Select classification" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl shadow-2xl">
                              <SelectItem value="ACADEMIC" className="font-bold">Academic Staff</SelectItem>
                              <SelectItem value="NON_ACADEMIC" className="font-bold">Non-Academic Staff</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Primary Position / Role</Label>
                        <Input
                          required
                          value={formData.position}
                          onChange={(e) => updateField('position', e.target.value)}
                          placeholder="e.g. Dean of Students"
                          className="rounded-xl border-slate-200 h-12"
                        />
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6 border-t border-slate-50">
                   {formData.type === 'ACADEMIC' ? (
                     <>
                        <div className="space-y-2">
                          <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Faculty</Label>
                          <Input
                            value={formData.faculty}
                            onChange={(e) => updateField('faculty', e.target.value)}
                            placeholder="Faculty of Law"
                            className="rounded-xl border-slate-200 h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Department</Label>
                          <Input
                            value={formData.department}
                            onChange={(e) => updateField('department', e.target.value)}
                            placeholder="Jurisprudence"
                            className="rounded-xl border-slate-200 h-12"
                          />
                        </div>
                     </>
                   ) : (
                     <div className="space-y-2 col-span-2">
                        <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Official Unit / Directorate</Label>
                        <Input
                          value={formData.unit}
                          onChange={(e) => updateField('unit', e.target.value)}
                          placeholder="ICT Directorate"
                          className="rounded-xl border-slate-200 h-12"
                        />
                     </div>
                   )}
                </div>
              </div>
            )}

            {activeTab === 'personal' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Personal Phone</Label>
                      <Input
                        value={formData.personalInfo.phone}
                        onChange={(e) => updateNestedField('personalInfo', 'phone', e.target.value)}
                        placeholder="+234..."
                        className="rounded-xl h-12"
                      />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Contact Email</Label>
                      <Input
                        type="email"
                        value={formData.personalInfo.contactEmail}
                        onChange={(e) => updateNestedField('personalInfo', 'contactEmail', e.target.value)}
                        placeholder="jane.smith@nbu.edu.ng"
                        className="rounded-xl h-12"
                      />
                   </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Professional Biography</Label>
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => updateField('bio', e.target.value)}
                    placeholder="Short 2-3 sentence biography for the directory..."
                    rows={6}
                    className="rounded-2xl border-slate-200 resize-none font-serif text-lg leading-relaxed"
                  />
                </div>
              </div>
            )}

            {activeTab === 'professional' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Employee ID</Label>
                      <Input
                        value={formData.professionalInfo.employeeId}
                        onChange={(e) => updateNestedField('professionalInfo', 'employeeId', e.target.value)}
                        placeholder="NBU/STAFF/001"
                        className="rounded-xl h-12 font-mono uppercase"
                      />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Display Order Priority</Label>
                      <Input
                        type="number"
                        value={formData.order}
                        onChange={(e) => updateField('order', parseInt(e.target.value) || 0)}
                        className="rounded-xl h-12 font-bold"
                      />
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'academic' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Highest Degree</Label>
                      <Input
                        value={formData.academicInfo.highestDegree}
                        onChange={(e) => updateNestedField('academicInfo', 'highestDegree', e.target.value)}
                        placeholder="Ph.D. in Computer Science"
                        className="rounded-xl h-12 font-bold"
                      />
                   </div>
                   <div className="space-y-2">
                      <Label className="text-xs font-black uppercase text-slate-500 tracking-wider">Alma Mater</Label>
                      <Input
                        value={formData.academicInfo.almaMater}
                        onChange={(e) => updateNestedField('academicInfo', 'almaMater', e.target.value)}
                        placeholder="University of Oxford"
                        className="rounded-xl h-12"
                      />
                   </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-10 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
              Last saved: {staff.updatedAt ? new Date(staff.updatedAt).toLocaleDateString() : 'Never'}
            </p>
            <div className="flex items-center gap-4">
              <Link href="/admin/dashboard/staff" className="text-sm font-bold text-slate-400 hover:text-slate-600 px-4">
                Cancel
              </Link>
              <Button
                type="submit"
                disabled={updating}
                className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs px-10 h-14 rounded-2xl shadow-xl shadow-red-600/20"
              >
                {updating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
