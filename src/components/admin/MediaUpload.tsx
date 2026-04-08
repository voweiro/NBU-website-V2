'use client';

import { useState, useRef } from 'react';
import { useUploadMediaMutation } from '@/store/services/mediaService';
import { Button } from '@/components/ui/button';
import { Loader2, Upload, CloudUpload, CheckCircle2, AlertCircle, X, FileText } from 'lucide-react';
import { cn, resolveImageUrl } from '@/lib/utils';

interface MediaUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
  accept?: string;
  typeLabel?: string;
}

export default function MediaUpload({
  value,
  onChange,
  label = 'Upload File',
  className,
  accept = 'image/*',
  typeLabel = 'PNG, JPG or GIF (max. 5MB)'
}: MediaUploadProps) {
  const [uploadMedia, { isLoading }] = useUploadMediaMutation();
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Optional: Basic validation
    if (accept.includes('image/') && !file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 15 * 1024 * 1024) { // Increased to 15MB for documents
      setError('File size must be less than 15MB');
      return;
    }

    setError(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const result = await uploadMedia(formData).unwrap();
      onChange(result.url);
    } catch (err) {
      console.error('Upload failed:', err);
      setError('Failed to upload file. Please try again.');
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isImage = value && /\.(jpeg|jpg|gif|png|webp|svg|avif)(\?.*)?$/i.test(value);

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2">{label}</p>
      
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative group cursor-pointer border-2 border-dashed rounded-[2rem] transition-all duration-300 min-h-[160px] flex flex-col items-center justify-center p-6 bg-slate-50/50",
          value ? "border-emerald-500/30 bg-emerald-50/10" : "border-slate-200 hover:border-red-500/50 hover:bg-slate-50",
          isLoading && "pointer-events-none opacity-60"
        )}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={accept}
          className="hidden"
        />

        {isLoading ? (
          <div className="flex flex-col items-center gap-3">
             <div className="relative">
                <Loader2 className="w-10 h-10 animate-spin text-red-600" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <CloudUpload className="w-4 h-4 text-red-600" />
                </div>
             </div>
             <p className="text-xs font-bold text-slate-500 animate-pulse uppercase tracking-widest">Uploading to S3...</p>
          </div>
        ) : value ? (
          <div className="w-full h-full flex flex-col items-center">
             <div className="relative group/preview max-w-[200px] w-full min-h-[100px] flex items-center justify-center bg-white rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                {isImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={resolveImageUrl(value)} alt="Uploaded" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center p-4">
                    <FileText className="w-8 h-8 text-emerald-500 mb-2" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate max-w-[150px]">
                      {value?.split('/').pop()}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center">
                   <Button 
                    type="button"
                    variant="destructive" 
                    size="sm" 
                    onClick={clearImage}
                    className="h-8 rounded-lg"
                   >
                     <X className="w-4 h-4 mr-1" />
                     Remove
                   </Button>
                </div>
             </div>
             <div className="mt-4 flex items-center gap-2 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Ready to save</span>
             </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Click or Drag to Upload</p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-black">{typeLabel}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute -bottom-8 left-0 flex items-center gap-2 text-red-600 animate-in fade-in slide-in-from-top-1">
             <AlertCircle className="w-4 h-4" />
             <span className="text-[10px] font-bold uppercase tracking-widest">{error}</span>
          </div>
        )}
      </div>
    </div>
  );
}
