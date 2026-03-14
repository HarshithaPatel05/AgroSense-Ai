import React from 'react';
import { FileUpload } from './FileUpload';
import { Camera, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  bucket: 'crop-images' | 'kyc-documents';
  onUploadComplete: (url: string) => void;
  value?: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ label, bucket, onUploadComplete, value }) => {
  return (
    <div className="space-y-3">
      <label className="text-xs font-black text-sage-400 uppercase tracking-widest">{label}</label>
      
      {value ? (
        <div className="relative group rounded-3xl overflow-hidden aspect-video border-2 border-primary-100">
          <img src={value} alt="Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
            <button 
              onClick={() => onUploadComplete('')}
              className="px-4 py-2 bg-white text-primary-950 text-xs font-black rounded-xl shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform"
            >
              Change Photo
            </button>
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-1.5 rounded-full shadow-lg">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <FileUpload 
            bucket={bucket} 
            onUploadComplete={onUploadComplete}
            maxSizeMB={5}
            allowedTypes={['image/jpeg', 'image/png', 'image/webp']}
          />
          <div className="flex items-center gap-4 px-4 py-3 bg-sage-50 rounded-2xl border border-sage-100 border-dashed">
            <div className="p-2 bg-white rounded-xl text-sage-400">
               <Camera className="w-5 h-5" />
            </div>
            <p className="text-[10px] text-sage-500 font-bold leading-tight">
              Tip: Ensure photos are clear and well-lit. Max size 5MB.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
