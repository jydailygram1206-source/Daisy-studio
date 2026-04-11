import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Trash2, Edit } from 'lucide-react';

export default function MyPage() {
  const { currentUser, logout, products, bookmarks, deleteProduct } = useAppContext();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-pomelo mb-4">로그인이 필요합니다</h2>
        <Link to="/login" className="inline-block bg-amaranth text-white px-6 py-2 rounded-full font-medium hover:bg-thulian transition-colors">
          로그인하러 가기
        </Link>
      </div>
    );
  }

  const myPosts = products.filter(p => p.authorId === currentUser.id);
  const myBookmarks = products.filter(p => bookmarks.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-amaranth">마이페이지</h1>
        <div className="flex items-center gap-4">
          <span className="text-pomelo font-medium">{currentUser.name}님 환영합니다</span>
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className="text-sm bg-chalk text-pomelo px-4 py-2 rounded-full hover:bg-brook transition-colors"
          >
            로그아웃
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 내 게시물 */}
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-thulian mb-6">내 게시물</h2>
          {myPosts.length === 0 ? (
            <p className="text-pomelo/70 text-center py-8">작성한 게시물이 없습니다.</p>
          ) : (
            <div className="space-y-4">
              {myPosts.map(post => (
                <div key={post.id} className="flex items-center gap-4 p-4 border border-brook rounded-xl">
                  <img src={post.images && post.images[0] ? post.images[0] : ''} alt={post.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-pomelo truncate">{post.name}</h3>
                    <p className="text-sm text-thulian">{post.brand}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-pomelo hover:text-amaranth bg-chalk rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteProduct(post.id)}
                      className="p-2 text-pomelo hover:text-amaranth bg-chalk rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 북마크 */}
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-thulian mb-6">북마크한 아이템</h2>
          {myBookmarks.length === 0 ? (
            <p className="text-pomelo/70 text-center py-8">북마크한 아이템이 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {myBookmarks.map(product => (
                <Link to={`/product/${product.id}`} key={product.id} className="flex items-center gap-3 p-3 border border-brook rounded-xl hover:shadow-md transition-shadow group">
                  <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-pomelo truncate group-hover:text-amaranth transition-colors">{product.name}</h3>
                    <p className="text-xs text-thulian">{product.brand}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
