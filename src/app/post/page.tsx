'use client';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { PlusCircle, Image, Clock, Tag, Send, CheckCircle } from 'lucide-react';

export default function CreatePostPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-900 pb-24 flex items-center justify-center">
        <div className="text-center px-8">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-emerald-400" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Post Published!</h2>
          <p className="text-slate-400 mb-6">Your deal is now visible to nearby customers</p>
          <button onClick={() => setSubmitted(false)} className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-6 py-3 rounded-xl font-bold">Create Another Post</button>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="sticky top-0 bg-slate-900/95 backdrop-blur-lg z-40 border-b border-slate-800 px-4 py-4">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold text-white flex items-center gap-2"><PlusCircle className="text-orange-400" /> Create Post</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-6 space-y-4">
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Post Title</label>
            <input type="text" placeholder="e.g., 50% Off All Pizzas Today!" className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea rows={3} placeholder="Describe your deal or event..." className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1"><Tag size={14} /> Category</label>
              <select className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500">
                <option>🍕 Food & Drink</option>
                <option>🛍️ Shopping</option>
                <option>🔧 Services</option>
                <option>🎉 Events</option>
                <option>💪 Fitness</option>
                <option>💅 Beauty</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1"><Clock size={14} /> Duration</label>
              <select className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500">
                <option>1 Hour</option>
                <option>2 Hours</option>
                <option>4 Hours</option>
                <option>8 Hours</option>
                <option>24 Hours</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-1"><Image size={14} /> Image (Optional)</label>
            <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-orange-500 transition-colors cursor-pointer">
              <Image className="mx-auto text-slate-500 mb-2" size={32} />
              <p className="text-sm text-slate-500">Tap to upload an image</p>
              <p className="text-xs text-slate-600 mt-1">JPG, PNG up to 5MB</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
          <h3 className="font-bold text-white mb-3">Post Preview</h3>
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-600">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-sm">☕</div>
              <div>
                <p className="text-sm font-medium text-white">Your Business</p>
                <p className="text-xs text-slate-500">Just now • 0.0 mi</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm">Your post preview will appear here...</p>
          </div>
        </div>

        <button onClick={() => setSubmitted(true)} className="w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2">
          <Send size={20} /> Publish Post
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
