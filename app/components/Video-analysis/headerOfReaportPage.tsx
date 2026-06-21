"use client";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import Link from "next/link";
export default function HeaderOfReaportPage() {
  return (
    <div className="header flex justify-between items-start">
      <div className="flex items-center gap-4">
        <Link
          href="/video-analysis"
          className="    hover:bg-white/5 transition-colors"
          title="Back to Video Analysis"
        >
          <ArrowLeft
            size={23}
            className="text-secondarytx hover: transition-colors"
          />
        </Link>

          <h1 className=" text-2xl "> Fc Barcelona Vs Real madrid</h1>
      <div>
        <p>Analyzed on January 28, 2026 • 1:45 clip duration</p>
      </div>
      </div>
      <div className="flex gap-4">
        <button className="border border-secondarytx hover:bg-secondarytx/24 hover:border-0  flex items-center gap-2 px-6 py-3 rounded-xl transition-all hover:cursor-pointer shadow-lg shadow-blue-600/20">
          <Share2></Share2>

          <span className="font-semibold"> Share</span>
        </button>
        <button className="border border-secondarytx hover:bg-secondarytx/24 hover:border-0  flex items-center gap-2 px-6 py-3 rounded-xl transition-all hover:cursor-pointer shadow-lg shadow-blue-600/20">
          <Download></Download>

          <span className="font-semibold"> Export PDF</span>
        </button>
      </div>
    </div>
  );
}
