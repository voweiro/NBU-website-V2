'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Save, Plus, Trash2, ArrowLeft } from 'lucide-react';
import MediaUpload from '@/components/admin/MediaUpload';
import { PrincipalOfficer } from '@/store/services/officersService';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const standardRoles = [
  'Visitor',
  'Chancellor',
  'Pro-Chancellor',
  'Vice-Chancellor',
  'Deputy Vice-Chancellor',
  'Registrar',
  'Bursar',
  'Librarian',
];

interface OfficerFormProps {
  initialData?: PrincipalOfficer;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  isLoading: boolean;
}

export default function OfficerForm({ initialData, onSubmit, isLoading }: OfficerFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    image: '',
    bio: [''],
    appointments: [''],
    order: 0,
  });
  const [isCustomRole, setIsCustomRole] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        title: initialData.title || '',
        image: initialData.image || '',
        bio: initialData.bio?.length ? initialData.bio : [''],
        appointments: initialData.appointments?.length ? initialData.appointments : [''],
        order: initialData.order || 0,
      });
      if (initialData.title && !standardRoles.includes(initialData.title)) {
        setIsCustomRole(true);
      } else {
        setIsCustomRole(false);
      }
    }
  }, [initialData]);

  const handleRoleChange = (value: string) => {
    if (value === 'other') {
      setIsCustomRole(true);
      setFormData({ ...formData, title: '' });
    } else {
      setIsCustomRole(false);
      setFormData({ ...formData, title: value });
    }
  };

  const handleArrayChange = (field: 'bio' | 'appointments', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: 'bio' | 'appointments') => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayItem = (field: 'bio' | 'appointments', index: number) => {
    if (formData[field].length === 1) return;
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button 
          type="button" 
          variant="ghost" 
          onClick={() => router.back()}
          className="rounded-xl hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <div className="flex gap-3">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => router.back()}
            className="rounded-xl px-6 font-bold uppercase tracking-widest text-[10px]"
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading}
            className="bg-brand-red hover:bg-red-700 text-white rounded-xl px-8 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-brand-red/20"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
            {initialData ? 'Update Profile' : 'Publish Officer'}
          </Button>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Left Column: Image & Order */}
        <div className="lg:col-span-1 space-y-6">
          <MediaUpload
            label="Officer Portrait"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />
          
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Display Settings</Label>
            <div className="space-y-2">
              <Label htmlFor="order" className="text-xs font-bold text-slate-700">Display Priority (Order)</Label>
              <Input
                id="order"
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="rounded-xl border-slate-200 h-12"
              />
              <p className="text-[9px] text-slate-400 font-medium">Lower numbers appear first on the page.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Information */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
             <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-slate-500">Full Name & Honorifics</Label>
                  <Input
                    id="name"
                    required
                    placeholder="e.g. Prof. Hakeem Fawehinmi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl border-slate-200 h-12 text-base font-bold"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-xs font-black uppercase tracking-widest text-slate-500">Institutional Role</Label>
                    <Select 
                      value={isCustomRole ? 'other' : formData.title} 
                      onValueChange={handleRoleChange}
                    >
                      <SelectTrigger className="rounded-xl border-slate-200 h-12 font-medium">
                        <SelectValue placeholder="Select Institutional Role" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {standardRoles.map(role => (
                          <SelectItem key={role} value={role} className="font-medium">{role}</SelectItem>
                        ))}
                        <SelectItem value="other" className="font-bold text-red-600">Other (Custom Role)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {isCustomRole && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2"
                    >
                      <Label htmlFor="custom-title" className="text-[10px] font-black uppercase tracking-widest text-red-500">Specify Custom Role</Label>
                      <Input
                        id="custom-title"
                        required
                        placeholder="e.g. Director of Academic Planning"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="rounded-xl border-red-100 h-12 font-medium focus-visible:ring-red-100"
                      />
                    </motion.div>
                  )}
                </div>
             </div>

             {/* Bio Section */}
             <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-500">Academic & Professional Bio</Label>
                  <Button type="button" variant="ghost" size="sm" onClick={() => addArrayItem('bio')} className="text-[#e62627] font-black text-[10px] uppercase tracking-tighter">
                    <Plus className="w-3 h-3 mr-1" /> Add Paragraph
                  </Button>
                </div>
                {formData.bio.map((para, idx) => (
                  <div key={idx} className="relative group">
                    <Textarea
                      required
                      placeholder={`Paragraph ${idx + 1}`}
                      value={para}
                      onChange={(e) => handleArrayChange('bio', idx, e.target.value)}
                      className="rounded-2xl border-slate-200 min-h-[120px] pb-10"
                    />
                    {formData.bio.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeArrayItem('bio', idx)}
                        className="absolute bottom-3 right-3 p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
             </div>

             {/* Appointments Section */}
             <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-500">Key Appointments</Label>
                  <Button type="button" variant="ghost" size="sm" onClick={() => addArrayItem('appointments')} className="text-brand-blue font-black text-[10px] uppercase tracking-tighter">
                    <Plus className="w-3 h-3 mr-1" /> Add Appointment
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {formData.appointments.map((app, idx) => (
                    <div key={idx} className="flex gap-2">
                       <Input
                        placeholder="e.g. Pro Vice-Chancellor, MMU (2018-2020)"
                        value={app}
                        onChange={(e) => handleArrayChange('appointments', idx, e.target.value)}
                        className="rounded-xl border-slate-200 h-11"
                      />
                      {formData.appointments.length > 1 && (
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeArrayItem('appointments', idx)} className="h-11 w-11 hover:bg-red-50 hover:text-red-500 shrink-0">
                           <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </form>
  );
}
