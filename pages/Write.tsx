import React, { useState } from 'react';
import { Image, Youtube, Save, Send } from 'lucide-react';

const Write: React.FC = () => {
  const [category, setCategory] = useState('자유');

  const categories = ['유머', '게임', 'IT/정보', '스포츠', '자유/잡담', '후기'];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-surface border border-slate-700 rounded-xl p-6 md:p-8">
        <h1 className="text-2xl font-black text-white mb-6">이슈 공유하기</h1>

        {/* Category Selector */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-muted mb-2">카테고리</label>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat 
                  ? 'bg-primary text-white' 
                  : 'bg-dark text-slate-400 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Title Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="사람들의 이목을 끌 제목을 입력하세요"
            className="w-full bg-dark border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-lg"
          />
        </div>

        {/* Editor Toolbar */}
        <div className="flex items-center gap-2 mb-2 bg-dark p-2 rounded-t-lg border border-slate-700 border-b-0">
           <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded">
             <span className="font-bold">B</span>
           </button>
           <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded italic">
             <span className="italic">I</span>
           </button>
           <div className="w-px h-6 bg-slate-700 mx-2"></div>
           <button className="flex items-center gap-1 p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded">
             <Image size={18} /> <span className="text-xs">사진</span>
           </button>
           <button className="flex items-center gap-1 p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded">
             <Youtube size={18} /> <span className="text-xs">영상</span>
           </button>
        </div>

        {/* Content Area */}
        <div className="mb-6">
          <textarea
            placeholder="내용을 입력하세요. 타인에게 불쾌감을 주는 욕설이나 비하 발언은 제재 대상이 될 수 있습니다."
            className="w-full h-80 bg-dark border border-slate-700 rounded-b-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
          ></textarea>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg font-bold transition-colors">
            <Save size={18} />
            임시 저장
          </button>
          <button className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-bold transition-colors shadow-lg shadow-blue-900/20">
            <Send size={18} />
            등록하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default Write;