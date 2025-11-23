import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark border-t border-slate-800 mt-20 py-8">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-xl font-bold text-slate-600 mb-4">TF.Frontier</h2>
        <div className="flex justify-center gap-6 mb-6 text-sm text-slate-500">
          <a href="#" className="hover:text-primary">소개</a>
          <a href="#" className="hover:text-primary">이용약관</a>
          <a href="#" className="hover:text-primary">개인정보처리방침</a>
          <a href="#" className="hover:text-primary">제휴문의</a>
        </div>
        <p className="text-xs text-slate-700">
          &copy; 2024 TrendFrontier. All rights reserved. <br/>
          본 사이트는 포트폴리오용 예시이며 실제 운영되는 커뮤니티가 아닙니다.
        </p>
      </div>
    </footer>
  );
};

export default Footer;