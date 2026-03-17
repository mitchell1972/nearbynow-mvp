'use client';
import BottomNav from '@/components/BottomNav';
import { mockPosts, categoryColors } from '@/data/posts';
import { MapPin, Clock, Eye, Zap, List, Map as MapIcon } from 'lucide-react';
import { useState } from 'react';

export default function MapPage() {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');
  const selected = mockPosts.find(p => p.id === selectedPost);

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="sticky top-0 bg-slate-900/95 backdrop-blur-lg z-40 border-b border-slate-800 px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">Nearby Map</h1>
          <div className="flex bg-slate-800 rounded-lg p-1">
            <button onClick={() => setView('map')} className={`px-3 py-1 rounded text-xs font-medium ${view === 'map' ? 'bg-orange-500 text-white' : 'text-slate-400'}`}><MapIcon size={14} /></button>
            <button onClick={() => setView('list')} className={`px-3 py-1 rounded text-xs font-medium ${view === 'list' ? 'bg-orange-500 text-white' : 'text-slate-400'}`}><List size={14} /></button>
          </div>
        </div>
      </div>

      {view === 'map' ? (
        <div className="max-w-lg mx-auto">
          {/* Map Placeholder */}
          <div className="relative bg-slate-800 mx-4 mt-4 rounded-2xl overflow-hidden" style={{ height: '60vh' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800">
              {/* Grid lines to simulate map */}
              <div className="absolute inset-0 opacity-10">
                {Array.from({length: 20}).map((_, i) => (
                  <div key={`h${i}`} className="absolute w-full border-t border-slate-500" style={{top: `${i * 5}%`}} />
                ))}
                {Array.from({length: 20}).map((_, i) => (
                  <div key={`v${i}`} className="absolute h-full border-l border-slate-500" style={{left: `${i * 5}%`}} />
                ))}
              </div>
              {/* Map pins */}
              {mockPosts.slice(0, 10).map((post, i) => {
                const x = 15 + (i * 7) % 70;
                const y = 10 + (i * 11) % 75;
                return (
                  <button key={post.id} onClick={() => setSelectedPost(post.id)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${selectedPost === post.id ? 'scale-125 z-10' : 'hover:scale-110'}`}
                    style={{ left: `${x}%`, top: `${y}%` }}>
                    <div className={`w-8 h-8 rounded-full ${categoryColors[post.category]} flex items-center justify-center text-sm shadow-lg ${selectedPost === post.id ? 'ring-2 ring-white' : ''}`}>
                      {post.businessLogo}
                    </div>
                  </button>
                );
              })}
              {/* User location */}
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
                <div className="absolute inset-0 w-4 h-4 bg-blue-500 rounded-full animate-ping opacity-40" />
              </div>
              <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-slate-300">
                <MapPin size={12} className="inline mr-1" /> NYC • {mockPosts.length} deals nearby
              </div>
            </div>
          </div>
          {/* Selected Post Detail */}
          {selected && (
            <div className="mx-4 mt-3 bg-slate-800 rounded-xl p-4 border border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl">{selected.businessLogo}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-white">{selected.title}</h3>
                  <p className="text-xs text-slate-400">{selected.businessName} • {selected.distance}</p>
                </div>
                <button className="bg-gradient-to-r from-orange-500 to-rose-500 text-white text-xs font-bold px-3 py-2 rounded-full flex items-center gap-1"><Zap size={12} /> Go</button>
              </div>
              <p className="text-sm text-slate-400">{selected.description}</p>
              <div className="flex gap-3 mt-2 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Eye size={12} /> {selected.views} views</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {Math.floor(selected.expiresIn / 60)}h {selected.expiresIn % 60}m left</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-lg mx-auto px-4 mt-4 space-y-2">
          {mockPosts.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)).map(post => (
            <div key={post.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl flex-shrink-0">{post.businessLogo}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-white text-sm truncate">{post.title}</h3>
                <p className="text-xs text-slate-400">{post.businessName} • {post.distance}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className={`${categoryColors[post.category]} text-white text-xs px-2 py-0.5 rounded-full`}>{post.category}</span>
                <p className="text-xs text-slate-500 mt-1"><Clock size={10} className="inline" /> {Math.floor(post.expiresIn / 60)}h</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
