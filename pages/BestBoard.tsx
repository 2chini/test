import React, { useState } from 'react';
import PostCard from '../components/PostCard';
import { POST_THUMB_1, POST_THUMB_2 } from '../images/assets';
import { Post } from '../utils/types';
import { Trophy, Calendar, Clock, Award } from 'lucide-react';

const BestBoard: React.FC = () => {
  const [filter, setFilter] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const MOCK_DATA: Post[] = Array.from({ length: 20 }).map((_, i) => ({
    id: `best-${i}`,
    title: i % 2 === 0 ? '이번 주 로또 1등 당첨 후기 풉니다' : '여자친구랑 헤어졌습니다. 위로 좀...',
    thumbnail: i % 5 === 0 ? POST_THUMB_1 : (i % 7 === 0 ? POST_THUMB_2 : undefined),
    category: ['잡담', '후기', '유머', '정보'][i % 4],
    author: `익명${i}`,
    views: 20000 + i * 100,
    likes: 1000 + i * 10,
    comments: 200 + i,
    createdAt: `${i + 1}일 전`,
    isHot: true
  }));

  return (
    <div className="container mx-auto px-2 md:px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4 border-b border-slate-700 pb-4">
        <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Trophy className="text-yellow-500" size={28} />
            명예의 전당
            </h1>
            <p className="text-slate-400 text-sm mt-1">유저들이 선택한 최고의 게시글을 모았습니다.</p>
        </div>
        
        <div className="flex bg-surface rounded-lg p-1 border border-slate-700">
          {(['daily', 'weekly', 'monthly'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                filter === t 
                ? 'bg-primary text-white shadow' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'daily' ? '일간' : t === 'weekly' ? '주간' : '월간'}
            </button>
          ))}
        </div>
      </div>

      {/* Layout for Best Board */}
      <div className="bg-surface border border-slate-700 rounded-lg overflow-hidden">
          {/* Header */}
          <div className="hidden md:flex text-xs text-slate-500 border-b border-slate-700 py-2 px-2 bg-slate-800/50 font-bold">
            <div className="w-16 text-center">순위</div>
            <div className="flex-grow px-2">제목</div>
            <div className="w-[200px] flex gap-4 pl-4">
                <span className="w-20 text-right">글쓴이</span>
                <span className="w-14 text-center">날짜</span>
                <span className="w-12 text-center">추천</span>
            </div>
        </div>

        <div className="divide-y divide-slate-800">
            {MOCK_DATA.map((post, idx) => (
                <PostCard key={post.id} post={post} variant="list" rank={idx + 1} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default BestBoard;