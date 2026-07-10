/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Sparkles, Star, Tag, ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

interface OrderTabProps {
  onSelectProduct: (product: Product) => void;
  categoryFilter: string;
  onSetCategoryFilter: (category: string) => void;
  searchQuery: string;
  onSetSearchQuery: (query: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export default function OrderTab({
  onSelectProduct,
  categoryFilter,
  onSetCategoryFilter,
  searchQuery,
  onSetSearchQuery,
  onNavigateToTab,
}: OrderTabProps) {

  // History stack to track user interactions for Back button
  const [history, setHistory] = useState<{ category: string; search: string }[]>([]);

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '🍽️' },
    { id: 'rice', label: 'Cơm', icon: '🍛' },
    { id: 'noodle', label: 'Phở & Mì', icon: '🍜' },
    { id: 'bread', label: 'Bánh mì', icon: '🥖' },
    { id: 'milktea', label: 'Trà sữa', icon: '🧋' },
    { id: 'coffee', label: 'Cà phê', icon: '☕' },
    { id: 'chicken', label: 'Gà rán & Ăn vặt', icon: '🍗' },
    { id: 'tea', label: 'Trà trái cây', icon: '🍹' },
  ];

  const updateCategory = (newCat: string) => {
    if (newCat !== categoryFilter) {
      // Save current state to history before changing
      setHistory(prev => [...prev, { category: categoryFilter, search: searchQuery }]);
      onSetCategoryFilter(newCat);
    }
  };

  const updateSearchQuery = (newSearch: string) => {
    if (newSearch !== searchQuery) {
      // Record historical state when transitioning from empty to searching or vice-versa
      if (searchQuery === '' || newSearch === '') {
        setHistory(prev => [...prev, { category: categoryFilter, search: searchQuery }]);
      }
      onSetSearchQuery(newSearch);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(prevHistory => prevHistory.slice(0, -1));
      onSetCategoryFilter(prev.category);
      onSetSearchQuery(prev.search);
    } else if (categoryFilter !== 'all' || searchQuery !== '') {
      // If there's no history, but filters are active, reset them
      onSetCategoryFilter('all');
      onSetSearchQuery('');
    } else if (onNavigateToTab) {
      // If we are at the default state, go back to the Home tab
      onNavigateToTab('home');
    }
  };

  // Filter products based on search and category tab
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.shopName && product.shopName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
      {/* Top sticky search bar */}
      <div className="bg-white p-3 border-b border-slate-100 shrink-0 space-y-2.5">
        <div className="flex items-center gap-2">
          <button
            onClick={handleBack}
            className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl transition shrink-0 cursor-pointer flex items-center justify-center border border-slate-200/60 shadow-xs active:scale-95"
            title={history.length > 0 ? "Quay lại bộ lọc trước đó" : "Quay lại Trang chủ"}
          >
            <ArrowLeft size={16} className="text-orange-500 stroke-[3]" />
          </button>
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateSearchQuery(e.target.value)}
              placeholder="Tìm kiếm quán ăn, món ngon, trà sữa..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 focus:outline-none focus:border-orange-500 text-xs placeholder:text-slate-400 rounded-xl bg-slate-50 focus:bg-white transition"
            />
          </div>
        </div>

        {/* Categories Tab Row */}
        <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer select-none flex items-center gap-1 ${
                categoryFilter === cat.id
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className="text-sm">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Interactive Food Category Circles */}
      <div className="px-3 py-2 bg-white border-b border-slate-100/80 flex justify-between gap-1 overflow-x-auto scrollbar-none shrink-0 shadow-2xs">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => updateCategory(cat.id)}
            className="flex flex-col items-center gap-1 cursor-pointer shrink-0 transition-all duration-200 hover:scale-105 select-none w-14"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              categoryFilter === cat.id
                ? 'bg-orange-500 text-white shadow-md ring-2 ring-orange-200 scale-105'
                : 'bg-orange-50/50 text-slate-700 hover:bg-orange-100 border border-orange-100/20'
            }`}>
              <span className="text-lg">{cat.icon}</span>
            </div>
            <span className={`text-[9px] font-extrabold text-center leading-tight truncate w-full ${
              categoryFilter === cat.id ? 'text-orange-600' : 'text-slate-500'
            }`}>
              {cat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Main product list view */}
      <div className="flex-1 overflow-y-auto pb-20 px-3.5 pt-3">
        {history.length > 0 && (
          <div className="mb-2.5 flex items-center justify-between text-[10px] text-slate-400 bg-slate-100/50 px-2.5 py-1.5 rounded-lg border border-slate-200/20">
            <span>Bạn vừa xem bộ lọc trước đó...</span>
            <button onClick={handleBack} className="text-orange-500 font-bold hover:underline cursor-pointer flex items-center gap-0.5">
              <ArrowLeft size={10} /> Trở lại
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-2.5">
            <span className="text-3xl">☕</span>
            <p className="text-slate-500 text-xs font-medium">Không tìm thấy món ăn, đồ uống phù hợp</p>
            <button
              onClick={() => {
                onSetSearchQuery('');
                onSetCategoryFilter('all');
                setHistory([]);
              }}
              className="text-orange-500 font-bold text-xs hover:underline cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => onSelectProduct(prod)}
                className="bg-white p-3 rounded-2xl border border-slate-100 hover:border-orange-100 flex gap-3 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-sm"
              >
                {/* Product Image */}
                <div className="relative shrink-0 w-24 h-24 rounded-xl overflow-hidden border border-slate-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {prod.originalPrice && (
                    <span className="absolute top-1.5 left-1.5 bg-orange-500 text-white font-black text-[8px] px-1.5 py-0.5 rounded-md uppercase tracking-tight flex items-center gap-0.5">
                      <Tag size={8} />
                      KM
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-bold text-slate-800 text-[13px] leading-snug line-clamp-1">{prod.name}</h4>
                      <div className="flex items-center gap-0.5 text-amber-500 shrink-0">
                        <Star size={10} className="fill-amber-500" />
                        <span className="text-[10px] font-bold">{prod.rating}</span>
                      </div>
                    </div>

                    {prod.shopName && (
                      <div className="flex items-center gap-1 text-[9px] text-[#0f8a4f] bg-emerald-50 border border-emerald-100/40 px-1.5 py-0.5 rounded-md font-bold w-fit leading-tight">
                        <span className="text-xs shrink-0">{prod.shopLogo}</span>
                        <span className="truncate">{prod.shopName}</span>
                      </div>
                    )}

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {prod.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-end pt-1">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-extrabold text-orange-600 text-sm">
                          {prod.price.toLocaleString('vi-VN')}đ
                        </span>
                        {prod.originalPrice && (
                          <span className="text-[10px] text-slate-400 line-through">
                            {prod.originalPrice.toLocaleString('vi-VN')}đ
                          </span>
                        )}
                      </div>

                      {/* Estimated cashback badge */}
                      <span className="text-[9px] font-extrabold bg-emerald-50 text-[#0f8a4f] border border-emerald-100 px-1.5 py-0.5 rounded-md flex items-center gap-0.5 w-fit">
                        🎁 Hoàn ~{Math.round(prod.price * 0.1216).toLocaleString('vi-VN')}đ
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(prod);
                      }}
                      className="w-7 h-7 rounded-xl bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center shadow-sm shadow-orange-500/10 cursor-pointer transition font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
