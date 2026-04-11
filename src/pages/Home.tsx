import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ChevronLeft, Bookmark, MousePointerClick } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useState, useRef } from 'react';

export default function Home() {
  const { products } = useAppContext();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  // Sort by bookmarks + clicks for popular items
  const popularProducts = [...products]
    .sort((a, b) => ((b.bookmarks || 0) + (b.clicks || 0)) - ((a.bookmarks || 0) + (a.clicks || 0)))
    .slice(0, 5);

  // New arrivals (just the first 5 from the array, assuming it's sorted by date descending)
  const newArrivals = [...products].slice(0, 5);

  return (
    <div className="px-4 sm:px-6 py-8 md:py-12">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden flex items-center p-6 md:p-12 bg-brook shadow-lg">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://i.pinimg.com/736x/1a/cb/bd/1acbbd139b077d29573a93bc29d09252.jpg" 
          alt="Hero Background" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="relative z-20 max-w-2xl text-white drop-shadow-lg">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            연예인 손민수템의 모든 것
          </h1>
          <p className="text-base md:text-xl mb-8 font-medium">
            아이돌, 배우들이 착용한 바로 그 아이템!<br />
            데이지 스튜디오에서 가장 빠르게 확인하세요.
          </p>
          <Link to="/idol" className="inline-flex items-center justify-center gap-2 bg-amaranth text-white px-6 py-3 md:px-8 md:py-3 rounded-full font-bold hover:bg-thulian transition-all text-base md:text-lg shadow-md w-full sm:w-auto min-h-[40px]">
            내 아이돌 찾기 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Categories Section (Carousel) */}
      <section className="mt-16 md:mt-20 relative">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amaranth">Category</h2>
        </div>

        <div className="relative group">
          <button onClick={scrollLeft} className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-30 bg-white/80 p-2 rounded-full shadow-md text-amaranth hover:bg-white hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div 
            ref={carouselRef}
            className="flex overflow-x-auto gap-4 md:gap-6 snap-x snap-mandatory hide-scrollbar pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Card 1 */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/736x/b7/99/33/b79933905939103dcb499bdf4ee7708c.jpg" alt="Clothing" className="absolute inset-0 w-full h-full object-cover object-top group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Clothing</h3>
              <Link to="/category/clothing" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
            {/* Card 2 */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/1200x/b2/aa/27/b2aa2724fe7d7acedaf2c3a95dfb1403.jpg" alt="Accessories" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Accessories</h3>
              <Link to="/category/accessories" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
            {/* Card 3 */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/736x/92/6c/d1/926cd19e52d82f4036e539be6bf942e6.jpg" alt="Bags" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Bag</h3>
              <Link to="/category/bags" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
            {/* Card 4 */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/736x/80/ec/12/80ec1205ad5d7dc80a1217ee8cd9f7df.jpg" alt="Beauty" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Beauty</h3>
              <Link to="/category/beauty" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
            {/* Card 5 (Living) */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/1200x/67/f9/eb/67f9ebab8b51af8fa24a5a13d9da155a.jpg" alt="Living" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Living</h3>
              <Link to="/category/living" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
            {/* Card 6 (Shoes) */}
            <div className="min-w-[260px] md:min-w-[280px] lg:min-w-[calc(25%-1.125rem)] snap-start rounded-2xl p-6 md:p-8 flex flex-col items-center justify-end text-center text-white h-[300px] md:h-[350px] relative overflow-hidden group/card bg-brook shadow-md">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <img src="https://i.pinimg.com/736x/b7/2e/c4/b72ec450778d1616246a293f2fb5708c.jpg" alt="Shoes" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-20">Shoes</h3>
              <Link to="/category/shoes" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm w-full sm:w-auto min-h-[40px]">
                자세히 보기
              </Link>
            </div>
          </div>

          <button onClick={scrollRight} className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-30 bg-white/80 p-2 rounded-full shadow-md text-amaranth hover:bg-white hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="mt-16 md:mt-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-amaranth mb-2">실시간 인기 아이템</h2>
            <p className="text-pomelo font-medium text-sm md:text-base">가장 많은 사랑을 받고 있는 아이템 TOP 5</p>
          </div>
          <Link to="/popular" className="text-thulian hover:text-amaranth font-medium flex items-center gap-1 text-sm md:text-base">
            전체보기 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {popularProducts.map((product, index) => (
            <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group relative">
              <div className="absolute top-2 left-2 bg-amaranth text-white w-8 h-8 rounded-full flex items-center justify-center font-bold z-20 shadow-md">
                {index + 1}
              </div>
              <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-brook relative">
                <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="text-xs text-thulian font-medium mb-1">{product.brand}</div>
              <h4 className="font-bold text-sm md:text-base mb-2 text-pomelo line-clamp-2 group-hover:text-amaranth transition-colors">{product.name}</h4>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-amaranth">{product.price?.toLocaleString()}원</span>
                <div className="flex gap-2 text-xs text-pomelo/70">
                  <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" /> {product.bookmarks || 0}</span>
                  <span className="flex items-center gap-1"><MousePointerClick className="w-3 h-3" /> {product.clicks || 0}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="mt-16 md:mt-20 mb-16">
        <div className="flex flex-col items-center mb-8 md:mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-amaranth mb-2">New Arrivals</h2>
          <p className="text-pomelo font-medium text-sm md:text-base">방금 등록된 따끈따끈한 손민수템을 확인하세요.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {newArrivals.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-brook relative">
                <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="text-xs text-thulian font-medium mb-1">{product.brand}</div>
              <h4 className="font-bold text-sm md:text-base mb-2 text-pomelo line-clamp-2 group-hover:text-amaranth transition-colors">{product.name}</h4>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-amaranth">{product.price?.toLocaleString()}원</span>
                <span className="text-pomelo/70 font-medium text-xs">{product.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
