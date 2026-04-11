import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Bookmark, MousePointerClick } from 'lucide-react';

export default function PopularItems() {
  const { products } = useAppContext();

  // Sort by bookmarks + clicks
  const popularProducts = [...products]
    .sort((a, b) => ((b.bookmarks || 0) + (b.clicks || 0)) - ((a.bookmarks || 0) + (a.clicks || 0)))
    .slice(0, 50);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-amaranth mb-2">실시간 인기 아이템</h1>
        <p className="text-pomelo">가장 많은 사랑을 받고 있는 아이템 TOP 50</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {popularProducts.map((product, index) => (
          <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group relative">
            <div className="absolute top-2 left-2 bg-amaranth text-white w-8 h-8 rounded-full flex items-center justify-center font-bold z-20 shadow-md">
              {index + 1}
            </div>
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-brook relative">
              <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="text-xs text-thulian font-medium mb-1">{product.brand}</div>
            <h3 className="font-bold text-sm md:text-base text-pomelo mb-2 line-clamp-2 group-hover:text-amaranth transition-colors">{product.name}</h3>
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
    </div>
  );
}
