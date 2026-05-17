import { motion, AnimatePresence } from 'motion/react';
import { Section } from './Section';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, X, Clock, User, Share2 } from 'lucide-react';
import { useState } from 'react';
import { BlogPost } from '../types';

export const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayedPosts = showAll ? BLOG_POSTS : BLOG_POSTS.slice(0, 3);

  return (
    <Section id="blog" subtitle="Insights" title="Latest Updates">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {displayedPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <div className="aspect-[16/10] bg-zinc-100 rounded-xl overflow-hidden mb-6">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold">
                <span className="text-zinc-400">{post.date}</span>
                <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                <span className="text-zinc-600">{post.category}</span>
              </div>
              
              <h3 className="text-xl font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors leading-snug">
                {post.title}
              </h3>
              
              <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
              
              <button 
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-900 group-hover:gap-4 transition-all"
              >
                Read Article <ArrowRight size={14} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
      
      {!showAll && BLOG_POSTS.length > 3 && (
        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 px-10 py-5 bg-zinc-50 border border-zinc-100 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-900 hover:bg-zinc-100 transition-all"
          >
            View All Posts
          </button>
        </div>
      )}

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 md:px-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={`post-${selectedPost.id}`}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-zinc-900 hover:bg-zinc-100 transition-colors shadow-sm"
              >
                <X size={20} />
              </button>

              <div className="aspect-[21/9] w-full overflow-hidden">
                <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-8 md:p-16 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-8 border-b border-zinc-100 pb-8">
                  <div className="flex items-center gap-2">
                    <Clock size={14} /> {selectedPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} /> Admin
                  </div>
                  <div className="flex items-center gap-2 text-zinc-900">
                    <span className="w-2 h-2 bg-zinc-900 rounded-full" /> {selectedPost.category}
                  </div>
                </div>

                <h2 className="text-4xl md:text-5xl font-light text-zinc-900 mb-8 leading-tight">
                  {selectedPost.title}
                </h2>

                <div className="space-y-6 text-zinc-600 leading-relaxed text-lg font-light">
                  <p className="font-medium text-zinc-900">{selectedPost.excerpt}</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                  <div className="bg-zinc-50 p-8 rounded-2xl italic border-l-4 border-zinc-900 my-10">
                    "Good design is obvious. Great design is transparent."
                  </div>
                  <p>
                    Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Nulla porttitor accumsan tincidunt.
                  </p>
                </div>

                <div className="mt-16 pt-8 border-t border-zinc-100 flex justify-between items-center">
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400 hover:text-zinc-900 transition-colors">
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="text-[10px] uppercase tracking-widest font-bold text-zinc-900 hover:text-zinc-400 transition-all flex items-center gap-2"
                  >
                    Back to Blog <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
