import React from 'react';
import { ShieldAlert, CheckCircle } from 'lucide-react';

const Rules: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="bg-surface border border-slate-700 rounded-2xl p-8 md:p-12 shadow-2xl">
        <div className="text-center mb-10">
          <ShieldAlert size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-black text-white">커뮤니티 가이드라인</h1>
          <p className="text-muted mt-2">깨끗한 커뮤니티 문화를 위해 아래 규칙을 반드시 준수해주세요.</p>
        </div>

        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 text-xl font-bold text-white">1</div>
            <div>
              <h3 className="text-xl font-bold text-light mb-2">상호 존중 (Respect)</h3>
              <p className="text-slate-400 leading-relaxed">
                욕설, 비하 발언, 차별적 언어 사용을 엄격히 금지합니다. 타인의 의견을 존중하며, 분쟁 발생 시 운영진의 중재를 따릅니다. 위반 시 경고 없이 즉시 차단될 수 있습니다.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 text-xl font-bold text-white">2</div>
            <div>
              <h3 className="text-xl font-bold text-light mb-2">저작권 및 불법 자료 (Copyright)</h3>
              <p className="text-slate-400 leading-relaxed">
                불법 촬영물, 성인물, 저작권 위반 자료의 공유를 금지합니다. 타인의 창작물을 공유할 때는 반드시 출처를 명시해야 합니다.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 text-xl font-bold text-white">3</div>
            <div>
              <h3 className="text-xl font-bold text-light mb-2">광고 및 홍보 (No Spam)</h3>
              <p className="text-slate-400 leading-relaxed">
                사전 협의되지 않은 영리 목적의 홍보, 추천인 코드 배포, 도배 행위는 금지됩니다. 정보성 글을 가장한 바이럴 마케팅 적발 시 활동이 정지됩니다.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-sm text-muted">위반 사항을 발견하셨나요?</p>
           <div className="flex gap-4">
             <button className="px-4 py-2 bg-red-900/50 text-red-300 rounded hover:bg-red-900 transition-colors text-sm font-bold">
               신고하기
             </button>
             <button className="px-4 py-2 bg-slate-700 text-light rounded hover:bg-slate-600 transition-colors text-sm font-bold">
               관리자 문의
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;