import React from 'react';
import { ThumbsUp, Image as ImageIcon } from 'lucide-react';
import { Post } from '../utils/types';

interface PostCardProps {
  post: Post;
  variant?: 'gallery' | 'list' | 'widget';
  rank?: number;
}

const PostCard: React.FC<PostCardProps> = ({ post, variant = 'list', rank }) => {
  // Gallery Variant (Top Strip / Photo Cards)
  if (variant === 'gallery') {
    return (
      <div className="group relative aspect-[16/10] rounded-md overflow-hidden border border-slate-700/50 cursor-pointer bg-surface">
        {post.thumbnail ? (
          <img 
            src={post.thumbnail} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
          />
        ) : (
          <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-600">
            <ImageIcon size={24} />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-10">
          {rank && <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded">{rank}</span>}
          <h3 className="text-white text-sm font-medium line-clamp-1 group-hover:text-primary transition-colors">{post.title}</h3>
          <div className="flex items-center gap-2 text-[11px] text-slate-300 mt-0.5">
            <span className="text-primary">{post.category}</span>
            <span>•</span>
            <span>댓글 {post.comments}</span>
          </div>
        </div>
      </div>
    );
  }

  // Widget Variant (Sidebar compact list)
  if (variant === 'widget') {
    return (
      <div className="flex items-center gap-2 py-1.5 px-1 border-b border-slate-800/50 hover:bg-slate-800/50 cursor-pointer group">
        {rank && (
          <span className={`text-sm font-bold w-5 text-center ${rank <= 3 ? 'text-primary' : 'text-slate-500'}`}>{rank}</span>
        )}
        <span className="text-sm text-slate-300 truncate group-hover:text-primary flex-1">
          {post.title}
        </span>
        {post.comments > 0 && <span className="text-[10px] text-slate-500 font-medium">[{post.comments}]</span>}
      </div>
    );
  }

  // Default List Variant (Main Board)
  return (
    <div className="flex items-center py-2.5 px-2 border-b border-slate-800 hover:bg-slate-800/30 cursor-pointer group text-sm transition-colors">
      {/* Left Meta: Category or Rank */}
      <div className="w-12 md:w-16 shrink-0 text-center text-slate-400 text-xs hidden sm:block">
        {rank ? (
          <span className="bg-slate-700 text-white px-1.5 py-0.5 rounded text-[10px]">{rank}</span>
        ) : (
          <span className="text-slate-500">{post.category}</span>
        )}
      </div>
      
      {/* Main Content */}
      <div className="flex-grow min-w-0 flex items-center gap-2 px-2">
        {post.thumbnail && (
           <div className="w-12 h-12 shrink-0 overflow-hidden rounded border border-slate-700 hidden md:block relative">
               <img src={post.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="thumb" />
               {post.category === '영상' && <div className="absolute inset-0 flex items-center justify-center bg-black/20 text-white"><ImageIcon size={12}/></div>}
           </div>
        )}
        <div className="flex flex-col md:flex-row md:items-center gap-1 w-full">
            <div className="flex items-center gap-1 min-w-0">
                <h3 className="text-slate-200 group-hover:text-primary truncate font-medium text-[15px]">
                    {post.title}
                </h3>
                {post.isHot && <span className="text-red-400 text-[10px] border border-red-400/30 bg-red-400/10 px-1 rounded ml-1 shrink-0">HOT</span>}
            </div>
            <div className="flex items-center gap-2 md:hidden text-xs text-slate-500 mt-0.5">
                <span>{post.author}</span>
                <span>•</span>
                <span>{post.views} 읽음</span>
                {post.comments > 0 && <span className="text-primary font-bold">[{post.comments}]</span>}
            </div>
        </div>
        {post.comments > 0 && (
          <span className="text-primary font-bold text-xs shrink-0 hidden md:block">[{post.comments}]</span>
        )}
      </div>

      {/* Right Meta (Desktop) */}
      <div className="hidden md:flex items-center gap-4 text-xs text-slate-500 shrink-0 ml-4 w-[200px] justify-end">
          <span className="w-20 text-right truncate text-slate-400">{post.author}</span>
          <span className="w-14 text-center text-slate-500">{post.createdAt}</span>
          <div className="w-12 text-center text-slate-500 font-medium">
             {post.likes > 0 && (
                <span className="flex items-center justify-end gap-1 text-slate-400">
                    <ThumbsUp size={11} className="mb-0.5"/> {post.likes}
                </span>
             )}
          </div>
      </div>
    </div>
  );
};

export default PostCard;