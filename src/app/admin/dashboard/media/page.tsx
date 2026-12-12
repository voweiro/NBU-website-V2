'use client';

import AdminDataState from '@/components/admin/AdminDataState';

import AdminPageHeader, { adminPrimaryAction } from '@/components/admin/AdminPageHeader';

import { useState, useRef } from 'react';
import { useGetMediaQuery, useUploadMediaMutation } from '@/store/services/mediaService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, UploadCloud, Copy, Check } from 'lucide-react';

export default function MediaPage() {
  const { data: media, isLoading, isError, refetch } = useGetMediaQuery();
  const [uploadMedia, { isLoading: isUploading }] = useUploadMediaMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const file = e.target.files[0];
    
    // Check file size (e.g. max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large. Max size is 10MB.");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      await uploadMedia(formData).unwrap();
      refetch(); // Refetch to get the latest media
      if (fileInputRef.current) {
          fileInputRef.current.value = '';
      }
    } catch (err: unknown) {
      const errorData = err as { data?: { error?: string } };
      alert(errorData?.data?.error || 'Failed to upload file');
    }
  };

  const copyToClipboard = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatSize = (bytes: number) => {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <AdminPageHeader title="Media Library" description="Upload and manage images and PDFs used across the website.">
        <div>
           <Input 
             type="file" 
             className="hidden" 
             ref={fileInputRef} 
             onChange={handleFileChange}
             accept="image/*,application/pdf"
           />
           <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className={adminPrimaryAction}>
             {isUploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <UploadCloud className="w-4 h-4 mr-2" />}
             Upload File
           </Button>
        </div>
      </AdminPageHeader>

      {/* Media Grid */}
      {isLoading ? (
        <AdminDataState loading title="Loading media files…" />
      ) : isError ? (
        <AdminDataState title="Couldn’t load media files" detail="Try reloading this section." onRetry={() => { void refetch(); }} />
      ) : !media?.length ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-16 text-center">
             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <UploadCloud className="w-8 h-8 text-slate-400" />
             </div>
          <p className="text-slate-500 font-medium mb-1">Your library is empty</p>
          <p className="text-slate-400 text-sm mb-4">Upload images or documents to use them in your CMS.</p>
           <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
               Browse Files
           </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
           {media.map((item) => (
             <Card key={item.id} className="overflow-hidden group border-slate-200 shadow-sm hover:shadow-md transition-shadow">
               <div className="relative aspect-square bg-slate-100 flex items-center justify-center p-4">
                  {item.mimetype.startsWith('image/') ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.url} alt={item.filename} className="max-w-full max-h-full object-contain" />
                  ) : (
                      <div className="text-slate-400 flex flex-col items-center">
                          <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs font-bold uppercase tracking-wider">{item.filename.split('.').pop()}</span>
                      </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <Button 
                         variant="secondary" 
                         size="sm" 
                         className="shadow-lg font-bold"
                         onClick={() => copyToClipboard(item.url, item.id)}
                      >
                         {copiedId === item.id ? <Check className="w-4 h-4 mr-1.5 text-emerald-500" /> : <Copy className="w-4 h-4 mr-1.5" />}
                         {copiedId === item.id ? 'Copied' : 'Copy URL'}
                      </Button>
                  </div>
               </div>
               <CardContent className="p-3">
                  <p className="text-xs font-semibold text-slate-800 truncate mb-1" title={item.filename}>{item.filename}</p>
                  <div className="flex items-center justify-between mt-2">
                     <Badge variant="outline" className="text-[10px] text-slate-500 font-medium px-1.5 py-0">
                         {formatSize(item.size)}
                     </Badge>
                     <span className="text-[10px] text-slate-400">
                         {new Date(item.createdAt).toLocaleDateString()}
                     </span>
                  </div>
               </CardContent>
             </Card>
           ))}
        </div>
      )}
    </div>
  );
}
