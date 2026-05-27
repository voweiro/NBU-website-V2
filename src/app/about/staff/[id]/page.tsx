'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  GraduationCap, 
  Briefcase, 
  UserCircle2, 
  Globe, 
  Mail, 
  Calendar,
  Award,
  MapPin,
  ClipboardList,
  Phone
} from 'lucide-react';

import { useGetStaffByIdQuery } from '@/store/services/staffService';
import { Button } from '@/components/ui/button';
import { resolveImageUrl } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Loader from '@/components/Loader';

type ActiveTab = 'bio' | 'academic' | 'professional';

export default function StaffProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: staff, isLoading, error } = useGetStaffByIdQuery(id as string);
  const [activeTab, setActiveTab] = useState<ActiveTab>('bio');

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader /></div>;
  if (error || !staff) return (
    <div className="h-screen flex flex-col items-center justify-center space-y-4">
      <h1 className="text-2xl font-black text-slate-800 uppercase">Staff Member Not Found</h1>
      <Button onClick={() => router.push('/about/staff')} className="bg-[#e62627]">Back to Directory</Button>
    </div>
  );

  const sections = [
    { id: 'bio', label: 'Biography', icon: UserCircle2 },
    { id: 'academic', label: 'Academic Profile', icon: GraduationCap },
    { id: 'professional', label: 'Professional Info', icon: Briefcase },
  ] as const;

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Navigation & Actions */}
        <div className="flex items-center justify-between mb-12">
            <button 
                onClick={() => router.push('/about/staff')}
                className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors group px-4 py-2 rounded-full hover:bg-white/50"
            >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-[10px] font-black uppercase tracking-widest">Back to Directory</span>
            </button>
            
            <div className="flex gap-4">
               {staff.personalInfo?.contactEmail && (
                 <a href={`mailto:${staff.personalInfo.contactEmail}`} className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-red-600 shadow-sm transition-all hover:shadow-lg">
                    <Mail className="w-5 h-5" />
                 </a>
               )}
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Portrait & ID */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative aspect-[4/5] rounded-[3rem] overflow-hidden bg-slate-200 shadow-2xl shadow-slate-200/50 group"
            >
               {staff.image ? (
                 <Image 
                    src={resolveImageUrl(staff.image)}
                    alt={staff.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    priority
                 />
               ) : (
                 <div className="flex h-full w-full items-center justify-center bg-slate-900 text-white">
                   <UserCircle2 className="h-24 w-24 opacity-80" />
                 </div>
               )}
               <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-900 to-transparent pt-20">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e62627] mb-2 block">
                    {staff.type === 'ACADEMIC' ? 'NBU Academic' : 'NBU Administrative'}
                  </span>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{staff.position}</p>
               </div>
            </motion.div>

            {/* Quick Badges */}
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 pb-4">Institutional Affiliation</h4>
               <div className="space-y-4">
                  {staff.facultyRel && (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#e62627]">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Faculty</span>
                        <span className="text-sm font-bold text-slate-800 leading-tight">{staff.facultyRel.name}</span>
                      </div>
                    </div>
                  )}
                  {staff.departmentRel && (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Department</span>
                        <span className="text-sm font-bold text-slate-800 leading-tight">{staff.departmentRel.name}</span>
                      </div>
                    </div>
                  )}
                  {staff.unitRel && (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <ClipboardList className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Unit</span>
                        <span className="text-sm font-bold text-slate-800 leading-tight">{staff.unitRel.name}</span>
                      </div>
                    </div>
                  )}
               </div>
            </div>

            {/* Contact Information */}
            {(staff.personalInfo?.contactEmail || staff.personalInfo?.phone || staff.personalInfo?.address) && (
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 pb-4">Contact Information</h4>
               <div className="space-y-4">
                  {staff.personalInfo?.contactEmail && (
                    <div className="flex items-center gap-4 group">
                       <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#e62627] group-hover:bg-[#e62627] group-hover:text-white transition-colors">
                          <Mail className="w-5 h-5" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Office Email</span>
                          <a href={`mailto:${staff.personalInfo.contactEmail}`} className="text-sm font-bold text-slate-800 leading-tight hover:text-red-600 transition-colors">
                             {staff.personalInfo.contactEmail}
                          </a>
                       </div>
                    </div>
                  )}
                  {staff.personalInfo?.phone && (
                    <div className="flex items-center gap-4 group">
                       <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-200 transition-colors">
                          <Phone className="w-5 h-5" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Direct Line</span>
                          <a href={`tel:${staff.personalInfo.phone}`} className="text-sm font-bold text-slate-800 leading-tight hover:text-slate-600 transition-colors">
                             {staff.personalInfo.phone}
                          </a>
                       </div>
                    </div>
                  )}
                  {staff.personalInfo?.address && (
                    <div className="flex items-center gap-4 group">
                       <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <MapPin className="w-5 h-5" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Office Location</span>
                          <span className="text-sm font-bold text-slate-800 leading-tight">{staff.personalInfo.address}</span>
                       </div>
                    </div>
                  )}
               </div>
            </div>
            )}
            
          </div>

          {/* Right Side: Detailed Profile */}
          <div className="lg:col-span-8 flex flex-col">
            <header className="mb-12">
               <motion.span 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="text-[#e62627] font-black uppercase tracking-[0.4em] text-xs mb-4 block"
               >
                 Institutional Profile
               </motion.span>
               <motion.h1 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-none mb-6"
               >
                 {staff.name}
               </motion.h1>
               <div className="flex items-center gap-6">
                 <div className="h-1 w-20 bg-[#e62627] rounded-full" />
                 <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{staff.position}</p>
               </div>
            </header>

            {/* Content Tabs */}
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden flex-1 flex flex-col">
               <div className="flex border-b border-slate-50">
                 {sections.map((section) => (
                   <button
                     key={section.id}
                     onClick={() => setActiveTab(section.id)}
                     className={cn(
                       "flex-1 py-8 flex items-center justify-center gap-3 transition-all relative font-black uppercase tracking-widest text-[10px]",
                       activeTab === section.id 
                         ? "text-slate-900" 
                         : "text-slate-300 hover:text-slate-500 hover:bg-slate-50/50"
                     )}
                   >
                     <section.icon className={cn("w-4 h-4 transition-transform", activeTab === section.id && "scale-110 text-[#e62627]")} />
                     {section.label}
                     {activeTab === section.id && (
                       <motion.div 
                         layoutId="profileTab"
                         className="absolute bottom-0 inset-x-0 h-1 bg-[#e62627]" 
                       />
                     )}
                   </button>
                 ))}
               </div>

               <div className="flex-1 p-10 lg:p-14">
                  <AnimatePresence mode="wait">
                    {activeTab === 'bio' && (
                      <motion.div
                        key="bio"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                         <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-8 flex items-center gap-4">
                            Professional Summary
                            <div className="h-px flex-1 bg-slate-100" />
                         </h3>
                         <div className="prose prose-slate prose-lg max-w-none">
                            {staff.bio ? (
                              staff.bio.split('\n').map((p, i) => (
                                <p key={i} className="text-slate-500 font-medium leading-relaxed mb-6">{p}</p>
                              ))
                            ) : (
                              <p className="text-slate-300 italic">No biography provided.</p>
                            )}
                         </div>
                      </motion.div>
                    )}

                    {activeTab === 'academic' && (
                      <motion.div
                        key="academic"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-12"
                      >
                         {/* Qualifications Timeline */}
                         <div className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 pb-4 flex items-center gap-2">
                               < GraduationCap className="w-3 h-3" />
                               Verified Academic Qualifications
                            </h3>
                            <div className="space-y-4">
                               {staff.academicInfo?.qualifications && staff.academicInfo.qualifications.length > 0 ? (
                                 staff.academicInfo.qualifications.map((qual, i) => (
                                   <motion.div 
                                      key={i}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.1 }}
                                      className="flex items-start gap-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500"
                                   >
                                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-900 font-black text-xs shadow-sm group-hover:bg-[#e62627] group-hover:text-white transition-colors">
                                         {qual.year || '—'}
                                      </div>
                                      <div className="flex-1">
                                         <h4 className="text-lg font-black text-slate-900 leading-tight mb-1">{qual.degree}</h4>
                                         <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">{qual.institution}</p>
                                      </div>
                                   </motion.div>
                                 ))
                               ) : (
                                  <div className="py-12 bg-slate-50/30 rounded-[2.5rem] border border-dashed border-slate-100 flex flex-col items-center justify-center text-center">
                                     <GraduationCap className="w-12 h-12 text-slate-100 mb-4" />
                                     <p className="text-slate-400 font-bold text-sm">No specific qualifications cataloged in this entry.</p>
                                  </div>
                               )}
                            </div>
                         </div>

                         {/* Legacy/Quick Stats Info */}
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50">
                            <InfoCard 
                               label="Terminal Degree" 
                               value={staff.academicInfo?.highestDegree || 'N/A'} 
                               icon={Award}
                               color="red"
                            />
                            <InfoCard 
                               label="Primary Alma Mater" 
                               value={staff.academicInfo?.almaMater || 'N/A'} 
                               icon={Globe}
                               color="blue"
                            />
                         </div>

                         {/* Research & Publications */}
                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div className="space-y-6">
                               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Research & Specialization</h4>
                               <div className="flex flex-wrap gap-3">
                                  {staff.academicInfo?.researchInterests?.length ? (
                                    staff.academicInfo.researchInterests.map((interest, i) => (
                                      <span key={i} className="px-5 py-2.5 bg-slate-50 rounded-2xl text-xs font-bold text-slate-600 border border-slate-100">
                                         {interest}
                                      </span>
                                    ))
                                  ) : (
                                    <span className="text-slate-300 text-sm italic">No research interests listed.</span>
                                  )}
                               </div>
                            </div>
                            <div className="space-y-6">
                               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Key Publications</h4>
                               <div className="space-y-3">
                                  {staff.academicInfo?.publications?.length ? (
                                    staff.academicInfo.publications.map((pub, i) => (
                                      <div key={i} className="flex gap-4 items-start text-sm text-slate-500 font-medium">
                                         <div className="w-1.5 h-1.5 rounded-full bg-[#e62627] shrink-0 mt-2" />
                                         {pub}
                                      </div>
                                    ))
                                  ) : (
                                    <span className="text-slate-300 text-sm italic">No publications listed.</span>
                                  )}
                               </div>
                            </div>
                         </div>
                      </motion.div>
                    )}

                    {activeTab === 'professional' && (
                      <motion.div
                        key="professional"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-12"
                      >
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <InfoCard 
                               label="Employment Type" 
                               value={staff.professionalInfo?.employmentType?.replace('_', ' ') || 'N/A'} 
                               icon={Briefcase}
                            />
                            <InfoCard 
                               label="Official Since" 
                               value={staff.professionalInfo?.hireDate ? new Date(staff.professionalInfo.hireDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'N/A'} 
                               icon={Calendar}
                            />
                         </div>

                         <div className="space-y-6 pt-6">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 pb-4 flex items-center gap-2">
                               <Building2 className="w-3 h-3" />
                               Professional Experience & Career History
                            </h4>
                            <div className="prose prose-slate max-w-none">
                               {staff.professionalInfo?.experience ? (
                                  staff.professionalInfo.experience.split('\n').map((p, i) => (
                                     <p key={i} className="text-slate-500 font-medium leading-relaxed mb-4">{p}</p>
                                  ))
                                ) : (
                                   <p className="text-slate-300 italic">Historical career data not yet synchronized for this profile.</p>
                                )}
                            </div>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

function InfoCard({ label, value, icon: Icon, color = 'slate' }: { label: string, value: string, icon: React.ElementType, color?: 'red' | 'blue' | 'slate' }) {
  return (
    <div className="p-8 rounded-[2.5rem] bg-slate-50/50 border border-slate-100 flex flex-col gap-4 group hover:bg-white hover:shadow-xl transition-all duration-500">
       <div className={cn(
         "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm",
         color === 'red' ? "bg-red-50 text-[#e62627]" : color === 'blue' ? "bg-blue-50 text-blue-600" : "bg-white text-slate-400"
       )}>
          <Icon className="w-5 h-5" />
       </div>
       <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">{label}</span>
          <p className="text-lg font-black text-slate-800 tracking-tight leading-tight">{value}</p>
       </div>
    </div>
  );
}

function Building2(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </svg>
    )
  }
