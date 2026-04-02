import { Outlet, Link } from 'react-router-dom';
import { Flower2, Menu, User } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen font-sans bg-brook text-pomelo flex flex-col">
      {/* Header matching the image */}
      <header className="bg-amaranth text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between text-sm">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:text-chalk transition-colors">
            <Flower2 className="w-8 h-8" />
            <span>Daisy Studio</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 font-medium text-white text-base">
            <Link to="/category/clothing" className="hover:text-chalk transition-colors">의류</Link>
            <Link to="/category/accessories" className="hover:text-chalk transition-colors">액세서리</Link>
            <Link to="/category/bags" className="hover:text-chalk transition-colors">가방</Link>
            <Link to="/category/beauty" className="hover:text-chalk transition-colors">화장품</Link>
            <Link to="/category/device" className="hover:text-chalk transition-colors">디바이스</Link>
            <Link to="/upload" className="bg-white text-amaranth px-4 py-2 rounded-full font-bold hover:bg-chalk transition-all">아이템 등록</Link>
          </nav>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium">
            <div className="flex flex-col text-right text-white/80">
              <span>contact@daisystudio.com</span>
              <span>Seoul, Korea</span>
            </div>
            <Link to="/admin" className="flex items-center gap-1 bg-thulian text-white px-3 py-1.5 rounded-full hover:bg-white hover:text-thulian transition-all">
              <User className="w-4 h-4" /> 관리자
            </Link>
          </div>
          
          <button className="md:hidden text-white">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      <main className="flex-1 bg-chalk w-full max-w-7xl mx-auto shadow-xl">
        <Outlet />
      </main>

      <footer className="bg-pomelo text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center font-medium text-sm">
          <p>© 2026 Daisy Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
