'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, GraduationCap, School, Building2, BookOpen, Plus } from 'lucide-react';
import MediaUpload from '@/components/admin/MediaUpload';

import { Faculty, Department, ProgramType } from '@/store/services/academicsService';

interface AcademicFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'faculty' | 'department' | 'program' | 'type' | 'unit';
  initialData?: Record<string, unknown> | null;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  isLoading: boolean;
  // Context for relations
  faculties?: Faculty[];
  departments?: Department[];
  programTypes?: ProgramType[];
}

export default function AcademicFormModal({
  isOpen,
  onClose,
  type,
  initialData,
  onSubmit,
  isLoading,
  faculties = [],
  departments = [],
  programTypes = []
}: AcademicFormModalProps) {
  const [formData, setFormData] = useState<Record<string, unknown>>({
    name: '',
    description: '',
    image: '',
    facultyId: '',
    departmentId: '',
    programTypeId: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    } else {
      setFormData({
        name: '',
        description: '',
        image: '',
        facultyId: '',
        departmentId: '',
        programTypeId: '',
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const getIcon = () => {
    switch (type) {
        case 'faculty': return <School className="w-5 h-5" />;
        case 'department': return <Building2 className="w-5 h-5" />;
        case 'program': return <BookOpen className="w-5 h-5" />;
        case 'type': return <GraduationCap className="w-5 h-5" />;
        default: return <GraduationCap className="w-5 h-5" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-0 max-h-[calc(100dvh-2rem)] overflow-y-auto border-none shadow-2xl">
        <DialogHeader className="p-8 bg-slate-900 text-white relative">
          <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none">
             {React.cloneElement(getIcon() as React.ReactElement<{ className?: string }>, { className: "w-40 h-40" })}
          </div>
          <DialogTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
             <div className="p-2 bg-white/10 rounded-xl">
                 {getIcon()}
             </div>
             {initialData ? 'Modify' : 'Initialize'} {type}
          </DialogTitle>
          <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mt-2 italic">Institutional Architecture Unit</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
          <div className="space-y-4">
            {/* Common Name Field */}
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Designation / Name</Label>
              <Input
                required
                value={(formData.name as string) || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="rounded-xl border-slate-100 h-12 font-bold"
                placeholder={`Enter ${type} name...`}
              />
            </div>

            {/* Description (for Faculty, Program, Unit) */}
            {(type === 'faculty' || type === 'program' || type === 'unit') && (
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brief Description</Label>
                <Textarea
                  value={(formData.description as string) || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="rounded-xl border-slate-100 min-h-[100px]"
                  placeholder="Details regarding this entity..."
                />
              </div>
            )}

            {/* Image (for Faculty) */}
            {type === 'faculty' && (
              <MediaUpload
                label="Faculty Cover Image"
                value={(formData.image as string) || ''}
                onChange={(url) => setFormData({ ...formData, image: url })}
              />
            )}

            {/* Relations */}
            {type === 'department' && (
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Parent Faculty</Label>
                <Select 
                    value={(formData.facultyId as string) || ''} 
                    onValueChange={(v) => setFormData({ ...formData, facultyId: v })}
                >
                  <SelectTrigger className="rounded-xl border-slate-100 h-12">
                    <SelectValue placeholder="Select faculty" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {faculties.map(f => (
                      <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {type === 'program' && (
              <>
                <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Offered By (Department)</Label>
                    <Select 
                        value={(formData.departmentId as string) || ''} 
                        onValueChange={(v) => setFormData({ ...formData, departmentId: v })}
                    >
                    <SelectTrigger className="rounded-xl border-slate-100 h-12">
                        <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                        {departments.map(d => (
                        <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Program Classification</Label>
                    <Select 
                        value={(formData.programTypeId as string) || ''} 
                        onValueChange={(v) => setFormData({ ...formData, programTypeId: v })}
                    >
                    <SelectTrigger className="rounded-xl border-slate-100 h-12">
                        <SelectValue placeholder="e.g. Undergraduate" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                        {programTypes.map(pt => (
                        <SelectItem key={pt.id} value={pt.id}>{pt.name}</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="pt-4 flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-xl h-11 font-bold uppercase tracking-widest text-[10px]"
            >
              Discard Changes
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-brand-red hover:bg-red-700 text-white rounded-xl h-11 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-brand-red/20"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
              {initialData ? 'Save Updates' : `Create ${type}`}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
