'use client';

import React, { useState, useEffect } from 'react';
import { api, Post } from '@/lib/api';
import { Newspaper, Heart, Search, Sparkles, X, User } from 'lucide-react';

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    api.getPosts().then(setPosts);
  }, []);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, likesCount: p.likesCount + 1 };
      }
      return p;
    }));
  };

  const filteredPosts = posts.filter(p => {
    const matchesCategory = activeCategory === 'ALL' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title Header */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">URBAN CULTURE & STYLE</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white">
          STREETWEAR LOOKBOOK & FEED
        </h1>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-950 p-4 rounded-xl border border-white/10">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {['ALL', 'LOOKBOOK', 'ANNOUNCEMENT', 'PROMO', 'TIPS'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-display font-bold uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-accent text-black font-black shadow-[0_0_10px_rgba(0,255,102,0.3)]'
                  : 'bg-zinc-900 text-zinc-300 hover:bg-white hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lookbook posts..."
            className="w-full bg-zinc-900 border border-white/10 focus:border-accent pl-9 pr-4 py-2 rounded text-xs text-white outline-none"
          />
        </div>

      </div>

      {/* Grid of Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <div key={post.id} className="card-street rounded-xl overflow-hidden border border-white/10 flex flex-col justify-between">
            <div className="h-64 overflow-hidden relative">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded text-accent font-display font-bold text-xs border border-accent/40 uppercase">
                {post.category}
              </div>
            </div>

            <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-zinc-500 font-semibold uppercase">
                  BY {post.authorName} • {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">
                  {post.title}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                  {post.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-400 font-bold transition-colors"
                >
                  <Heart className="w-4 h-4 fill-current text-red-500" />
                  <span>{post.likesCount} LIKES</span>
                </button>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="btn-dope text-xs py-1.5 px-4"
                >
                  READ STORY
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* POST DETAILS MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border-2 border-white/20 max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="relative h-72">
              <img src={selectedPost.imageUrl} alt={selectedPost.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/80 text-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-4">
              <span className="text-accent font-display text-xs font-bold uppercase tracking-widest bg-accent/10 px-3 py-1 rounded border border-accent/40">
                {selectedPost.category}
              </span>
              <h2 className="font-display font-black text-3xl uppercase text-white tracking-tight">
                {selectedPost.title}
              </h2>
              <div className="text-xs text-zinc-500 font-semibold border-b border-white/10 pb-4">
                WRITTEN BY {selectedPost.authorName} • {new Date(selectedPost.createdAt).toLocaleString()}
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                {selectedPost.content}
              </p>

              <div className="pt-6 flex justify-between items-center border-t border-white/10">
                <button
                  onClick={() => handleLike(selectedPost.id)}
                  className="flex items-center gap-2 text-sm font-bold text-red-400 bg-red-950/40 border border-red-500/40 px-4 py-2 rounded"
                >
                  <Heart className="w-4 h-4 fill-current text-red-500" />
                  <span>{selectedPost.likesCount} LIKES</span>
                </button>
                <button onClick={() => setSelectedPost(null)} className="btn-dope text-xs">
                  CLOSE STORY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
