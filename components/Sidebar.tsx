import React from 'react';
import { Link } from 'react-router-dom';
import { AD_BANNER_SIDE, USER_AVATAR } from '../images/assets';
import { User, LogIn, TrendingUp, ChevronRight } from 'lucide-react';
import PostCard from './PostCard';
import { Post } from '../utils/types';

const Sidebar: React.FC = () => {
  const keywords = ['AI그림', '롤드컵', '아이폰16', '비트코인', '맛집', '공모주', '손흥민', '부동산'];

  const WEEKLY_BEST: Post[] = [
      { id: 'w1', title: '이번달 관리비 폭탄 맞은 후기', category: '잡담', author: '자취생', views: 1200, likes: 120, comments: 34, createdAt: '1일전' },
      { id: 'w2', title: '소개팅 애프터 질문 좀', category: '연애', author: '솔로', views: 800, likes: 45, comments: 8, createdAt: '2일전' },
      { id: 'w3', title: '맥북 vs 그램 대학생 노트북 추천', category: 'IT', author: '컴공', views: 2200, likes: 88, comments: 41, createdAt: '3일전' },
      { id: 'w4', title: '동네 헬스장 관장님 썰', category: '운동', author: '헬린이', views: 1500, likes: 230, comments: 15, createdAt: '1일전' },
      { id: 'w5', title: '편의점 신상 빵 리뷰', category: '먹방', author: '빵순이', views: 900, likes: 55, comments: 12, createdAt: '5시간전' },
  ];

  return (
    <aside className="space-y-4">
      {/* Login Widget - Compact */}
      <div className="bg-surface rounded-lg border border-slate-700 p-4">
        <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-bold text-sm">로그인</h3>
            <Link to="/login" className="text-xs text-slate-500 hover:text-primary">ID/PW 찾기</Link>
        </div>
        <div className="space-y-2">
            <input type="text" placeholder="아이디" className="w-full bg-dark border border-slate-700 rounded px-3 py-2 text-sm focus:border-primary outline-none text-white placeholder-slate-600" />
            <input type="password" placeholder="비밀번호" className="w-full bg-dark border border-slate-700 rounded px-3 py-2 text-sm focus:border-primary outline-none text-white placeholder-slate-600" />
            <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 rounded text-sm transition-colors">
                로그인
            </button>
        </div>
        <div className="mt-3 pt-3 border-t border-slate-700 flex justify-between text-xs text-slate-400">
            <span>아직 회원이 아니신가요?</span>
            <a href="#" className="text-white hover:underline">회원가입</a>
        </div>
      </div>

      {/* Ad Banner */}
      <div className="bg-surface border border-slate-700 rounded-lg overflow-hidden p-1">
        <img src={AD_BANNER_SIDE} alt="Ad" className="w-full h-auto object-cover rounded" />
      </div>

       {/* Weekly Best Widget */}
       <div className="bg-surface rounded-lg border border-slate-700 overflow-hidden">
          <div className="bg-slate-800/50 px-3 py-2 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-sm font-bold text-primary">주간 베스트</h3>
              <ChevronRight size={14} className="text-slate-500" />
          </div>
          <div className="divide-y divide-slate-800/50">
              {WEEKLY_BEST.map((post, i) => (
                  <PostCard key={post.id} post={post} variant="widget" rank={i + 1} />
              ))}
          </div>
       </div>

      {/* Trending Keywords - Compact Grid */}
      <div className="bg-surface rounded-lg border border-slate-700 p-3">
        <h3 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1">
          <TrendingUp size={12} /> 실시간 트렌드
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {keywords.map((kw, idx) => (
            <span 
              key={idx} 
              className="px-2 py-1 bg-dark border border-slate-700 text-xs text-slate-300 rounded hover:border-slate-500 hover:text-white cursor-pointer transition-colors"
            >
              #{kw}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;