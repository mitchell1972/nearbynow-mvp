'use client';
import BottomNav from '@/components/BottomNav';
import { mockPosts, mockBusinesses } from '@/data/posts';
import { BarChart3, Eye, MousePointerClick, TrendingUp, Clock, CheckCircle, QrCode } from 'lucide-react';

export default function BusinessDashboard() {
  const business = mockBusinesses[0];
  const activePosts = mockPosts.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="sticky top-0 bg-slate-900/95 backdrop-blur-lg z-40 border-b border-slate-800 px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white flex items-center gap-2"><BarChart3 className="text-orange-400" /> Business Dashboard</h1>
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-sm">🍕</div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2"><Eye size={16} className="text-blue-400" /><span className="text-xs text-slate-400">Total Views</span></div>
            <p className="text-2xl font-bold text-white">{business.totalViews.toLocaleString()}</p>
            <span className="text-xs text-emerald-400 flex items-center gap-1"><TrendingUp size={12} /> +12.5%</span>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2"><MousePointerClick size={16} className="text-orange-400" /><span className="text-xs text-slate-400">Total Clicks</span></div>
            <p className="text-2xl font-bold text-white">{business.totalClicks.toLocaleString()}</p>
            <span className="text-xs text-emerald-400 flex items-center gap-1"><TrendingUp size={12} /> +8.3%</span>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2"><BarChart3 size={16} className="text-purple-400" /><span className="text-xs text-slate-400">CTR</span></div>
            <p className="text-2xl font-bold text-white">{((business.totalClicks / business.totalViews) * 100).toFixed(1)}%</p>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2"><CheckCircle size={16} className="text-emerald-400" /><span className="text-xs text-slate-400">Active Posts</span></div>
            <p className="text-2xl font-bold text-white">{activePosts.length}</p>
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
          <h3 className="font-bold text-white mb-4">Weekly Engagement</h3>
          <div className="flex items-end justify-between gap-2 h-32">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const heights = [45, 62, 38, 78, 55, 90, 72];
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-gradient-to-t from-orange-500 to-rose-500 rounded-t-lg transition-all" style={{ height: `${heights[i]}%` }} />
                  <span className="text-xs text-slate-500">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Posts */}
        <div>
          <h3 className="font-bold text-white mb-3">Active Posts</h3>
          <div className="space-y-2">
            {activePosts.map(post => (
              <div key={post.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white text-sm">{post.title}</h4>
                  <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded-full">Active</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1"><Eye size={12} /> {post.views}</span>
                    <span className="flex items-center gap-1"><MousePointerClick size={12} /> {post.clicks}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {Math.floor(post.expiresIn / 60)}h left</span>
                  </div>
                  <button className="text-orange-400 hover:text-orange-300"><QrCode size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
