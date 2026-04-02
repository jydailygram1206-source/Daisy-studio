import { useParams } from 'react-router-dom';
import { products, celebrities } from '../data/mockData';
import { ExternalLink, Hash, Info, Tag, User } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) return <div className="p-12 text-center text-pomelo">상품을 찾을 수 없습니다.</div>;

  const celeb = celebrities.find(c => c.id === product.celebrityId);

  return (
    <div className="px-4 sm:px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Image */}
        <div className="w-full md:w-1/2">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-lg sticky top-24 bg-brook relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="mb-2 text-thulian font-medium tracking-wider">{product.brand}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-amaranth mb-4">{product.name}</h1>
          <div className="text-3xl font-bold text-pomelo mb-8">{product.price}</div>

          <div className="space-y-6 bg-brook/20 p-6 rounded-2xl mb-8 shadow-sm">
            <div className="flex items-start gap-3">
              <User className="w-6 h-6 text-amaranth mt-0.5" />
              <div>
                <div className="text-sm text-pomelo font-bold">착용 연예인</div>
                <div className="text-pomelo font-medium">{celeb?.name}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-amaranth mt-0.5" />
              <div>
                <div className="text-sm text-pomelo font-bold">추가 정보</div>
                <div className="text-pomelo font-medium">{product.additionalInfo}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Tag className="w-6 h-6 text-amaranth mt-0.5" />
              <div>
                <div className="text-sm text-pomelo font-bold">기타 정보</div>
                <div className="text-pomelo font-medium">{product.otherInfo}</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-amaranth mb-3 flex items-center gap-2">
              <Hash className="w-5 h-5" /> 해시태그
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.hashtags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-chalk text-pomelo rounded-full text-sm font-medium shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-amaranth mb-3">구매 링크</h3>
            <div className="flex flex-col gap-3">
              {product.links.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white shadow-sm hover:shadow-md rounded-xl transition-all group"
                >
                  <span className="font-medium text-pomelo group-hover:text-amaranth transition-colors">{link.name}</span>
                  <ExternalLink className="w-5 h-5 text-thulian group-hover:text-amaranth transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
