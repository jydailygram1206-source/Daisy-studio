import { Outlet, Link } from 'react-router-dom';
import { Flower2, Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser } = useAppContext();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen font-sans bg-brook text-pomelo flex flex-col">
      {/* Header matching the image */}
      <header className="bg-amaranth text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-sm">
          <Link to="/" className="flex items-center gap-2 text-xl md:text-2xl font-bold tracking-tight hover:text-chalk transition-colors" onClick={closeMenu}>
            <Flower2 className="w-6 h-6 md:w-8 md:h-8" />
            <span>Daisy Studio</span>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-6 font-medium text-white text-base">
            <Link to="/category/clothing" className="hover:text-chalk transition-colors">Clothing</Link>
            <Link to="/category/accessories" className="hover:text-chalk transition-colors">Accessories</Link>
            <Link to="/category/bags" className="hover:text-chalk transition-colors">Bags</Link>
            <Link to="/category/beauty" className="hover:text-chalk transition-colors">Beauty</Link>
            <Link to="/category/device" className="hover:text-chalk transition-colors">Device</Link>
            <Link to="/category/living" className="hover:text-chalk transition-colors">Living</Link>
            <Link to="/category/shoes" className="hover:text-chalk transition-colors">Shoes</Link>
            <Link to="/upload" className="bg-thulian text-white px-4 py-2 rounded-full font-bold hover:bg-white hover:text-amaranth transition-all">아이템 등록</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4 text-xs font-medium">
            {currentUser ? (
              <Link to="/mypage" className="flex items-center gap-1 bg-thulian text-white px-3 py-1.5 rounded-full hover:bg-white hover:text-amaranth transition-all">
                마이페이지
              </Link>
            ) : (
              <Link to="/login" className="flex items-center gap-1 bg-thulian text-white px-3 py-1.5 rounded-full hover:bg-white hover:text-amaranth transition-all">
                로그인
              </Link>
            )}
            
            {currentUser?.role === 'admin' && (
              <Link to="/admin" className="flex items-center gap-1 bg-thulian text-white px-3 py-1.5 rounded-full hover:bg-white hover:text-amaranth transition-all">
                <User className="w-4 h-4" /> 관리자
              </Link>
            )}
          </div>
          
          <button className="lg:hidden text-white" onClick={toggleMenu}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-amaranth border-t border-white/20 absolute w-full left-0 shadow-xl">
            <nav className="flex flex-col px-4 py-4 space-y-4 text-base font-medium">
              <Link to="/category/clothing" onClick={closeMenu} className="hover:text-chalk transition-colors">Clothing</Link>
              <Link to="/category/accessories" onClick={closeMenu} className="hover:text-chalk transition-colors">Accessories</Link>
              <Link to="/category/bags" onClick={closeMenu} className="hover:text-chalk transition-colors">Bags</Link>
              <Link to="/category/beauty" onClick={closeMenu} className="hover:text-chalk transition-colors">Beauty</Link>
              <Link to="/category/device" onClick={closeMenu} className="hover:text-chalk transition-colors">Device</Link>
              <Link to="/category/living" onClick={closeMenu} className="hover:text-chalk transition-colors">Living</Link>
              <Link to="/category/shoes" onClick={closeMenu} className="hover:text-chalk transition-colors">Shoes</Link>
              <Link to="/upload" onClick={closeMenu} className="bg-thulian text-white px-4 py-2 rounded-full font-bold text-center hover:bg-white hover:text-amaranth transition-all">아이템 등록</Link>
              
              <div className="h-px bg-white/20 my-2"></div>
              
              {currentUser ? (
                <Link to="/mypage" onClick={closeMenu} className="bg-thulian text-white px-4 py-2 rounded-full text-center hover:bg-white hover:text-amaranth transition-all">
                  마이페이지
                </Link>
              ) : (
                <Link to="/login" onClick={closeMenu} className="bg-thulian text-white px-4 py-2 rounded-full text-center hover:bg-white hover:text-amaranth transition-all">
                  로그인
                </Link>
              )}
              
              {currentUser?.role === 'admin' && (
                <Link to="/admin" onClick={closeMenu} className="flex justify-center items-center gap-1 bg-thulian text-white px-4 py-2 rounded-full hover:bg-white hover:text-amaranth transition-all">
                  <User className="w-4 h-4" /> 관리자
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 bg-chalk w-full max-w-7xl mx-auto shadow-xl">
        <Outlet />
      </main>

      <footer className="bg-pomelo text-white py-8 md:py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center font-medium text-sm">
          <p>© 2026 Daisy Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
