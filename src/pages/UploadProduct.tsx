import React, { useState } from 'react';
import { categories, celebrities } from '../data/mockData';
import { Upload, Plus, X } from 'lucide-react';

export default function UploadProduct() {
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [hashtagInput, setHashtagInput] = useState('');
  const [links, setLinks] = useState([{ name: '', url: '' }]);

  const handleAddHashtag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && hashtagInput.trim()) {
      e.preventDefault();
      if (!hashtags.includes(hashtagInput.trim())) {
        setHashtags([...hashtags, hashtagInput.trim()]);
      }
      setHashtagInput('');
    }
  };

  const removeHashtag = (tagToRemove: string) => {
    setHashtags(hashtags.filter(tag => tag !== tagToRemove));
  };

  const addLink = () => setLinks([...links, { name: '', url: '' }]);
  
  const updateLink = (index: number, field: 'name' | 'url', value: string) => {
    const newLinks = [...links];
    newLinks[index][field] = value;
    setLinks(newLinks);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4 text-amaranth">아이템 등록하기</h1>
        <p className="text-pomelo font-medium">알고 있는 연예인의 손민수템 정보를 공유해주세요!</p>
      </div>

      <form className="space-y-8 bg-white p-8 rounded-2xl shadow-lg border border-brook/30">
        {/* Image Upload */}
        <div>
          <label className="block text-lg font-bold text-pomelo mb-2">제품 이미지</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-brook border-dashed rounded-xl hover:bg-brook/10 transition-colors cursor-pointer bg-chalk/30">
            <div className="space-y-1 text-center">
              <Upload className="mx-auto h-12 w-12 text-thulian" />
              <div className="flex text-sm text-pomelo justify-center">
                <span className="relative cursor-pointer bg-white px-4 py-2 border border-brook shadow-sm rounded-md font-medium text-amaranth hover:bg-chalk transition-colors">
                  이미지 업로드
                </span>
              </div>
              <p className="text-xs text-pomelo/70 font-medium mt-2">PNG, JPG up to 10MB</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-bold text-pomelo mb-2">카테고리</label>
            <select className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo bg-white">
              <option value="">선택해주세요</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-lg font-bold text-pomelo mb-2">연예인</label>
            <select className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo bg-white">
              <option value="">선택해주세요</option>
              {celebrities.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-bold text-pomelo mb-2">브랜드</label>
            <input type="text" placeholder="예: Miu Miu" className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50" />
          </div>
          <div>
            <label className="block text-lg font-bold text-pomelo mb-2">제품명</label>
            <input type="text" placeholder="예: 핑크 니트 가디건" className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50" />
          </div>
        </div>

        <div>
          <label className="block text-lg font-bold text-pomelo mb-2">가격</label>
          <input type="text" placeholder="예: 1,200,000원" className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50" />
        </div>

        <div>
          <label className="block text-lg font-bold text-pomelo mb-2">추가 정보 (착용 시기, 장소 등)</label>
          <textarea rows={3} placeholder="예: 2023년 10월 파리 출국 공항 패션" className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50"></textarea>
        </div>

        <div>
          <label className="block text-lg font-bold text-pomelo mb-2">해시태그 (Enter로 추가)</label>
          <div className="w-full border-2 border-brook rounded-xl p-3 focus-within:ring-2 focus-within:ring-amaranth focus-within:border-amaranth flex flex-wrap gap-2 items-center bg-white">
            {hashtags.map(tag => (
              <span key={tag} className="bg-chalk text-pomelo border border-brook px-3 py-1 rounded-full text-sm flex items-center gap-1 font-medium">
                {tag}
                <button type="button" onClick={() => removeHashtag(tag)} className="hover:text-amaranth transition-colors"><X className="w-3 h-3" /></button>
              </span>
            ))}
            <input 
              type="text" 
              value={hashtagInput}
              onChange={(e) => setHashtagInput(e.target.value)}
              onKeyDown={handleAddHashtag}
              placeholder={hashtags.length === 0 ? "#해시태그 입력 후 Enter" : ""}
              className="flex-1 outline-none min-w-[120px] bg-transparent font-medium text-pomelo placeholder:text-pomelo/50"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-lg font-bold text-pomelo">구매 링크</label>
            <button type="button" onClick={addLink} className="text-sm text-thulian flex items-center gap-1 font-medium hover:text-amaranth transition-colors">
              <Plus className="w-4 h-4" /> 링크 추가
            </button>
          </div>
          <div className="space-y-3">
            {links.map((link, idx) => (
              <div key={idx} className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="사이트명 (예: 무신사)" 
                  value={link.name}
                  onChange={(e) => updateLink(idx, 'name', e.target.value)}
                  className="w-1/3 border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50" 
                />
                <input 
                  type="url" 
                  placeholder="URL (https://...)" 
                  value={link.url}
                  onChange={(e) => updateLink(idx, 'url', e.target.value)}
                  className="flex-1 border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50" 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-brook mt-8">
          <button type="button" className="w-full bg-amaranth text-white font-bold py-4 rounded-xl hover:bg-thulian transition-colors text-xl shadow-md">
            아이템 등록하기
          </button>
        </div>
      </form>
    </div>
  );
}
