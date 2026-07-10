/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, Sparkles, Award, Share2, Compass, Check } from 'lucide-react';
import { PROMO_BANNERS, PRODUCTS } from '../data';
import { Product } from '../types';

interface HomeTabProps {
  onSelectProduct: (product: Product) => void;
  onNavigateToTab: (tab: string) => void;
  activeAffiliate: string | null;
  onSetCategoryFilter: (category: string) => void;
  onSetSearchQuery?: (query: string) => void;
}

const RESTAURANT_PARTNERS = [
  {
    name: 'Phúc Long Coffee & Tea',
    logo: '🍃',
    specialty: 'Trà sữa & Trà trái cây',
    rating: 4.9,
    distance: '0.8 km',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=300&auto=format&fit=crop',
    tag: 'Freeship 2km',
  },
  {
    name: 'KFC - Nguyễn Thái Học',
    logo: '🍗',
    specialty: 'Gà rán & Fastfood',
    rating: 4.8,
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=300&auto=format&fit=crop',
    tag: 'Hoàn 12.16%',
  },
  {
    name: 'Bún Chả Hà Nội Cô Giang',
    logo: '🥢',
    specialty: 'Bún chả & Nem cua bể',
    rating: 4.9,
    distance: '1.5 km',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=300&auto=format&fit=crop',
    tag: 'Đặc sản Hà Nội',
  },
  {
    name: 'Cơm Tấm Sài Gòn 1989',
    logo: '🍛',
    specialty: 'Cơm tấm sườn bì chả',
    rating: 4.8,
    distance: '2.1 km',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop',
    tag: 'Chuẩn vị Sài Gòn',
  },
  {
    name: 'Phở Bò Lý Quốc Sư',
    logo: '🍜',
    specialty: 'Phở tái lăn & Phở chín',
    rating: 4.9,
    distance: '3.0 km',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=300&auto=format&fit=crop',
    tag: 'Nóng hổi thơm ngon',
  },
  {
    name: 'The Coffee House',
    logo: '🍊',
    specialty: 'Cà phê & Bánh ngọt',
    rating: 4.7,
    distance: '0.9 km',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=300&auto=format&fit=crop',
    tag: 'Đại tiệc sinh nhật',
  },
];

export default function HomeTab({
  onSelectProduct,
  onNavigateToTab,
  activeAffiliate,
  onSetCategoryFilter,
  onSetSearchQuery,
}: HomeTabProps) {
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  // Auto scroll banners
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBannerIdx((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const popularProducts = PRODUCTS.filter((p) => p.popular);

  const categories = [
    { id: 'all', name: 'Tất cả', icon: '☕', category: 'all' },
    { id: 'coffee', name: 'Cà phê', icon: '🥤', category: 'coffee' },
    { id: 'tea', name: 'Trà Trái Cây', icon: '🍹', category: 'tea' },
    { id: 'iceblended', name: 'Đá Xay', icon: '🍧', category: 'iceblended' },
    { id: 'pastry', name: 'Bánh & Snack', icon: '🍰', category: 'pastry' },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20 space-y-5">
      {/* Welcome & Loyalty Reward Card */}
      <div className="bg-gradient-to-b from-orange-500 via-orange-500 to-white/0 px-4 pt-4 pb-6 text-white space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-orange-100 font-medium">Chào buổi chiều 👋</p>
            <h2 className="font-bold text-lg tracking-tight">Thành viên thân thiết!</h2>
          </div>
          <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full text-xs">
            <Award size={13} className="text-amber-300 fill-amber-300" />
            <span className="font-semibold">Cấp Đồng</span>
          </div>
        </div>

        {/* Loyalty Membership Card (BeCard) */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 rounded-2xl p-4 shadow-xl border border-yellow-500/20 relative overflow-hidden text-slate-100">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-yellow-500/5 rounded-full blur-xl"></div>

          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Thành viên beRewards</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold font-mono text-yellow-400">1,240</span>
                <span className="text-xs text-yellow-400 font-bold">bePoint</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-yellow-400 uppercase tracking-widest bg-yellow-950/40 px-2.5 py-0.5 rounded-full border border-yellow-500/20">be app</span>
              <p className="text-[9px] text-slate-400 mt-1.5">Mã khách hàng: BE-923847</p>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex justify-between items-center text-xs">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-400">Ưu đãi đổi thưởng tiếp theo:</span>
              <p className="font-semibold text-slate-200">Voucher 20.000đ BeFood (1.500 bePoint)</p>
            </div>
            {/* Mock barcode strip */}
            <div className="flex flex-col items-center">
              <div className="flex gap-0.5 bg-yellow-400 p-1.5 rounded">
                <div className="w-0.5 h-3.5 bg-slate-950"></div>
                <div className="w-1 h-3.5 bg-slate-950"></div>
                <div className="w-0.5 h-3.5 bg-slate-950"></div>
                <div className="w-1.5 h-3.5 bg-slate-950"></div>
                <div className="w-0.5 h-3.5 bg-slate-950"></div>
                <div className="w-1 h-3.5 bg-slate-950"></div>
                <div className="w-0.5 h-3.5 bg-slate-950"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Referred Affiliate Notification Banner if active */}
      {activeAffiliate && (
        <div className="mx-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200 p-3.5 rounded-xl shadow-xs flex items-start gap-2.5 animate-pulse">
          <div className="p-1.5 bg-orange-100 rounded-lg text-orange-600 mt-0.5 shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-xs">Ưu đãi Affiliate được kích hoạt!</h4>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Bạn đang duyệt thực đơn được giới thiệu bởi cộng tác viên <span className="font-bold text-orange-600">{activeAffiliate}</span>. Bạn được tự động giảm thêm <span className="font-bold">10% tổng đơn</span> khi thanh toán!
            </p>
          </div>
        </div>
      )}

      {/* Promotion Slider Carousel */}
      <div className="px-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-800 text-sm">Ưu đãi nổi bật</span>
          <span className="text-xs text-orange-600 font-medium cursor-pointer flex items-center gap-0.5 hover:underline">
            Tất cả <ArrowRight size={12} />
          </span>
        </div>
        
        {/* Slider container */}
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-36 bg-slate-100 border border-slate-200/50">
          <img
            src={PROMO_BANNERS[activeBannerIdx].image}
            alt={PROMO_BANNERS[activeBannerIdx].title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-3.5 text-white">
            <span className="absolute top-2.5 left-2.5 bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
              {PROMO_BANNERS[activeBannerIdx].tag}
            </span>
            <h4 className="font-bold text-xs leading-snug line-clamp-1">{PROMO_BANNERS[activeBannerIdx].title}</h4>
            <p className="text-[10px] text-slate-200 line-clamp-1 mt-0.5 font-light">
              {PROMO_BANNERS[activeBannerIdx].description}
            </p>
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-2 right-3 flex gap-1">
            {PROMO_BANNERS.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition ${
                  idx === activeBannerIdx ? 'bg-orange-500 w-3' : 'bg-white/50'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Selection Circle Bar */}
      <div className="px-4 space-y-2">
        <span className="font-bold text-slate-800 text-sm">Danh mục món</span>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onSetCategoryFilter(cat.category);
                onNavigateToTab('order');
              }}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center justify-center text-xl shadow-xs group-hover:bg-orange-100 transition">
                {cat.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-600 group-hover:text-orange-600 transition whitespace-nowrap">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Diverse Restaurant Partners Carousel */}
      <div className="px-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <Compass size={15} className="text-yellow-500 fill-yellow-100 animate-spin-slow" />
            Quán ngon BeFood dành cho bạn
          </span>
          <span
            onClick={() => {
              onSetCategoryFilter('all');
              onSetSearchQuery?.('');
              onNavigateToTab('order');
            }}
            className="text-xs text-orange-600 font-bold cursor-pointer hover:underline"
          >
            Tất cả
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
          {RESTAURANT_PARTNERS.map((shop, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSetCategoryFilter('all');
                onSetSearchQuery?.(shop.name === 'The Coffee House' ? 'The Coffee House' : shop.name.split(' - ')[0]);
                onNavigateToTab('order');
              }}
              className="w-48 bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-orange-200 shadow-2xs hover:shadow-sm transition-all duration-200 shrink-0 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative">
                <img
                  src={shop.image}
                  alt={shop.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-24 object-cover"
                />
                <span className="absolute top-2 left-2 bg-emerald-50 text-[#0f8a4f] text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide border border-emerald-100 shadow-2xs">
                  {shop.tag}
                </span>
                <span className="absolute bottom-2 right-2 bg-slate-950/70 text-yellow-400 text-[10px] font-bold px-1.5 py-0.5 rounded-lg flex items-center gap-0.5 backdrop-blur-xs">
                  {shop.logo}
                </span>
              </div>
              <div className="p-2.5 space-y-1">
                <h4 className="font-extrabold text-slate-800 text-xs line-clamp-1 leading-tight">{shop.name}</h4>
                <p className="text-[9px] text-slate-400 font-medium truncate">{shop.specialty}</p>
                <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 pt-1">
                  <span className="text-amber-500 font-extrabold">★ {shop.rating}</span>
                  <span>{shop.distance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Affiliate Promo Card Callout */}
      <div className="mx-4 bg-gradient-to-r from-orange-600 to-amber-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10">
          <Share2 size={120} />
        </div>
        <div className="max-w-[70%] space-y-1">
          <span className="bg-white/20 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Chương Trình CTV
          </span>
          <h4 className="font-bold text-sm leading-tight">Chia sẻ đồ uống, nhận ngay tiền thưởng!</h4>
          <p className="text-[10px] text-orange-100 font-light">
            Tạo mã, chia sẻ link giới thiệu cho bạn bè mua nước để cùng hưởng hoa hồng 10%.
          </p>
          <button
            onClick={() => onNavigateToTab('affiliate')}
            className="mt-2.5 bg-white text-orange-600 text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 hover:bg-orange-50 transition cursor-pointer"
          >
            <span>Tham gia ngay</span>
            <ArrowRight size={10} />
          </button>
        </div>
      </div>

      {/* Popular Menu Section */}
      <div className="px-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-800 text-sm flex items-center gap-1">
            <Flame size={15} className="text-orange-500 fill-orange-500" />
            Món ngon bán chạy
          </span>
          <span
            onClick={() => {
              onSetCategoryFilter('all');
              onNavigateToTab('order');
            }}
            className="text-xs text-orange-600 font-medium cursor-pointer hover:underline"
          >
            Xem thực đơn
          </span>
        </div>

        {/* Popular Grid */}
        <div className="grid grid-cols-2 gap-3">
          {popularProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs flex flex-col justify-between hover:shadow-md transition duration-200 cursor-pointer"
            >
              <div className="relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-32 object-cover"
                />
                <span className="absolute top-2 left-2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md uppercase">
                  Best Seller
                </span>
              </div>
              <div className="p-2.5 space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <h5 className="font-bold text-slate-800 text-[11px] line-clamp-1 leading-snug">{prod.name}</h5>
                  <p className="text-[9px] text-slate-400 line-clamp-1 leading-relaxed">{prod.description}</p>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-xs">
                      {prod.price.toLocaleString('vi-VN')}đ
                    </span>
                    {prod.originalPrice && (
                      <span className="text-[9px] text-slate-400 line-through">
                        {prod.originalPrice.toLocaleString('vi-VN')}đ
                      </span>
                    )}
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-600 flex items-center justify-center font-bold text-xs transition">
                    +
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
