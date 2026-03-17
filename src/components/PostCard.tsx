'use client';
import { useState, useEffect } from 'react';
import { Clock, Eye, MapPin, Zap } from 'lucide-react';
import { Post, categoryColors } from '@/data/posts';

export default function PostCard({ post }: { post: Post }) {
  const [timeLeft, setTimeLeft] = useState(post.expiresIn);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 60000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 60);
  const mins = timeLeft % 60;
  const isUrgent = timeLeft <= 60;

  return (
    <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-orange-500/50 transition-all group">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl">{post.businessLogo}</div>
            <div>
              <p className="text-sm font-medium text-slate-300">{post.businessName}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <MapPin size={12} /> {post.distance}
              </div>
            </div>
          </div>
          <span className={`${categoryColors[post.category]} text-white text-xs px-2 py-1 rounded-full font-medium`}>
            {post.category}
          </span>
        </div>
        <h3 className="font-bold text-white text-lg mb-1 group-hover:text-orange-400 transition-colors">{post.title}</h3>
        <p className="text-sm text-slate-400 mb-3 line-clamp-2">{post.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Eye size={12} /> {post.views}</span>
            <span className={`flex items-center gap-1 ${isUrgent ? 'text-red-400 font-medium' : ''}`}>
              <Clock size={12} /> {hours > 0 ? `${hours}h ${mins}m` : `${mins}m`}
            </span>
          </div>
          <button className="bg-gradient-to-r from-orange-500 to-rose-500 text-white text-xs font-bold px-4 py-2 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-1">
            <Zap size={12} /> Act Now
          </button>
        </div>
      </div>
    </div>
  );
}
