import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/mockData';

export default function Home() {
  return (
    <div className="px-4 sm:px-6 py-8">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-2xl overflow-hidden flex items-center p-12 bg-brook">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img 
          src="https://i.pinimg.com/736x/1a/cb/bd/1acbbd139b077d29573a93bc29d09252.jpg" 
          alt="Hero Background" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="relative z-20 max-w-2xl text-white">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            연예인 손민수템의 모든 것
          </h1>
          <p className="text-xl mb-8 font-medium">
            아이돌, 배우들이 착용한 바로 그 아이템!<br />
            데이지 스튜디오에서 가장 빠르게 확인하세요.
          </p>
          <Link to="/category/clothing" className="inline-flex items-center gap-2 bg-amaranth text-white px-8 py-3 rounded-full font-bold hover:bg-thulian transition-all text-lg shadow-md">
            아이템 둘러보기 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-amaranth">Category</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="rounded-2xl p-8 flex flex-col items-center justify-end text-center text-white h-[350px] relative overflow-hidden group bg-brook shadow-md">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <img src="https://i.pinimg.com/736x/b7/99/33/b79933905939103dcb499bdf4ee7708c.jpg" alt="Clothing" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-4 relative z-20">Clothing</h3>
            <Link to="/category/clothing" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm">
              자세히 보기
            </Link>
          </div>
          {/* Card 2 */}
          <div className="rounded-2xl p-8 flex flex-col items-center justify-end text-center text-white h-[350px] relative overflow-hidden group bg-brook shadow-md">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <img src="https://i.pinimg.com/1200x/b2/aa/27/b2aa2724fe7d7acedaf2c3a95dfb1403.jpg" alt="Accessories" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-4 relative z-20">Accessories</h3>
            <Link to="/category/accessories" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm">
              자세히 보기
            </Link>
          </div>
          {/* Card 3 */}
          <div className="rounded-2xl p-8 flex flex-col items-center justify-end text-center text-white h-[350px] relative overflow-hidden group bg-brook shadow-md">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <img src="https://i.pinimg.com/736x/92/6c/d1/926cd19e52d82f4036e539be6bf942e6.jpg" alt="Bags" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-4 relative z-20">Bag</h3>
            <Link to="/category/bags" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm">
              자세히 보기
            </Link>
          </div>
          {/* Card 4 */}
          <div className="rounded-2xl p-8 flex flex-col items-center justify-end text-center text-white h-[350px] relative overflow-hidden group bg-brook shadow-md">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
            <img src="https://i.pinimg.com/736x/80/ec/12/80ec1205ad5d7dc80a1217ee8cd9f7df.jpg" alt="Beauty" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-4 relative z-20">Beauty</h3>
            <Link to="/category/beauty" className="bg-amaranth text-white px-6 py-2 rounded-full font-medium relative z-20 hover:bg-thulian transition-colors shadow-sm">
              자세히 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="mt-20 mb-16">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-4xl font-bold text-amaranth mb-2">New Arrivals</h2>
          <p className="text-pomelo font-medium">방금 등록된 따끈따끈한 손민수템을 확인하세요.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {products.slice(0, 3).map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all group">
              <div className="rounded-xl overflow-hidden mb-4 h-80 bg-brook relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="font-bold text-lg mb-1 text-pomelo truncate group-hover:text-amaranth transition-colors">{product.name}</h4>
              <p className="text-thulian font-medium text-sm mb-2">{product.brand}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-xl text-amaranth">{product.price}</span>
                <span className="text-pomelo/70 font-medium">{product.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
