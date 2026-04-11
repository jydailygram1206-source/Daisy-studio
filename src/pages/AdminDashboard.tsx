import { useState } from 'react';
import { products } from '../data/mockData';
import { Settings, Edit, Trash2, Plus, LayoutDashboard, Palette } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-brook/30 sticky top-24">
          <h2 className="text-xl font-bold mb-6 text-amaranth">관리자 대시보드</h2>
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'products' ? 'bg-amaranth text-white shadow-sm' : 'text-pomelo hover:bg-chalk/50'}`}
            >
              <LayoutDashboard className="w-5 h-5" /> 게시글 관리
            </button>
            <button 
              onClick={() => setActiveTab('appearance')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'appearance' ? 'bg-amaranth text-white shadow-sm' : 'text-pomelo hover:bg-chalk/50'}`}
            >
              <Palette className="w-5 h-5" /> 디자인 설정
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'settings' ? 'bg-amaranth text-white shadow-sm' : 'text-pomelo hover:bg-chalk/50'}`}
            >
              <Settings className="w-5 h-5" /> 일반 설정 (SEO 등)
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl p-8 shadow-md border border-brook/30">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-amaranth">게시글(아이템) 관리</h3>
              <button className="bg-thulian text-white px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-amaranth transition-colors shadow-sm">
                <Plus className="w-4 h-4" /> 새 아이템 작성
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-brook text-pomelo text-sm font-bold">
                    <th className="pb-4">이미지</th>
                    <th className="pb-4">제품명</th>
                    <th className="pb-4">브랜드</th>
                    <th className="pb-4">등록일</th>
                    <th className="pb-4 text-right">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brook/50">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-chalk/20 transition-colors">
                      <td className="py-4">
                        <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-16 h-16 rounded-xl object-cover border border-brook/30" />
                      </td>
                      <td className="py-4 font-medium text-pomelo">{product.name}</td>
                      <td className="py-4 font-medium text-thulian">{product.brand}</td>
                      <td className="py-4 text-pomelo/70 text-sm">{product.date}</td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 bg-chalk text-pomelo hover:text-amaranth hover:bg-brook/20 transition-colors rounded-lg">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-chalk text-pomelo hover:text-amaranth hover:bg-brook/20 transition-colors rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="bg-white rounded-2xl p-8 shadow-md border border-brook/30">
            <h3 className="text-2xl font-bold text-amaranth mb-8">디자인 커스터마이징</h3>
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-pomelo mb-3">메인 테마 컬러</label>
                <div className="flex gap-4">
                  <button className="w-12 h-12 rounded-full bg-amaranth shadow-sm ring-2 ring-offset-2 ring-amaranth"></button>
                  <button className="w-12 h-12 rounded-full bg-thulian shadow-sm hover:scale-105 transition-transform"></button>
                  <button className="w-12 h-12 rounded-full bg-brook shadow-sm hover:scale-105 transition-transform"></button>
                  <button className="w-12 h-12 rounded-full bg-pomelo shadow-sm hover:scale-105 transition-transform"></button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-pomelo mb-3">폰트 설정</label>
                <select className="w-full md:w-1/2 border-2 border-brook rounded-xl p-3 outline-none font-medium text-pomelo focus:ring-2 focus:ring-amaranth focus:border-amaranth bg-white">
                  <option>Pretendard (기본)</option>
                  <option>Inter</option>
                  <option>Noto Sans KR</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-pomelo mb-3">로고 이미지</label>
                <div className="border-2 border-dashed border-brook rounded-xl p-8 text-center bg-chalk/30">
                  <button className="bg-white border border-brook shadow-sm px-4 py-2 rounded-lg text-sm font-medium text-amaranth hover:bg-chalk transition-colors">
                    이미지 업로드
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl p-8 shadow-md border border-brook/30">
            <h3 className="text-2xl font-bold text-amaranth mb-8">일반 설정 및 SEO</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-pomelo mb-2">사이트 이름</label>
                <input type="text" defaultValue="Daisy Studio" className="w-full border-2 border-brook rounded-xl p-3 outline-none font-medium text-pomelo focus:ring-2 focus:ring-amaranth focus:border-amaranth" />
              </div>
              <div>
                <label className="block text-sm font-bold text-pomelo mb-2">사이트 설명 (SEO Meta Description)</label>
                <textarea rows={3} defaultValue="연예인(아이돌, 배우 등)들의 손민수템(의류, 액세서리 등) 정보를 얻는 사이트" className="w-full border-2 border-brook rounded-xl p-3 outline-none font-medium text-pomelo focus:ring-2 focus:ring-amaranth focus:border-amaranth"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-pomelo mb-2">소셜 미디어 연동 (Instagram URL)</label>
                <input type="url" placeholder="https://instagram.com/..." className="w-full border-2 border-brook rounded-xl p-3 outline-none font-medium text-pomelo focus:ring-2 focus:ring-amaranth focus:border-amaranth" />
              </div>
              <button className="bg-amaranth text-white px-6 py-3 rounded-xl font-bold hover:bg-thulian transition-colors shadow-sm">
                변경사항 저장
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
