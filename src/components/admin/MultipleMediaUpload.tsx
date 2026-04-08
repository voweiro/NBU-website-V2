'use client';

import { useState, useRef } from 'react';
import { useUploadMediaMutation } from '@/store/services/mediaService';
import { 
  Loader2, 
  AlertCircle, 
  X, 
  Plus,
} from 'lucide-react';
import { cn, resolveImageUrl } from '@/lib/utils';
import Image from 'next/image';

interface MultipleMediaUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  className?: string;
}

export default function MultipleMediaUpload({
  value = [],
  onChange,
  label = 'Photo Gallery',
  className,
}: MultipleMediaUploadProps) {
  const [uploadMedia, { isLoading }] = useUploadMediaMutation();
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setError(null);
    const newUrls = [...value];

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError(`File ${file.name} is not an image.`);
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError(`File ${file.name} is too large (>10MB).`);
        continue;
      }

      const formData = new FormData();
      formData.append('file', file);

      try {
        const result = await uploadMedia(formData).unwrap();
        newUrls.push(result.url);
      } catch (err) {
        console.error('Upload failed:', err);
        setError('Failed to upload some files.');
      }
    }

    onChange(newUrls);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    const newUrls = [...value];
    newUrls.splice(index, 1);
    onChange(newUrls);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between px-2">
        <p className="text-xs font-black uppercase text-slate-500 tracking-wider font-outfit">{label}</p>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{value.length} Images Selected</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Existing Images */}
        {value.map((url, index) => (
          <div 
            key={`${url}-${index}`}
            className="group relative aspect-square rounded-[2rem] overflow-hidden border-4 border-white shadow-md bg-slate-100 animate-in zoom-in-50 duration-300"
          >
            <Image 
              src={resolveImageUrl(url)} 
              alt={`Gallery ${index}`} 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                type="button"
                onClick={() => removeImage(index)}
                className="w-10 h-10 rounded-full bg-white text-red-600 flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}

        {/* Upload Trigger */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className={cn(
            "aspect-square rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center p-6 transition-all duration-300",
            isLoading 
              ? "bg-slate-50 border-slate-200" 
              : "border-slate-200 hover:border-brand-red/50 hover:bg-red-50/10 bg-slate-50/50 group"
          )}
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple 
            accept="image/*"
            className="hidden"
          />
          
          {isLoading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-brand-red" />
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 animate-pulse">Uploading...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-brand-red group-hover:scale-110 transition-all duration-300 font-outfit">
                <Plus className="w-5 h-5" />
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Add Photo</p>
            </div>
          )}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 px-2 animate-in fade-in slide-in-from-top-1">
           <AlertCircle className="w-4 h-4" />
           <span className="text-[10px] font-black uppercase tracking-widest">{error}</span>
        </div>
      )}
    </div>
  );
}
