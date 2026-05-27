'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Users, 
  GraduationCap, 
  Briefcase, 
  Mail,
  UserCircle2,
  X
} from 'lucide-react';

import { useGetStaffQuery, StaffMember } from '@/store/services/staffService';
import { 
  useGetFacultiesQuery, 
  useGetDepartmentsQuery, 
  useGetNonAcademicUnitsQuery 
} from '@/store/services/academicsService';

import AboutHero from '@/components/about/about-hero';
import heroBg from '@/asserts/hero.jpg';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn, resolveImageUrl } from '@/lib/utils';

export default function StaffDirectoryPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'ACADEMIC' | 'NON_ACADEMIC'>('ALL');
  const [facultyId, setFacultyId] = useState<string>('ALL');
  const [departmentId, setDepartmentId] = useState<string>('ALL');
  const [unitId, setUnitId] = useState<string>('ALL');

  // Multi-step data fetching for filters
  const { data: staff = [], isLoading: loadingStaff } = useGetStaffQuery({});
  const { data: faculties = [] } = useGetFacultiesQuery();
  const { data: departments = [] } = useGetDepartmentsQuery();
  const { data: units = [] } = useGetNonAcademicUnitsQuery();

  // Filter Logic
  const filteredStaff = useMemo(() => {
    return staff.filter(member => {
      const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || 
                            member.position.toLowerCase().includes(search.toLowerCase());
      
      const matchesType = typeFilter === 'ALL' || member.type === typeFilter;
      
      const matchesFaculty = facultyId === 'ALL' || member.facultyId === facultyId;
      const matchesDept = departmentId === 'ALL' || member.departmentId === departmentId;
      const matchesUnit = unitId === 'ALL' || member.unitId === unitId;

      return matchesSearch && matchesType && matchesFaculty && matchesDept && matchesUnit;
    });
  }, [staff, search, typeFilter, facultyId, departmentId, unitId]);

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('ALL');
    setFacultyId('ALL');
    setDepartmentId('ALL');
    setUnitId('ALL');
  };

  const filteredDepartments = useMemo(() => {
    if (facultyId === 'ALL') return [];
    return departments.filter(d => d.facultyId === facultyId);
  }, [facultyId, departments]);

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <AboutHero imageSrc={heroBg} title="Staff Directory" />

      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            
            {/* Search */}
            <div className="lg:col-span-4 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Search Directory</label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-[#e62627] transition-colors" />
                <Input 
                  placeholder="Filter name or position..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-11 h-12 bg-slate-50 border-none rounded-2xl focus-visible:ring-2 focus-visible:ring-[#e62627]/20 transition-all font-medium"
                />
              </div>
            </div>

            {/* Staff Type */}
            <div className="lg:col-span-2 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Staff Category</label>
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'ALL' | 'ACADEMIC' | 'NON_ACADEMIC')}
                className="w-full h-12 px-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#e62627]/20 outline-none text-sm font-bold text-slate-700 transition-all appearance-none"
              >
                <option value="ALL">All Categories</option>
                <option value="ACADEMIC">Academic Staff</option>
                <option value="NON_ACADEMIC">Non-Academic</option>
              </select>
            </div>

            {/* Conditional Filters: Academic */}
            {typeFilter === 'ACADEMIC' && (
              <>
                <div className="lg:col-span-3 space-y-2 animate-in fade-in slide-in-from-left-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Faculty</label>
                  <select 
                    value={facultyId}
                    onChange={(e) => {
                      setFacultyId(e.target.value);
                      setDepartmentId('ALL');
                    }}
                    className="w-full h-12 px-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#e62627]/20 outline-none text-sm font-bold text-slate-700 transition-all"
                  >
                    <option value="ALL">All Faculties</option>
                    {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
                <div className="lg:col-span-3 space-y-2 animate-in fade-in slide-in-from-left-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Department</label>
                  <select 
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    disabled={facultyId === 'ALL'}
                    className="w-full h-12 px-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#e62627]/20 outline-none text-sm font-bold text-slate-700 transition-all disabled:opacity-50"
                  >
                    <option value="ALL">All Departments</option>
                    {filteredDepartments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </>
            )}

            {/* Conditional Filters: Non-Academic */}
            {typeFilter === 'NON_ACADEMIC' && (
              <div className="lg:col-span-6 space-y-2 animate-in fade-in slide-in-from-left-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Support Unit</label>
                <select 
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                  className="w-full h-12 px-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#e62627]/20 outline-none text-sm font-bold text-slate-700 transition-all"
                >
                  <option value="ALL">All Administrative Units</option>
                  {units.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
            )}

            {/* All Staff / Empty State Filler */}
            {typeFilter === 'ALL' && (
               <div className="lg:col-span-6 flex items-center justify-end px-4 h-12">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#e62627]/40 bg-[#e62627]/5 px-4 py-2 rounded-full">
                    {staff.length} Members total
                  </span>
               </div>
            )}
          </div>

          {(search || typeFilter !== 'ALL' || facultyId !== 'ALL' || departmentId !== 'ALL' || unitId !== 'ALL') && (
            <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-6">
               <div className="flex gap-2 flex-wrap">
                  {typeFilter !== 'ALL' && <FilterBadge label={typeFilter} onClear={() => setTypeFilter('ALL')} />}
                  {facultyId !== 'ALL' && <FilterBadge label={faculties.find(f => f.id === facultyId)?.name || 'Faculty'} onClear={() => setFacultyId('ALL')} />}
                  {departmentId !== 'ALL' && <FilterBadge label={departments.find(d => d.id === departmentId)?.name || 'Department'} onClear={() => setDepartmentId('ALL')} />}
                  {unitId !== 'ALL' && <FilterBadge label={units.find(u => u.id === unitId)?.name || 'Unit'} onClear={() => setUnitId('ALL')} />}
               </div>
               <button onClick={clearFilters} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-600 transition-colors">
                  Reset All Filters
               </button>
            </div>
          )}
        </div>

        {/* Staff Grid */}
        <div className="mt-16">
          {loadingStaff ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-[2rem] h-[400px] animate-pulse border border-slate-100" />
              ))}
            </div>
          ) : filteredStaff.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-slate-200" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">No results found</h3>
                <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Adjust your filters or search terms to find who you&apos;re looking for.</p>
                <Button onClick={clearFilters} variant="ghost" className="mt-8 text-red-600 font-black uppercase tracking-widest text-[10px]">
                  View All Staff
                </Button>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              <AnimatePresence>
                {filteredStaff.map((member) => (
                  <Link key={member.id} href={`/about/staff/${member.id}`}>
                    <StaffCard member={member} />
                  </Link>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}

function FilterBadge({ label, onClear }: { label: string, onClear: () => void }) {
  return (
    <div className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider">
      {label}
      <button onClick={onClear} className="hover:text-[#e62627] transition-colors">
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-500 overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-72 overflow-hidden bg-slate-950">
         {member.image ? (
           <Image 
              src={resolveImageUrl(member.image)} 
              alt={member.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
           />
         ) : (
           <div className="flex h-full w-full items-center justify-center bg-slate-900 text-white">
             <span className="text-7xl font-black uppercase tracking-tight">
               {member.name.charAt(0)}
             </span>
           </div>
         )}
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
         
         <div className="absolute top-4 right-4">
            <div className={cn(
              "p-2.5 rounded-2xl backdrop-blur-md shadow-lg border border-white/20 transition-all duration-300",
              member.type === 'ACADEMIC' ? "bg-red-600/20 text-[#e62627]" : "bg-blue-600/20 text-blue-400"
            )}>
              {member.type === 'ACADEMIC' ? <GraduationCap className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
            </div>
         </div>

         {/* Designation Chip */}
         <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-xl flex items-center gap-3">
               <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-white shrink-0">
                  <UserCircle2 className="w-4 h-4" />
               </div>
               <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#e62627]">Designation</span>
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight truncate max-w-[140px]">{member.position}</span>
               </div>
            </div>
         </div>

         <div className="absolute inset-0 bg-[#e62627]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
            <span className="text-white font-black uppercase tracking-[0.2em] text-[10px]">View Full Profile</span>
         </div>
      </div>

      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-tight mb-2 group-hover:text-[#e62627] transition-colors">{member.name}</h3>
        
        <div className="flex flex-col gap-3 mt-auto pt-4 border-t border-slate-50">
           <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#e62627]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {member.type === 'ACADEMIC' 
                  ? (member.departmentRel?.name || member.facultyRel?.name || 'Academic Unit')
                  : (member.unitRel?.name || 'Support Staff')
                }
              </span>
           </div>
           
           <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
              <Mail className="w-3 h-3 text-slate-300" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Connect Internally</span>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
