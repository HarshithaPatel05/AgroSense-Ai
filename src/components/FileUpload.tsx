import React, { useState } from 'react';
import { Upload, X, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { uploadFile, getPublicUrl } from '../utils/storageUtils';

interface FileUploadProps {
  bucket: string;
  onUploadComplete: (url: string) => void;
  label?: string;
  allowedTypes?: string[];
  maxSizeMB?: number;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  bucket,
  onUploadComplete,
  label = "Upload File",
  allowedTypes = ['image/*', 'application/pdf'],
  maxSizeMB = 5,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File size exceeds ${maxSizeMB}MB`);
      return;
    }

    setFileName(file.name);
    setError(null);
    setIsUploading(true);

    try {
      const timestamp = Date.now();
      const path = `${timestamp}_${file.name}`;
      await uploadFile(bucket, path, file);
      const url = getPublicUrl(bucket, path);
      
      setPreview(url);
      onUploadComplete(url);
    } catch (err: any) {
      console.error("Upload error:", err);
      setError(err.message || "Failed to upload file");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-black text-sage-400 uppercase tracking-widest block">{label}</label>
      
      <div 
        className={`relative border-2 border-dashed rounded-2xl p-6 transition-all group ${
          preview ? 'border-primary-100 bg-primary-50/10' : 'border-sage-100 bg-sage-50/30 hover:bg-sage-50'
        }`}
      >
        {preview ? (
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 overflow-hidden">
                {preview.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <FileText className="w-6 h-6" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-black text-sage-900 truncate">{fileName}</p>
                <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Uploaded Successfully
                </p>
              </div>
            </div>
            <button 
              onClick={() => { setPreview(null); setFileName(null); }}
              className="p-2 hover:bg-red-50 text-sage-300 hover:text-red-500 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept={allowedTypes.join(',')}
              disabled={isUploading}
            />
            <div className={`w-12 h-12 mx-auto rounded-2xl bg-white border border-sage-100 flex items-center justify-center text-sage-400 group-hover:text-primary-600 transition-colors ${isUploading ? 'animate-pulse' : ''}`}>
              {isUploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Upload className="w-6 h-6" />}
            </div>
            <p className="mt-3 text-sm font-bold text-sage-600">
              {isUploading ? 'Uploading file...' : 'Click or drag to upload'}
            </p>
            <p className="text-[10px] text-sage-400 mt-1 uppercase tracking-widest font-black">
              Max {maxSizeMB}MB | {allowedTypes.join(', ').replace('/*', '')}
            </p>
          </div>
        )}
      </div>
      
      {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{error}</p>}
    </div>
  );
};
