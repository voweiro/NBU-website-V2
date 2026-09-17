'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  AlertCircle,
  Clock,
  PlusCircle,
  Pencil
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  useGetSessionsQuery, 
  useCreateSessionMutation, 
  useUpdateSessionMutation, 
  useDeleteSessionMutation,
  useCreateSemesterMutation,
  useUpdateSemesterMutation,
  useDeleteSemesterMutation,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
  AcademicSession,
  Semester,
  CalendarEvent,
  CalendarCategory
} from '@/store/services/academicsService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function AcademicSessionsPage() {
  const { data: sessions, isLoading } = useGetSessionsQuery();
  const [createSession] = useCreateSessionMutation();
  const [updateSession] = useUpdateSessionMutation();
  const [deleteSession] = useDeleteSessionMutation();
  const [createSemester] = useCreateSemesterMutation();
  const [updateSemester] = useUpdateSemesterMutation();
  const [deleteSemester] = useDeleteSemesterMutation();
  const [createEvent] = useCreateEventMutation();
  const [updateEvent] = useUpdateEventMutation();
  const [deleteEvent] = useDeleteEventMutation();

  const [expandedSession, setExpandedSession] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editingSemesterId, setEditingSemesterId] = useState<string | null>(null);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [isAddSemesterModalOpen, setIsAddSemesterModalOpen] = useState(false);
  
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const [newSessionName, setNewSessionName] = useState('');
  const [newSemesterName, setNewSemesterName] = useState('');
  const [newEvent, setNewEvent] = useState({
    date: '',
    event: '',
    category: 'ACADEMIC' as CalendarCategory
  });

  const handleSaveSession = async () => {
    const name = newSessionName.trim();
    if (!name || isSaving) return;
    setIsSaving(true);
    try {
      if (editingSessionId) await updateSession({ id: editingSessionId, name }).unwrap();
      else await createSession({ name }).unwrap();
      toast.success(editingSessionId ? 'Academic session updated' : 'Academic session created');
      setIsCreateModalOpen(false);
    } catch {
      toast.error('Failed to save academic session');
    } finally {
      setIsSaving(false);
    }
  };

  const openEditSession = (session: AcademicSession) => {
    setEditingSessionId(session.id);
    setNewSessionName(session.name);
    setIsCreateModalOpen(true);
  };

  const handleToggleActive = async (session: AcademicSession) => {
    try {
      await updateSession({ id: session.id, isActive: !session.isActive }).unwrap();
      toast.success(`${session.name} ${!session.isActive ? 'activated' : 'deactivated'}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleSaveSemester = async () => {
    const name = newSemesterName.trim();
    if (!name || isSaving || (!editingSemesterId && !selectedSession)) return;
    setIsSaving(true);
    try {
      if (editingSemesterId) await updateSemester({ id: editingSemesterId, name }).unwrap();
      else await createSemester({ sessionId: selectedSession!, name }).unwrap();
      toast.success(editingSemesterId ? 'Semester updated' : 'Semester added');
      setIsAddSemesterModalOpen(false);
    } catch {
      toast.error('Failed to save semester');
    } finally {
      setIsSaving(false);
    }
  };

  const openEditSemester = (semester: Semester) => {
    setEditingSemesterId(semester.id);
    setNewSemesterName(semester.name);
    setIsAddSemesterModalOpen(true);
  };

  const formatDateStruct = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr; // fallback if invalid

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const dayName = days[d.getDay()];
    const dateNum = d.getDate();
    const monthName = months[d.getMonth()];
    const year = d.getFullYear();

    const suffix = (dateNum % 10 === 1 && dateNum !== 11) ? 'st' :
                   (dateNum % 10 === 2 && dateNum !== 12) ? 'nd' :
                   (dateNum % 10 === 3 && dateNum !== 13) ? 'rd' : 'th';

    return `${dayName}, ${dateNum}${suffix} ${monthName}, ${year}`;
  };

  const toDateInput = (value: string) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const parsed = new Date(value.replace(/(\d+)(st|nd|rd|th)/gi, '$1'));
    if (isNaN(parsed.getTime())) return '';
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const day = String(parsed.getDate()).padStart(2, '0');
    return [year, month, day].join('-');
  };

  const handleSaveEvent = async () => {
    if (!newEvent.date || !newEvent.event.trim() || isSaving || (!editingEventId && !selectedSemester)) return;
    setIsSaving(true);
    try {
      const data = { ...newEvent, event: newEvent.event.trim(), date: formatDateStruct(newEvent.date) };
      if (editingEventId) await updateEvent({ id: editingEventId, ...data }).unwrap();
      else await createEvent({ semesterId: selectedSemester!, ...data }).unwrap();
      toast.success(editingEventId ? 'Calendar event updated' : 'Calendar event added');
      setIsAddEventModalOpen(false);
    } catch {
      toast.error('Failed to save calendar event');
    } finally {
      setIsSaving(false);
    }
  };

  const openEditEvent = (event: CalendarEvent) => {
    setEditingEventId(event.id);
    setNewEvent({ date: toDateInput(event.date), event: event.event, category: event.category });
    setIsAddEventModalOpen(true);
  };

  const getCategoryColor = (cat: CalendarCategory) => {
     switch(cat) {
       case 'ACADEMIC': return 'bg-blue-500';
       case 'HOLIDAY': return 'bg-amber-500';
       case 'EXAM': return 'bg-red-500';
       case 'SOCIAL': return 'bg-purple-500';
       case 'ADMINISTRATIVE': return 'bg-slate-500';
       default: return 'bg-slate-500';
     }
  };

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <CalendarIcon className="w-6 h-6 text-red-600" />
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">Academic Sessions</h1>
           </div>
           <p className="text-slate-500 font-medium max-w-xl">Manage university sessions, semesters, and the public academic calendar schedule.</p>
        </div>
        
        <Dialog open={isCreateModalOpen} onOpenChange={(open) => { setIsCreateModalOpen(open); if (!open) { setEditingSessionId(null); setNewSessionName(''); } }}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingSessionId(null); setNewSessionName(''); }} className="bg-slate-900 hover:bg-red-600 text-white rounded-2xl px-8 h-14 font-black uppercase tracking-widest text-[10px] transition-all shadow-xl shadow-slate-900/10 active:scale-95 flex gap-3">
              <Plus className="w-4 h-4" />
              New Academic Session
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden bg-white max-w-md">
            <div className="bg-slate-900 p-8 text-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-widest text-white">{editingSessionId ? 'Edit Session' : 'Add Session'}</DialogTitle>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mt-2">{editingSessionId ? 'Update the academic year name' : 'Initialize a new academic year'}</p>
              </DialogHeader>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Session Name</Label>
                <Input 
                  placeholder="e.g. 2024/2025" 
                  value={newSessionName}
                  onChange={(e) => setNewSessionName(e.target.value)}
                  className="rounded-2xl h-14 border-slate-100 bg-slate-50 font-black text-slate-900 text-lg placeholder:text-slate-200"
                />
              </div>
              <Button onClick={handleSaveSession} disabled={isSaving || !newSessionName.trim()} className="w-full bg-red-600 hover:bg-slate-900 text-white rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] transition-all flex gap-3">
                {isSaving ? 'Saving...' : editingSessionId ? 'Save Changes' : 'Create Session'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100/50">
           <div className="w-12 h-12 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin" />
           <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Registry...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sessions?.map((session) => (
            <div key={session.id} className="bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100/30 overflow-hidden transition-all hover:shadow-2xl hover:shadow-slate-200/50">
              {/* Session Row */}
              <div className="p-8 flex items-center justify-between">
                <div className="flex items-center gap-8">
                   <div 
                      onClick={() => setExpandedSession(expandedSession === session.id ? null : session.id)}
                      className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors group"
                   >
                      {expandedSession === session.id ? <ChevronUp className="w-5 h-5 text-slate-400 group-hover:text-red-600" /> : <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-red-600" />}
                   </div>
                   <div>
                      <div className="flex items-center gap-4 mb-1">
                         <h3 className="text-2xl font-black text-slate-900">{session.name}</h3>
                         {session.isActive && (
                           <div className="px-4 py-1.5 rounded-full bg-red-600 text-[9px] font-black uppercase tracking-widest text-white shadow-lg shadow-red-600/20">
                             Active Session
                           </div>
                         )}
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        Added {new Date(session.createdAt).toLocaleDateString()}
                      </p>
                   </div>
                </div>

                <div className="flex items-center gap-4">
                   <Button variant="outline" className="rounded-2xl h-12 px-4 text-slate-500 hover:text-blue-600" onClick={() => openEditSession(session)} aria-label={'Edit ' + session.name}>
                     <Pencil className="w-4 h-4 mr-2" /> Edit
                   </Button>
                   <Button 
                     onClick={() => handleToggleActive(session)}
                     variant="outline" 
                     className={cn(
                       "rounded-2xl h-12 px-6 font-black uppercase tracking-widest text-[9px] transition-all",
                       session.isActive ? "border-slate-100 text-slate-400 hover:text-red-600" : "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                     )}
                   >
                     {session.isActive ? 'Deactivate' : 'Set as Active'}
                   </Button>
                   
                   <Button 
                     variant="outline"
                     className="rounded-2xl h-12 px-6 font-black uppercase tracking-widest text-[9px] transition-all border-slate-100 text-slate-500 hover:text-blue-600 hover:border-blue-200"
                     onClick={(e) => {
                         e.stopPropagation();
                         setSelectedSession(session.id);
                         setEditingSemesterId(null);
                         setNewSemesterName('');
                         setIsAddSemesterModalOpen(true);
                     }}
                   >
                     Add Semester
                   </Button>
                   
                   <Button 
                     variant="outline" 
                     size="icon" 
                     className="w-12 h-12 rounded-2xl border-slate-100 text-slate-300 hover:text-red-600 hover:bg-red-50"
                     onClick={(e) => {
                         e.stopPropagation();
                         if (confirm('Delete session and all its data?')) deleteSession(session.id);
                     }}
                   >
                      <Trash2 className="w-5 h-5" />
                   </Button>
                </div>
              </div>

              {/* Expanded Area: Semesters & Events */}
              <AnimatePresence>
                {expandedSession === session.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-slate-50 bg-slate-50/30"
                  >
                    <div className="p-8 space-y-8">
                       {session.semesters?.length ? session.semesters.map((semester) => (
                         <div key={semester.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
                            <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-50">
                               <div>
                                  <h4 className="text-lg font-black text-slate-800 uppercase tracking-wider">{semester.name}</h4>
                                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">{semester.events?.length || 0} Scheduled Events</p>
                               </div>
                               <div className="flex gap-3">
                                  <Button 
                                    onClick={() => {
                                       setSelectedSemester(semester.id);
                                       setEditingEventId(null);
                                       setNewEvent({ date: '', event: '', category: 'ACADEMIC' });
                                       setIsAddEventModalOpen(true);
                                    }}
                                    className="bg-slate-900 hover:bg-[#e62627] text-white rounded-xl h-10 px-4 text-[9px] font-black uppercase tracking-widest flex gap-2"
                                  >
                                     <PlusCircle className="w-3.5 h-3.5" />
                                     Add Event
                                  </Button>
                                  <Button variant="ghost" size="icon" aria-label={'Edit ' + semester.name} onClick={() => openEditSemester(semester)} className="w-10 h-10 rounded-xl text-slate-500 hover:text-blue-600">
                                    <Pencil className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => {
                                      if (confirm('Delete semester?')) deleteSemester(semester.id);
                                    }}
                                    className="w-10 h-10 rounded-xl text-slate-300 hover:text-red-600 transition-colors"
                                  >
                                     <Trash2 className="w-4 h-4" />
                                  </Button>
                               </div>
                            </div>

                            <div className="space-y-3">
                               {semester.events?.length ? semester.events.map((event) => (
                                 <div key={event.id} className="flex flex-col md:flex-row md:items-center gap-6 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                                    <div className="md:w-56 shrink-0">
                                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">Timeline</span>
                                       <p className="text-sm font-black text-slate-900">{event.date}</p>
                                    </div>
                                    <div className="grow">
                                       <div className="flex items-center gap-3 mb-1">
                                          <div className={cn("w-2 h-2 rounded-full", getCategoryColor(event.category))} />
                                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{event.category}</span>
                                       </div>
                                       <p className="text-[15px] font-bold text-slate-700 group-hover:text-red-600 transition-colors">{event.event}</p>
                                    </div>
                                    <Button variant="ghost" size="icon" aria-label={'Edit ' + event.event} onClick={() => openEditEvent(event)} className="w-10 h-10 rounded-xl text-slate-500 hover:text-blue-600">
                                      <Pencil className="w-4 h-4" />
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      aria-label={'Delete ' + event.event}
                                      onClick={() => deleteEvent(event.id)}
                                      className="w-10 h-10 rounded-xl opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-600 transition-all"
                                    >
                                       <Trash2 className="w-4 h-4" />
                                    </Button>
                                 </div>
                               )) : (
                                 <div className="py-12 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-100 rounded-3xl opacity-40">
                                    <CalendarIcon className="w-8 h-8" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">No events scheduled</p>
                                 </div>
                               )}
                            </div>
                         </div>
                       )) : (
                          <div className="py-24 flex flex-col items-center justify-center gap-4 text-center opacity-40">
                             <AlertCircle className="w-12 h-12" />
                             <div>
                                <h4 className="text-xl font-black uppercase tracking-widest">No Semesters Defined</h4>
                                <p className="text-sm font-bold">Add a semester to start building the academic calendar</p>
                             </div>
                          </div>
                       )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}

      {/* Add Semester Modal */}
      <Dialog open={isAddSemesterModalOpen} onOpenChange={(open) => { setIsAddSemesterModalOpen(open); if (!open) { setEditingSemesterId(null); setNewSemesterName(''); } }}>
        <DialogContent className="rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden bg-white max-w-md">
           <div className="bg-slate-900 p-8 text-white">
             <DialogHeader>
               <DialogTitle className="text-2xl font-black uppercase tracking-widest">{editingSemesterId ? 'Edit Semester' : 'Define Semester'}</DialogTitle>
             </DialogHeader>
           </div>
           <div className="p-8 space-y-6">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Semester Name</Label>
                <Input 
                  placeholder="e.g. First Semester" 
                  value={newSemesterName}
                  onChange={(e) => setNewSemesterName(e.target.value)}
                  className="rounded-2xl h-14 bg-slate-50 font-black text-lg"
                />
              </div>
              <Button onClick={handleSaveSemester} disabled={isSaving || !newSemesterName.trim()} className="w-full bg-red-600 hover:bg-slate-900 text-white rounded-2xl h-14 font-black uppercase tracking-widest text-[10px]">
                {isSaving ? 'Saving...' : editingSemesterId ? 'Save Changes' : 'Add Semester'}
              </Button>
           </div>
        </DialogContent>
      </Dialog>

      {/* Add Event Modal */}
      <Dialog open={isAddEventModalOpen} onOpenChange={(open) => { setIsAddEventModalOpen(open); if (!open) { setEditingEventId(null); setNewEvent({ date: '', event: '', category: 'ACADEMIC' }); } }}>
        <DialogContent className="rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden bg-white max-w-lg">
           <div className="bg-[#e62627] p-8 text-white">
             <DialogHeader>
               <DialogTitle className="text-2xl font-black uppercase tracking-widest">{editingEventId ? 'Edit Milestone' : 'Schedule Milestone'}</DialogTitle>
             </DialogHeader>
           </div>
           <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Date Selection</Label>
                    <Input 
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                      className="rounded-2xl h-14 bg-slate-50 font-bold"
                    />
                 </div>
                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</Label>
                    <Select value={newEvent.category} onValueChange={(v: CalendarCategory) => setNewEvent(prev => ({ ...prev, category: v }))}>
                       <SelectTrigger className="rounded-2xl h-14 bg-slate-50 font-bold">
                          <SelectValue />
                       </SelectTrigger>
                       <SelectContent className="rounded-2xl p-2 border-none shadow-2xl">
                          <SelectItem value="ACADEMIC" className="rounded-xl p-3 font-bold">Academic</SelectItem>
                          <SelectItem value="HOLIDAY" className="rounded-xl p-3 font-bold text-amber-600">Holiday</SelectItem>
                          <SelectItem value="EXAM" className="rounded-xl p-3 font-bold text-red-600">Examination</SelectItem>
                          <SelectItem value="SOCIAL" className="rounded-xl p-3 font-bold text-purple-600">Social / Event</SelectItem>
                          <SelectItem value="ADMINISTRATIVE" className="rounded-xl p-3 font-bold text-slate-600">Administrative</SelectItem>
                       </SelectContent>
                    </Select>
                 </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Event Title</Label>
                <Input 
                  placeholder="e.g. Lectures Begin for Returning Students" 
                  value={newEvent.event}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, event: e.target.value }))}
                  className="rounded-2xl h-14 bg-slate-50 font-black"
                />
              </div>
              <Button onClick={handleSaveEvent} disabled={isSaving || !newEvent.date || !newEvent.event.trim()} className="w-full bg-slate-900 hover:bg-red-600 text-white rounded-2xl h-14 font-black uppercase tracking-widest text-[10px]">
                {isSaving ? 'Saving...' : editingEventId ? 'Save Changes' : 'Add Milestone to Calendar'}
              </Button>
           </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
