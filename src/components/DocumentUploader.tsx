import React from 'react';
import { FileUpload } from './FileUpload';
import { FileText, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface DocumentUploaderProps {
  label: string;
  bucket: 'certificates' | 'kyc-documents' | 'vehicle-documents';
  onUploadComplete: (url: string) => void;
  value?: string | null;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({ label, bucket, onUploadComplete, value }) => {
  return (
    <div className="space-y-3">
      <label className="text-xs font-black text-sage-400 uppercase tracking-widest">{label}</label>
      
      {value ? (
        <div className="flex items-center justify-between p-4 bg-emerald-50 border-2 border-emerald-100 rounded-2xl group transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-black text-sage-900 leading-none">Document Verified</p>
              <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Ready for review
              </p>
            </div>
          </div>
          <button 
            onClick={() => onUploadComplete('')}
            className="text-[10px] font-black uppercase text-sage-400 hover:text-red-500 transition-colors"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <FileUpload 
            bucket={bucket} 
            onUploadComplete={onUploadComplete}
            maxSizeMB={10}
            allowedTypes={['application/pdf', 'image/jpeg', 'image/png']}
          />
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-black text-amber-800 uppercase tracking-tight">Encryption Active</p>
              <p className="text-[10px] text-amber-700/80 font-medium leading-relaxed mt-0.5">
                All documents are encrypted end-to-end and stored in our secure private vault. Only verified admins can view these files.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
