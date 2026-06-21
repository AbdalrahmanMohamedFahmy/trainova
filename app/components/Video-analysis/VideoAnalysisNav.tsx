"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MatchNavigation({ matchId }: { matchId: string }) {
  const pathname = usePathname();

  const tabs = [
    
    { name: 'Overview', href: `/video-analysis/${matchId}` },
    { name: 'Strengths & Weaknesses', href: `/video-analysis/${matchId}/strengths` },
    { name: 'Dangerous Players', href: `/video-analysis/${matchId}/players` },
    { name: 'Tactical Plan', href: `/video-analysis/${matchId}/tactics` },
  ];

  return (
    <nav className="flex gap-8 border-b border-white/10 px-2 transition-all">
      {tabs.map((tab) => {
        // نتحقق إذا كان الرابط الحالي هو الرابط النشط
        const isActive = pathname === tab.href;

        return (
          <Link
            key={tab.name}
            href={tab.href}
            className={`relative pb-3 text-sm font-medium transition-all duration-200 hover: ${
              isActive 
                ? '' 
                : 'text-secondarytx opacity-50 hover:opacity-100'
            }`}
          >
            {tab.name}
            
            {/* الخط السفلي المتحرك للتبويب النشط */}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}