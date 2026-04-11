import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories, celebrities } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

export default function Category() {
  const { id } = useParams();
  const [selectedCeleb, setSelectedCeleb] = useState('all');
  const { products } = useAppContext();

  const category = categories.find(c => c.id === id);
  
  const filteredProducts = products.filter(p => {
    const matchCategory = p.category === id;
    const matchCeleb = selectedCeleb === 'all' || p.celebrity_name === selectedCeleb;
    return matchCategory && matchCeleb;
  });

  if (!category) return <div className="p-12 text-center text-pomelo">카테고리를 찾을 수 없습니다.</div>;

  return (
    <div className="px-4 sm:px-6 py-12">
      <h1 className="text-4xl font-bold mb-8 text-amaranth">{category.name}</h1>
      
      {/* Celebrity Filter */}
      <div className="flex flex-wrap gap-3 mb-12">
        {celebrities.map(celeb => (
          <button
            key={celeb.id}
            onClick={() => setSelectedCeleb(celeb.id === 'all' ? 'all' : celeb.name)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all shadow-sm ${
              (selectedCeleb === 'all' && celeb.id === 'all') || selectedCeleb === celeb.name 
                ? 'bg-amaranth text-white' 
                : 'bg-white text-pomelo hover:bg-thulian hover:text-white'
            }`}
          >
            {celeb.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all group">
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-brook relative">
              <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="text-sm text-thulian font-medium mb-1">{product.brand}</div>
            <h3 className="font-bold text-lg text-pomelo mb-2 line-clamp-2 group-hover:text-amaranth transition-colors">{product.name}</h3>
            <div className="font-bold text-xl text-amaranth">{product.price?.toLocaleString()}원</div>
          </Link>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-20 text-pomelo font-medium">
            해당하는 아이템이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}
