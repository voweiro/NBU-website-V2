'use client';

import { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  onSave?: () => void;
  saveLabel?: string;
  isLoading?: boolean;
  maxWidth?: string;
  showFooter?: boolean;
}

/**
 * AdminModal - A robust, standard modal for admin forms.
 * Simplified to use standard Shadcn/Radix behavior for maximum reliability.
 */
export default function AdminModal({
  isOpen,
  onClose,
  title,
  description,
  children,
  onSave,
  saveLabel = 'Save Changes',
  isLoading = false,
  maxWidth = 'sm:max-w-[600px]',
  showFooter = true,
}: AdminModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className={cn(
          "bg-white border-none shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto p-0 rounded-2xl outline-none", 
          maxWidth
        )}
      >
        <div className="p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
              {title}
            </DialogTitle>
            {description && (
              <DialogDescription className="text-slate-500 text-sm md:text-base font-medium mt-2">
                {description}
              </DialogDescription>
            )}
          </DialogHeader>

          <div className="py-2 max-h-[60vh] overflow-y-auto custom-scrollbar px-1">
            {children}
          </div>
        </div>

        {showFooter && (
          <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3 px-8 pb-8">
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
              <Button 
                variant="ghost" 
                onClick={onClose} 
                disabled={isLoading} 
                className="font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest text-[10px] px-6 h-12"
              >
                Cancel
              </Button>
              {onSave && (
                <Button
                  onClick={onSave}
                  disabled={isLoading}
                  className="bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-widest text-[10px] px-10 h-12 rounded-2xl shadow-xl shadow-red-600/20 transition-all active:scale-95"
                >
                  {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {saveLabel}
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
