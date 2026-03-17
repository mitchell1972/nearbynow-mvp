'use client';
import BottomNav from '@/components/BottomNav';
import { User, Settings, Bell, Shield, LogOut, ChevronRight, Star, MapPin, Clock } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="max-w-lg mx-auto px-4 pt-8">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 flex items-center justify-center mx-auto mb-3 text-2xl font-bold">MN</div>
          <h1 className="text-xl font-bold text-white">Mitchell N.</h1>
          <p className="text-sm text-slate-400 flex items-center justify-center gap-1"><MapPin size={14} /> New York City</p>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Star size={12} className="text-orange-400" /> 24 saved</span>
            <span className="flex items-center gap-1"><Clock size={12} /> Joined Mar 2024</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
            <p className="text-2xl font-bold text-white">47</p>
            <p className="text-xs text-slate-400">Deals Used</p>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
            <p className="text-2xl font-bold text-orange-400">$312</p>
            <p className="text-xs text-slate-400">Saved</p>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-xs text-slate-400">Favorites</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden mb-4">
          {[
            { icon: User, label: 'Edit Profile', desc: 'Name, photo, location' },
            { icon: Bell, label: 'Notifications', desc: 'Deal alerts, nearby posts' },
            { icon: Settings, label: 'Preferences', desc: 'Categories, distance radius' },
            { icon: Shield, label: 'Privacy & Security', desc: 'Location, data sharing' },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center gap-4 px-4 py-4 hover:bg-slate-700 transition-colors border-b border-slate-700 last:border-0">
              <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center"><item.icon size={18} className="text-slate-300" /></div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <ChevronRight size={16} className="text-slate-600" />
            </button>
          ))}
        </div>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <button className="w-full flex items-center gap-4 px-4 py-4 hover:bg-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center"><LogOut size={18} className="text-red-400" /></div>
            <span className="text-sm font-medium text-red-400">Sign Out</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
