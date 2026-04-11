import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { celebrities } from '../data/mockData';

export default function Idol() {
  const { products } = useAppContext();
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [selectedMember, setSelectedMember] = useState<string>('all');

  const groups = useMemo(() => {
    const uniqueGroups = Array.from(new Set(celebrities.map(c => c.group).filter(Boolean)));
    return ['all', ...uniqueGroups];
  }, []);

  const membersInGroup = useMemo(() => {
    if (selectedGroup === 'all') return [];
    return celebrities.filter(c => c.group === selectedGroup);
  }, [selectedGroup]);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    
    if (selectedGroup !== 'all') {
      if (selectedMember !== 'all') {
        filtered = filtered.filter(p => p.celebrity_name === selectedMember);
      } else {
        filtered = filtered.filter(p => p.celebrity_group === selectedGroup);
      }
    }
    
    return filtered;
  }, [products, selectedGroup, selectedMember]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-amaranth mb-4">내 아이돌 찾기</h1>
        <p className="text-pomelo">최애가 착용한 아이템을 모아보세요</p>
      </div>

      {/* Group Filter */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-6">
        {groups.map(group => (
          <button
            key={group}
            onClick={() => {
              setSelectedGroup(group);
              setSelectedMember('all');
            }}
            className={`px-4 py-2 md:px-6 md:py-3 rounded-full font-medium transition-all text-sm md:text-base ${
              selectedGroup === group
                ? 'bg-amaranth text-white shadow-md'
                : 'bg-white text-pomelo hover:bg-thulian hover:text-white border border-brook'
            }`}
          >
            {group === 'all' ? '전체보기' : group}
          </button>
        ))}
      </div>

      {/* Member Filter (only shows if a specific group is selected) */}
      {selectedGroup !== 'all' && membersInGroup.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          <button
            onClick={() => setSelectedMember('all')}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-medium transition-all text-xs md:text-sm ${
              selectedMember === 'all'
                ? 'bg-thulian text-white shadow-sm'
                : 'bg-brook/30 text-pomelo hover:bg-thulian hover:text-white'
            }`}
          >
            전체 멤버
          </button>
          {membersInGroup.map(member => (
            <button
              key={member.id}
              onClick={() => setSelectedMember(member.name)}
              className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-medium transition-all text-xs md:text-sm ${
                selectedMember === member.name
                  ? 'bg-thulian text-white shadow-sm'
                  : 'bg-brook/30 text-pomelo hover:bg-thulian hover:text-white'
              }`}
            >
              {member.name}
            </button>
          ))}
        </div>
      )}
      
      {/* Spacer if no member filter */}
      {selectedGroup === 'all' && <div className="mb-12"></div>}

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-pomelo">
          해당 아이돌의 아이템이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-brook relative">
                <img src={product.images && product.images[0] ? product.images[0] : ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="text-xs text-thulian font-medium mb-1">{product.brand}</div>
              <h3 className="font-bold text-sm md:text-base text-pomelo mb-2 line-clamp-2 group-hover:text-amaranth transition-colors">{product.name}</h3>
              <div className="font-bold text-amaranth">{product.price?.toLocaleString()}원</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
