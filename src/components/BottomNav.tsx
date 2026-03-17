'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, MapPin, PlusCircle, Activity, User } from 'lucide-react';

const basePath = '/nearbynow-mvp';

const navItems = [
  { href: '/', label: 'Explore', icon: Compass },
  { href: '/map/', label: 'Map', icon: MapPin },
  { href: '/post/', label: 'Post', icon: PlusCircle },
  { href: '/business/', label: 'Activity', icon: Activity },
  { href: '/profile/', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-800/95 backdrop-blur-lg border-t border-slate-700 z-50 safe-area-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map(item => {
          const fullPath = basePath + item.href;
          const isActive = pathname === fullPath || pathname === fullPath.slice(0, -1);
          const Icon = item.icon;
          const isPost = item.label === 'Post';
          return (
            <Link key={item.href} href={item.href} className={`flex flex-col items-center py-2 px-3 text-xs transition-colors ${isPost ? '' : isActive ? 'text-orange-400' : 'text-slate-400 hover:text-slate-200'}`}>
              {isPost ? (
                <div className="w-12 h-12 -mt-6 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <Icon size={24} className="text-white" />
                </div>
              ) : (
                <Icon size={22} />
              )}
              <span className={`mt-1 ${isPost ? 'text-orange-400 font-medium' : ''}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
