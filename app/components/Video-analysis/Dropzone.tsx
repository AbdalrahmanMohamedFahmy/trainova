"use client";
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UploadCloud, FileVideo, CheckCircle2 } from "lucide-react";

export function VideoUploadModal() {
  const [isUploading, setIsUploading] = useState(false);
  const [progress] = useState(0);
  const [uploadComplete] = useState(false);

  // هنا هنحط الفانكشن اللي بتبعت لـ Cloudinary
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setIsUploading(true);
    // Logic الرفع بـ fetch أو axios
    // تحديث الـ setProgress
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500  px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20">
          <UploadCloud size={20} />
          Upload New Match
        </button>
      </DialogTrigger>

      <DialogContent className="bg-secondarybg border-white/10 sm:max-w-[500px] rounded-3xl p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-xl ">Upload Match Video</DialogTitle>
          <p className="text-secondarytx text-sm">Upload the MP4 match file to start AI analysis.</p>
        </DialogHeader>

        <div className="p-6">
          {!isUploading && !uploadComplete ? (
            // منطقة السحب والإفلات
            <div 
              className="border-2 border-dashed border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer group"
              onDrop={(e) => { e.preventDefault(); /* Handle Drop */ }}
              onDragOver={(e) => e.preventDefault()}
            >
              <div className="p-4 bg-blue-500/10 rounded-full text-blue-500 group-hover:scale-110 transition-transform">
                <FileVideo size={32} />
              </div>
              <div className="text-center">
                <p className=" font-medium">Click to upload or drag and drop</p>
                <p className="text-secondarytx text-xs mt-1">MP4, MOV or AVI (Max. 500MB)</p>
              </div>
              <input type="file" className="hidden" id="video-upload" onChange={handleUpload} />
              <label htmlFor="video-upload" className="absolute inset-0 cursor-pointer" />
            </div>
          ) : isUploading ? (
            // حالة التحميل
            <div className="py-10 text-center space-y-4">
              <div className="relative w-24 h-24 mx-auto">
                {/* سبينر بسيط أو Progress Circle */}
                <div className="absolute inset-0 border-4 border-white/5 rounded-full"></div>
                <div 
                   className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"
                ></div>
                <div className="absolute inset-0 flex items-center justify-center  font-bold text-sm">
                  {progress}%
                </div>
              </div>
              <p className=" font-medium">Uploading to Cloudinary...</p>
              <p className="text-secondarytx text-xs">Don&apos;t close this window until finish.</p>
            </div>
          ) : (
            // حالة اكتمال الرفع
            <div className="py-10 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-1">
                <p className=" font-bold text-lg">Upload Successful!</p>
                <p className="text-secondarytx text-sm">The video is being processed by AI.</p>
              </div>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4  bg-white/5 hover:bg-white/10 px-6 py-2 rounded-xl text-sm transition-all"
              >
                Go to Match List
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}