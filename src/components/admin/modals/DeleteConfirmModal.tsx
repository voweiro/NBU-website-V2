'use client';

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  itemName?: string;
  isLoading?: boolean;
}

/**
 * DeleteConfirmModal - Simplified for maximum reliability.
 * Uses standard Radix UI behavior to prevent screen-locking bugs.
 */
export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  itemName = 'item',
  isLoading = false,
}: DeleteConfirmModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[420px] bg-white rounded-[2rem] border-none shadow-2xl p-0 max-h-[calc(100dvh-2rem)] overflow-y-auto outline-none">
        <div className="flex flex-col items-center p-4 text-center sm:p-6">
          <div className="w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          
          <DialogTitle className="text-2xl font-black text-slate-900">{title}</DialogTitle>
          <DialogDescription className="text-slate-500 text-sm mt-3 leading-relaxed">
            Are you sure you want to delete <span className="font-bold text-slate-900">&quot;{itemName}&quot;</span>? This action cannot be undone and will remove the record permanently.
          </DialogDescription>
        </div>

        <div className="p-6 pt-2 flex flex-col sm:flex-row gap-3">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 font-bold text-slate-500 rounded-2xl h-12"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            variant="destructive"
            className="flex-1 font-bold rounded-2xl h-12 bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20"
          >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Delete Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
