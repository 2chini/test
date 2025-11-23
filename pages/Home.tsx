import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import PostCard from '../components/PostCard';
import { POST_THUMB_1, POST_THUMB_2, POST_THUMB_3, GALLERY_IMG_1, GALLERY_IMG_2 } from '../images/assets';
import { Post } from '../utils/types';
import { Flame, ChevronRight, LayoutGrid, List as ListIcon, RefreshCw } from 'lucide-react';

const FEATURED_POSTS: Post[] = [
  { id: 'f1', title: '이번주 역대급 챔스 하이라이트 모음', thumbnail: POST_THUMB_2, category: '스포츠', author: '축신', views: 12400, likes: 854, comments: 120, createdAt: '2시간 전', isHot: true },
  { id: 'f2', title: '개발자가 되기로 결심한 이유.txt', thumbnail: POST_THUMB_1, category: 'IT', author: '코딩노예', views: 8900, likes: 520, comments: 85, createdAt: '4시간 전', isHot: true },
  { id: 'f3', title: '고양이가 자꾸 말을 걸어요', thumbnail: POST_THUMB_3, category: '유머', author: '집사1호', views: 15600, likes: 2100, comments: 340, createdAt: '1시간 전', isHot: true },
  { id: 'f4', title: '서울 야경 사진 모음', thumbnail: GALLERY_IMG_2, category: '포토', author: '사진가', views: 5000, likes: 300, comments: 45, createdAt: '6시간 전' },
];

const BEST_POSTS: Post[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `best-${i}`,
  title: i % 2 === 0 ? '오늘자 회사 구내식당 레전드 ㄷㄷ' : '알리익스프레스 천원마트 후기',
  category: ['유머', '정보', '후기', '잡담'][i % 4],
  author: `유저${i+1}`,
  views: Math.floor(Math.random() * 5000) + 1000,
  likes: Math.floor(Math.random() * 200),
  comments: Math.floor(Math.random() * 50),
  createdAt: `${i+1}시간 전`,
  isHot: i < 3,
  thumbnail: i === 0 ? GALLERY_IMG_1 : undefined
}));

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState('total');

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-6 max-w-7xl">
      
      {/* 1. Top: Popular Gallery (Horizontal Strip) */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-2 px-1">
            <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                <Flame className="text-primary fill-primary" size={18} /> 
                인기 갤러리
            </h2>
            <Link to="/gallery" className="text-xs text-slate-400 hover:text-white flex items-center">
                더보기 <ChevronRight size={12} />
            </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {FEATURED_POSTS.map((post, idx) => (
                <PostCard key={post.id} post={post} variant="gallery" rank={idx + 1} />
            ))}
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 2. Main Content: Board Lists */}
        <main className="flex-1 min-w-0">
            {/* Board Tabs */}
            <div className="bg-surface border border-slate-700 rounded-t-lg p-0 flex overflow-x-auto scrollbar-hide">
                {['전체', '포텐터짐', '유머', 'IT/정보', '스포츠', '주식/코인'].map((tab, idx) => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab === '전체' ? 'total' : tab)}
                        className={`px-4 md:px-6 py-3 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${
                            (activeTab === 'total' && tab === '전체') || activeTab === tab
                            ? 'border-primary text-white bg-slate-700/30'
                            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Board Header Actions */}
            <div className="bg-surface border-x border-slate-700 p-2 flex justify-between items-center bg-slate-800/30">
                <div className="flex gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-700">
                        <RefreshCw size={16} />
                    </button>
                </div>
                <div className="flex gap-2 text-xs">
                    <button className="flex items-center gap-1 text-slate-300 px-2 py-1 hover:bg-slate-700 rounded">
                        <ListIcon size={14} /> 목록형
                    </button>
                    <button className="flex items-center gap-1 text-slate-500 px-2 py-1 hover:bg-slate-700 rounded">
                        <LayoutGrid size={14} /> 카드형
                    </button>
                </div>
            </div>

            {/* Post List */}
            <div className="bg-surface border border-slate-700 border-t-0 rounded-b-lg min-h-[600px]">
                {/* Header Row (Desktop Only) */}
                <div className="hidden md:flex text-xs text-slate-500 border-b border-slate-700 py-2 px-2 bg-slate-800/50">
                    <div className="w-16 text-center">분류</div>
                    <div className="flex-grow px-2">제목</div>
                    <div className="w-[200px] flex gap-4 pl-4">
                        <span className="w-20 text-right">글쓴이</span>
                        <span className="w-14 text-center">날짜</span>
                        <span className="w-12 text-center">추천</span>
                    </div>
                </div>

                {/* List Items */}
                {BEST_POSTS.map((post, idx) => (
                    <PostCard key={post.id} post={post} variant="list" />
                ))}
                
                {/* Pagination / More Button */}
                <div className="p-4 flex justify-center">
                    <div className="flex items-center gap-1">
                        <button className="px-3 py-1 bg-dark border border-slate-700 text-slate-400 rounded hover:text-white hover:border-slate-500 text-xs">
                            이전
                        </button>
                        {[1, 2, 3, 4, 5].map(page => (
                             <button key={page} className={`px-3 py-1 rounded text-xs font-medium ${page === 1 ? 'bg-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                                {page}
                             </button>
                        ))}
                         <button className="px-3 py-1 bg-dark border border-slate-700 text-slate-400 rounded hover:text-white hover:border-slate-500 text-xs">
                            다음
                        </button>
                    </div>
                </div>
            </div>
        </main>

        {/* 3. Sidebar (Right) */}
        <div className="lg:w-[300px] shrink-0">
            <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Home;