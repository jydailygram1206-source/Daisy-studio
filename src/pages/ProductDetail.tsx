import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ExternalLink, Hash, Info, Tag, User, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, bookmarks, toggleBookmark } = useAppContext();
  const product = products.find(p => p.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  if (!product) return <div className="p-12 text-center text-pomelo">상품을 찾을 수 없습니다.</div>;

  const isBookmarked = bookmarks.includes(product.id);
  const images = product.images || [];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextImage();
    }
    if (isRightSwipe) {
      prevImage();
    }
  };

  return (
    <div className="px-4 sm:px-6 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Image Slider */}
        <div className="w-full lg:w-1/2">
          <div 
            className="aspect-square rounded-2xl overflow-hidden shadow-lg sticky top-24 bg-brook relative group"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {images.length > 0 ? (
              <img src={images[currentImageIndex]} alt={`${product.name} - ${currentImageIndex + 1}`} className="w-full h-full object-cover transition-opacity duration-300" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-pomelo">이미지가 없습니다.</div>
            )}
            
            {images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md text-amaranth hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md text-amaranth hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, idx) => (
                    <div key={idx} className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-amaranth' : 'bg-white/60'}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <Link to={`/brand/${product.brand}`} className="mb-2 text-thulian font-medium tracking-wider text-sm md:text-base hover:text-amaranth transition-colors inline-block w-fit">
            {product.brand}
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amaranth mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="text-2xl md:text-3xl font-bold text-pomelo">{product.price?.toLocaleString()}원</div>
            <button 
              onClick={() => toggleBookmark(product.id)}
              className={`p-2 rounded-full transition-colors ${isBookmarked ? 'bg-amaranth text-white' : 'bg-chalk text-pomelo hover:bg-brook'}`}
              aria-label="Bookmark"
            >
              <Bookmark className={`w-6 h-6 md:w-8 md:h-8 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="space-y-4 md:space-y-6 bg-brook/20 p-4 md:p-6 rounded-2xl mb-8 shadow-sm">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 md:w-6 md:h-6 text-amaranth mt-0.5 shrink-0" />
              <div>
                <div className="text-xs md:text-sm text-pomelo font-bold">착용 연예인</div>
                <div className="text-sm md:text-base text-pomelo font-medium">{product.celebrity_name}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 md:w-6 md:h-6 text-amaranth mt-0.5 shrink-0" />
              <div>
                <div className="text-xs md:text-sm text-pomelo font-bold">추가 정보</div>
                <div className="text-sm md:text-base text-pomelo font-medium">{product.additionalInfo}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 md:w-6 md:h-6 text-amaranth mt-0.5 shrink-0" />
              <div>
                <div className="text-xs md:text-sm text-pomelo font-bold">기타 정보</div>
                <div className="text-sm md:text-base text-pomelo font-medium">{product.otherInfo}</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-base md:text-lg font-bold text-amaranth mb-3 flex items-center gap-2">
              <Hash className="w-4 h-4 md:w-5 md:h-5" /> 해시태그
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.tags?.map((tag: string) => (
                <Link to={`/tag/${tag}`} key={tag} className="px-3 py-1 md:px-4 md:py-1.5 bg-chalk text-pomelo rounded-full text-xs md:text-sm font-medium shadow-sm hover:bg-thulian hover:text-white transition-colors">
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-bold text-amaranth mb-3">구매 링크</h3>
            <div className="flex flex-col gap-3">
              {product.links?.map((link: any, idx: number) => (
                <a 
                  key={idx} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 md:p-4 bg-white shadow-sm hover:shadow-md rounded-xl transition-all group min-h-[40px]"
                >
                  <span className="font-medium text-sm md:text-base text-pomelo group-hover:text-amaranth transition-colors">{link.name}</span>
                  <ExternalLink className="w-4 h-4 md:w-5 md:h-5 text-thulian group-hover:text-amaranth transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
