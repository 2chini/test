import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, X, PenLine } from 'lucide-react';
import { USER_AVATAR } from '../images/assets';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: '홈', path: '/' },
    { label: '베스트', path: '/best' },
    { label: '짤방', path: '/gallery' },
    { label: 'IT/정보', path: '/it' },
    { label: '스포츠', path: '/sports' },
    { label: '규칙', path: '/rules' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-slate-700 shadow-md">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo & Desktop Nav */}
        <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-black text-white tracking-tighter flex items-center gap-1">
                <span className="text-primary text-2xl">TF</span>
                <span className="hidden sm:inline text-slate-400 font-bold text-lg">.Frontier</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
                <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-4 text-sm font-bold transition-colors border-b-2 ${
                    isActive(item.path) 
                    ? 'text-primary border-primary' 
                    : 'text-slate-400 border-transparent hover:text-white hover:border-slate-500'
                }`}
                >
                {item.label}
                </Link>
            ))}
            </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <input 
              type="text" 
              placeholder="전체 검색" 
              className="bg-dark border border-slate-700 rounded px-3 py-1.5 pl-8 text-xs text-white w-40 focus:w-60 focus:border-primary transition-all outline-none"
            />
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
          </div>
          
          <Link to="/write" className="hidden md:flex items-center gap-1 bg-primary hover:bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors">
            <PenLine size={14} />
            <span>글쓰기</span>
          </Link>
          
          <div className="w-px h-4 bg-slate-700 hidden md:block"></div>

          <button className="text-slate-400 hover:text-white transition-colors relative p-1">
            <Bell size={18} />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="hidden sm:block w-7 h-7 rounded overflow-hidden border border-slate-600 cursor-pointer hover:border-slate-400">
             <img src={USER_AVATAR} alt="User" className="w-full h-full object-cover" />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-300 p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-slate-700 shadow-2xl">
          <div className="p-2 grid grid-cols-3 gap-2">
             {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium py-2 text-center rounded ${
                  isActive(item.path) ? 'bg-primary text-white' : 'bg-dark text-slate-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="p-2 border-t border-slate-700 flex gap-2">
              <Link to="/write" className="flex-1 bg-primary text-white py-2 rounded text-center text-sm font-bold" onClick={() => setIsMenuOpen(false)}>글쓰기</Link>
              <button className="flex-1 bg-slate-700 text-white py-2 rounded text-center text-sm font-bold">로그인</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;