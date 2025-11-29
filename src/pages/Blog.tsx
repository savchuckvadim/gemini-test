import React, { useState, useEffect } from 'react';
import { BlogPost } from '../shared/types';
import { useSeo } from '../shared/lib/useSeo';
import { ArrowRight, Calendar, User } from 'lucide-react';

interface BlogProps {
  onNavigate: (page: string) => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  useSeo({
    title: 'Blog de Cultivo Indoor',
    description: 'Aprende los mejores trucos para maximizar tu cosecha con iluminación LED.',
  });

  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    // Simulate fetching from Backend
    const saved = localStorage.getItem('luminaria-blog');
    const localPosts = saved ? JSON.parse(saved) : [];
    
    // Default posts if empty
    if (localPosts.length === 0) {
       const defaults: BlogPost[] = [
         {
           id: '1',
           title: 'LED vs HPS: La guía definitiva 2024',
           excerpt: 'Analizamos el consumo, la temperatura y el rendimiento gramo/vatio de ambas tecnologías.',
           content: '<p>Lorem ipsum...</p>',
           author: 'Jorge Cultiva',
           date: new Date().toISOString(),
           imageUrl: 'https://picsum.photos/seed/blog1/800/400',
           tags: ['LED', 'Guía', 'Ahorro'],
           slug: 'led-vs-hps'
         }
       ];
       setPosts(defaults);
    } else {
      setPosts(localPosts);
    }
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Luminaria Blog</h1>
           <p className="text-gray-400 text-lg max-w-2xl mx-auto">
             Noticias, guías de cultivo y análisis de productos generados por expertos y AI.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {posts.map(post => (
             <article key={post.id} className="group bg-brand-dark rounded-2xl overflow-hidden border border-white/5 hover:border-brand-green/30 transition-all hover:-translate-y-1">
                <div className="h-64 overflow-hidden relative">
                   <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                   />
                   <div className="absolute top-4 left-4 flex gap-2">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="bg-black/60 backdrop-blur text-brand-green text-xs font-bold px-2 py-1 rounded">
                          #{tag}
                        </span>
                      ))}
                   </div>
                </div>
                <div className="p-8">
                   <div className="flex items-center text-xs text-gray-500 mb-4 space-x-4">
                      <span className="flex items-center"><Calendar className="h-3 w-3 mr-1"/> {new Date(post.date).toLocaleDateString()}</span>
                      <span className="flex items-center"><User className="h-3 w-3 mr-1"/> {post.author}</span>
                   </div>
                   <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-green transition-colors">
                     {post.title}
                   </h2>
                   <p className="text-gray-400 mb-6 line-clamp-2">
                     {post.excerpt}
                   </p>
                   <button className="text-brand-green font-bold text-sm flex items-center hover:underline">
                     LEER ARTÍCULO <ArrowRight className="ml-2 h-4 w-4" />
                   </button>
                </div>
             </article>
           ))}
        </div>
      </div>
    </div>
  );
};