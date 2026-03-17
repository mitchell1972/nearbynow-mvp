'use client';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import PostCard from '@/components/PostCard';
import { mockPosts, categoryLabels } from '@/data/posts';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('nearest');

  const categories = ['all', ...Object.keys(categoryLabels)];
  let filtered = activeCategory === 'all' ? mockPosts : mockPosts.filter(p => p.category === activeCategory);

  if (sortBy === 'expiring') filtered = [...filtered].sort((a, b) => a.expiresIn - b.expiresIn);
  if (sortBy === 'popular') filtered = [...filtered].sort((a, b) => b.views - a.views);
  if (sortBy === 'nearest') filtered = [...filtered].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-slate-900/95 backdrop-blur-lg z-40 border-b border-slate-800">
        <div className="max-w-lg mx-auto px-4 pt-4 pb-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">NearbyNow</h1>
              <div className="flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} /> New York City</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 flex items-center justify-center text-xs font-bold">MN</div>
            </div>
          </div>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="Search nearby deals..." className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"><SlidersHorizontal size={16} /></button>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${activeCategory === cat ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
                {cat === 'all' ? '🔥 All' : categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sort Bar */}
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <p className="text-sm text-slate-400"><span className="font-bold text-white">{filtered.length}</span> deals nearby</p>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-300">
          <option value="nearest">Nearest</option>
          <option value="expiring">Expiring Soon</option>
          <option value="popular">Most Popular</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {/* Feed */}
      <div className="max-w-lg mx-auto px-4 space-y-3">
        {filtered.map(post => <PostCard key={post.id} post={post} />)}
      </div>

      <BottomNav />
    </div>
  );
}
