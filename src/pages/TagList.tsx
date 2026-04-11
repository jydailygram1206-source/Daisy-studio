import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Bookmark, MousePointerClick } from 'lucide-react';

export default function TagList() {
  const { tag } = useParams();
  const { products } = useAppContext();

  const filteredProducts = products.filter(p => p.tags && p.tags.includes(tag));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-amaranth mb-2">#{tag}</h1>
        <p className="text-pomelo">해당 해시태그가 포함된 아이템입니다.</p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-pomelo">
          해당 해시태그의 아이템이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group relative">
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
      )}
    </div>
  );
}
