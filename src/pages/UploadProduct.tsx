import React, { useState, useEffect } from 'react';
import { categories, celebrities } from '../data/mockData';
import { Upload, Plus, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';

export default function UploadProduct() {
  const { addProduct, updateProduct, products } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const isEditMode = !!id;
  const existingProduct = isEditMode ? products.find(p => p.id === id) : null;

  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [links, setLinks] = useState([{ name: '', url: '' }]);
  const [isNewCeleb, setIsNewCeleb] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [imageInput, setImageInput] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    category: '',
    celebrity_name: '',
    celebrity_group: '',
    brand: '',
    name: '',
    price: '',
    additionalInfo: '',
    otherInfo: '',
  });

  useEffect(() => {
    if (isEditMode && existingProduct) {
      setFormData({
        category: existingProduct.category || '',
        celebrity_name: existingProduct.celebrity_name || '',
        celebrity_group: existingProduct.celebrity_group || '',
        brand: existingProduct.brand || '',
        name: existingProduct.name || '',
        price: existingProduct.price ? existingProduct.price.toString() : '',
        additionalInfo: existingProduct.additionalInfo || '',
        otherInfo: existingProduct.otherInfo || '',
      });
      setTags(existingProduct.tags || []);
      setLinks(existingProduct.links && existingProduct.links.length > 0 ? existingProduct.links : [{ name: '', url: '' }]);
      setImages(existingProduct.images || []);
      
      const isExistingCeleb = celebrities.some(c => c.name === existingProduct.celebrity_name);
      setIsNewCeleb(!isExistingCeleb);
    }
  }, [isEditMode, existingProduct]);

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleAddImage = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && imageInput.trim()) {
      e.preventDefault();
      setImages([...images, imageInput.trim()]);
      setImageInput('');
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(images.filter((_, idx) => idx !== indexToRemove));
  };

  const addLink = () => setLinks([...links, { name: '', url: '' }]);
  
  const updateLink = (index: number, field: 'name' | 'url', value: string) => {
    const newLinks = [...links];
    newLinks[index][field] = value;
    setLinks(newLinks);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If no images are provided, use a dummy image
    const finalImages = images.length > 0 ? images : ['https://i.pinimg.com/736x/1a/cb/bd/1acbbd139b077d29573a93bc29d09252.jpg'];

    const productData = {
      ...formData,
      price: Number(formData.price.replace(/[^0-9]/g, '')), // Extract only numbers
      tags,
      links: links.filter(l => l.name && l.url),
      images: finalImages,
      date: existingProduct?.date || new Date().toISOString().split('T')[0],
    };

    if (isEditMode && id) {
      updateProduct(id, productData);
    } else {
      addProduct(productData);
    }
    
    navigate('/mypage');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="text-center mb-8 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-amaranth">{isEditMode ? '아이템 수정하기' : '아이템 등록하기'}</h1>
        <p className="text-pomelo font-medium text-sm md:text-base">알고 있는 연예인의 손민수템 정보를 공유해주세요!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8 bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-brook/30">
        {/* Image Upload */}
        <div>
          <label className="block text-base md:text-lg font-bold text-pomelo mb-2">제품 이미지 (URL 입력 후 Enter)</label>
          <div className="w-full border-2 border-brook rounded-xl p-3 focus-within:ring-2 focus-within:ring-amaranth focus-within:border-amaranth flex flex-col gap-2 bg-white">
            <input 
              type="text" 
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              onKeyDown={handleAddImage}
              placeholder="이미지 URL을 입력하고 Enter를 누르세요"
              className="w-full outline-none bg-transparent font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base"
            />
          </div>
          {images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-brook group">
                  <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 bg-white/80 text-amaranth p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-1">
                    {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label className="block text-base md:text-lg font-bold text-pomelo mb-2">카테고리</label>
            <select 
              required
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo bg-white text-sm md:text-base"
            >
              <option value="">선택해주세요</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-base md:text-lg font-bold text-pomelo mb-2">연예인</label>
            <select 
              required={!isNewCeleb}
              value={isNewCeleb ? 'new' : formData.celebrity_name}
              onChange={(e) => {
                if (e.target.value === 'new') {
                  setIsNewCeleb(true);
                  setFormData({...formData, celebrity_name: '', celebrity_group: ''});
                } else {
                  setIsNewCeleb(false);
                  const selectedCeleb = celebrities.find(c => c.name === e.target.value);
                  setFormData({...formData, celebrity_name: e.target.value, celebrity_group: selectedCeleb?.group || ''});
                }
              }}
              className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo bg-white text-sm md:text-base"
            >
              <option value="">선택해주세요</option>
              {celebrities.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.name}>{c.name} {c.group ? `/ ${c.group}` : ''}</option>)}
              <option value="new">+ 직접 입력 (연예인 추가)</option>
            </select>
          </div>
        </div>

        {isNewCeleb && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 bg-brook/10 p-4 rounded-xl border border-brook/50">
            <div>
              <label className="block text-sm font-bold text-pomelo mb-2">연예인 이름</label>
              <input 
                type="text" 
                required
                placeholder="예: 장원영" 
                value={formData.celebrity_name}
                onChange={(e) => setFormData({...formData, celebrity_name: e.target.value})}
                className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-pomelo mb-2">그룹명 (선택)</label>
              <input 
                type="text" 
                placeholder="예: IVE" 
                value={formData.celebrity_group}
                onChange={(e) => setFormData({...formData, celebrity_group: e.target.value})}
                className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label className="block text-base md:text-lg font-bold text-pomelo mb-2">브랜드</label>
            <input 
              type="text" 
              required
              placeholder="예: Miu Miu" 
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
              className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
            />
          </div>
          <div>
            <label className="block text-base md:text-lg font-bold text-pomelo mb-2">제품명</label>
            <input 
              type="text" 
              required
              placeholder="예: 핑크 니트 가디건" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
            />
          </div>
        </div>

        <div>
          <label className="block text-base md:text-lg font-bold text-pomelo mb-2">가격</label>
          <input 
            type="text" 
            required
            placeholder="예: 1200000" 
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
          />
        </div>

        <div>
          <label className="block text-base md:text-lg font-bold text-pomelo mb-2">추가 정보 (착용 시기, 장소 등)</label>
          <textarea 
            rows={3} 
            placeholder="예: 2023년 10월 파리 출국 공항 패션" 
            value={formData.additionalInfo}
            onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
            className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base"
          ></textarea>
        </div>

        <div>
          <label className="block text-base md:text-lg font-bold text-pomelo mb-2">기타 정보 (색상, 사이즈 등)</label>
          <textarea 
            rows={3} 
            placeholder="예: 스카이 블루 컬러, 오버핏으로 연출" 
            value={formData.otherInfo}
            onChange={(e) => setFormData({...formData, otherInfo: e.target.value})}
            className="w-full border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base"
          ></textarea>
        </div>

        <div>
          <label className="block text-base md:text-lg font-bold text-pomelo mb-2">해시태그 (Enter로 추가)</label>
          <div className="w-full border-2 border-brook rounded-xl p-3 focus-within:ring-2 focus-within:ring-amaranth focus-within:border-amaranth flex flex-wrap gap-2 items-center bg-white">
            {tags.map(tag => (
              <span key={tag} className="bg-chalk text-pomelo border border-brook px-3 py-1 rounded-full text-xs md:text-sm flex items-center gap-1 font-medium">
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-amaranth transition-colors"><X className="w-3 h-3" /></button>
              </span>
            ))}
            <input 
              type="text" 
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder={tags.length === 0 ? "해시태그 입력 후 Enter" : ""}
              className="flex-1 outline-none min-w-[120px] bg-transparent font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-base md:text-lg font-bold text-pomelo">구매 링크</label>
            <button type="button" onClick={addLink} className="text-sm text-thulian flex items-center gap-1 font-medium hover:text-amaranth transition-colors">
              <Plus className="w-4 h-4" /> 링크 추가
            </button>
          </div>
          <div className="space-y-3">
            {links.map((link, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  placeholder="사이트명 (예: 무신사)" 
                  value={link.name}
                  onChange={(e) => updateLink(idx, 'name', e.target.value)}
                  className="w-full sm:w-1/3 border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
                />
                <input 
                  type="url" 
                  placeholder="URL (https://...)" 
                  value={link.url}
                  onChange={(e) => updateLink(idx, 'url', e.target.value)}
                  className="w-full sm:flex-1 border-2 border-brook rounded-xl p-3 focus:ring-2 focus:ring-amaranth focus:border-amaranth outline-none font-medium text-pomelo placeholder:text-pomelo/50 text-sm md:text-base" 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-brook mt-8">
          <button type="submit" className="w-full bg-amaranth text-white font-bold py-3 md:py-4 rounded-xl hover:bg-thulian transition-colors text-lg md:text-xl shadow-md min-h-[40px]">
            {isEditMode ? '아이템 수정 완료' : '아이템 등록하기'}
          </button>
        </div>
      </form>
    </div>
  );
}
