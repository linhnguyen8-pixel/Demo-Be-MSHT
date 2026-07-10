import React, { useState } from 'react';
import { 
  Search, Eye, EyeOff, ChevronRight, HelpCircle, ArrowLeftRight, 
  PiggyBank, CreditCard, HandCoins, Gift, FileText, Wifi, 
  Smartphone, Gamepad2, Landmark, Store, Users, ShoppingBag, 
  Percent, Bell, Grid, QrCode, Home
} from 'lucide-react';

interface VPBankHomeProps {
  onSelectFeature: (feature: string) => void;
}

export default function VPBankHome({ onSelectFeature }: VPBankHomeProps) {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto font-sans pb-20 select-none">
      {/* VPBank Header Card with Emerald/Teal Gradient */}
      <div className="bg-gradient-to-b from-[#0a5c36] to-[#0f8a4f] pt-12 pb-6 px-4 rounded-b-[2rem] shadow-lg relative text-white">
        {/* Top bar with Profile Initials, Account, Search */}
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center font-bold text-white text-sm shadow-inner">
              NH
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-emerald-100">Số tài khoản</span>
                <button onClick={() => setShowBalance(!showBalance)} className="text-emerald-100 hover:text-white transition">
                  {showBalance ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>
              <span className="text-sm font-bold tracking-wider">
                {showBalance ? "190 283 888" : "*** *** ***"}
              </span>
            </div>
          </div>

          {/* Search Pill */}
          <div className="flex items-center gap-1.5 bg-black/15 backdrop-blur px-3 py-1.5 rounded-full border border-white/10 max-w-[120px]">
            <Search size={12} className="text-emerald-100" />
            <span className="text-[10px] text-emerald-100 font-medium">Tìm kiếm</span>
          </div>
        </div>

        {/* Brand Text or Welcome */}
        <div className="mt-5 text-center">
          <h1 className="text-lg font-black tracking-tight flex items-center justify-center gap-1">
            <span>VPBank</span>
            <span className="text-emerald-300">NEO</span>
          </h1>
          <p className="text-[10px] text-emerald-100 mt-0.5">Ngân hàng số toàn năng</p>
        </div>
      </div>

      {/* Main Feature Cards Container */}
      <div className="px-4 -mt-5 z-10 space-y-4">
        {/* 5 Core Icons Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="grid grid-cols-5 gap-1 text-center">
            <button className="flex flex-col items-center gap-1.5 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                <ArrowLeftRight size={20} className="stroke-[2]" />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight">Chuyển tiền</span>
            </button>

            <button className="flex flex-col items-center gap-1.5 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm">
                <PiggyBank size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight">Tiền gửi</span>
            </button>

            <button className="flex flex-col items-center gap-1.5 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm">
                <CreditCard size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight">Thẻ</span>
            </button>

            <button className="flex flex-col items-center gap-1.5 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shadow-sm">
                <HandCoins size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight">Khoản vay</span>
            </button>

            <button className="flex flex-col items-center gap-1.5 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shadow-sm">
                <Gift size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight">Đổi quà</span>
            </button>
          </div>
        </div>

        {/* Secondary Services Grid */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="grid grid-cols-4 gap-y-5 gap-x-2">
            
            {/* Thanh toán hóa đơn */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-emerald-600 border border-slate-100">
                <FileText size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Thanh toán hóa đơn</span>
            </button>

            {/* Tap & Pay */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-indigo-600 border border-slate-100">
                <Wifi size={18} className="rotate-45" />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Tap & Pay</span>
            </button>

            {/* Điện thoại di động */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-sky-500 border border-slate-100">
                <Smartphone size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Điện thoại di động</span>
            </button>

            {/* Games */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <span className="absolute -top-2 right-1.5 bg-red-500 text-white text-[7px] px-1 py-0.5 rounded-full font-black scale-90 z-10 shadow-sm">
                Tết
              </span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-green-600 border border-slate-100">
                <Gamepad2 size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Games</span>
            </button>

            {/* Trả góp */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <span className="absolute -top-2 right-0 bg-emerald-500 text-white text-[7px] px-1 py-0.5 rounded-full font-black scale-90 z-10 shadow-sm">
                0đ phí
              </span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-amber-500 border border-slate-100">
                <Landmark size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Trả góp</span>
            </button>

            {/* Thấu chi tín chấp */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-rose-500 border border-slate-100">
                <FileText size={18} className="text-rose-500" />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Thấu chi tín chấp</span>
            </button>

            {/* ShopQR */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <span className="absolute -top-2 right-2 bg-red-500 text-white text-[7px] px-1 py-0.5 rounded-full font-black scale-90 z-10 shadow-sm">
                Mới
              </span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-blue-500 border border-slate-100">
                <Store size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">ShopQR</span>
            </button>

            {/* Giới thiệu bạn bè */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer">
              <span className="absolute -top-2 right-2 bg-red-500 text-white text-[7px] px-1 py-0.5 rounded-full font-black scale-90 z-10 shadow-sm">
                Hot
              </span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-purple-500 border border-slate-100">
                <Users size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Giới thiệu</span>
            </button>

            {/* Mua sắm hoàn tiền (DƯỢC BẢN CHÍNH THỨC) */}
            <button 
              onClick={() => onSelectFeature('cashback')}
              id="vpbank-cashback-btn"
              className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer col-span-2 mx-auto w-full max-w-[120px] scale-105"
            >
              <span className="absolute -top-2.5 right-1.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-[7px] px-1.5 py-0.5 rounded-full font-black z-10 shadow-md border border-white animate-pulse">
                Sale 2.2 Tết linh đình
              </span>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border-2 border-orange-200 flex items-center justify-center text-orange-500 shadow-md shadow-orange-500/10">
                <ShoppingBag size={22} className="stroke-[2.5]" />
              </div>
              <span className="text-[10px] font-extrabold text-orange-600 leading-tight">Mua sắm hoàn tiền</span>
            </button>

            {/* Ưu đãi */}
            <button className="flex flex-col items-center text-center gap-1.5 relative cursor-pointer col-span-2 mx-auto w-full max-w-[120px]">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-red-500 border border-slate-100">
                <Percent size={18} />
              </div>
              <span className="text-[9px] font-semibold text-slate-700 leading-tight">Ưu đãi độc quyền</span>
            </button>

          </div>

          {/* Dots Indicator Slider */}
          <div className="flex justify-center gap-1.5 mt-5">
            <span className="w-3.5 h-1.5 bg-emerald-500 rounded-full"></span>
            <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
          </div>
        </div>

        {/* Samsung Pay banner */}
        <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 rounded-2xl p-3.5 text-white flex items-center justify-between shadow-sm cursor-pointer hover:opacity-95 transition">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-xl">
              🎁
            </div>
            <div>
              <p className="text-[10px] text-white/80 font-medium">Thêm thẻ vào SAMSUNG Pay</p>
              <h3 className="text-xs font-black tracking-tight mt-0.5">Nhận ngàn đặc quyền ưu đãi</h3>
            </div>
          </div>
          <ChevronRight size={16} className="text-white/80" />
        </div>

        {/* Plane Tet Promotion Banner */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl overflow-hidden shadow-sm relative">
          <div className="p-4 pr-24 text-white">
            <span className="bg-white/20 text-white text-[8px] px-2 py-0.5 rounded-full font-bold">VPBank x Airlines</span>
            <h3 className="text-sm font-black mt-1.5 leading-tight">Đặt vé rẻ hơn</h3>
            <h2 className="text-lg font-black text-amber-300 leading-none mt-0.5">TẾT VỀ SỚM HƠN</h2>
            <p className="text-[8px] text-emerald-100 mt-2 max-w-[150px]">Khám phá ngàn ưu đãi hoàn tiền bay Tết và voucher phòng chờ sân bay</p>
            <button className="mt-3 bg-amber-400 text-[#0a5c36] font-black text-[9px] px-3 py-1 rounded-full shadow-sm hover:bg-amber-300 transition">
              KHÁM PHÁ NGAY
            </button>
          </div>
          
          {/* Plane & Flower Graphics */}
          <div className="absolute right-2 bottom-1 w-24 h-24 pointer-events-none flex items-center justify-center opacity-90">
            <span className="text-5xl animate-bounce" style={{ animationDuration: '3s' }}>✈️</span>
            <span className="absolute bottom-2 right-2 text-2xl">🌸</span>
            <span className="absolute top-2 right-6 text-xl">✨</span>
          </div>
        </div>
      </div>

      {/* VPBank Bottom Nav Menu */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex justify-around items-center z-40 select-none pb-1">
        <button className="flex flex-col items-center justify-center w-12 h-12 text-emerald-600 font-bold">
          <Home size={18} className="stroke-[2.5]" />
          <span className="text-[9px] mt-1">Trang chủ</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400">
          <CreditCard size={18} />
          <span className="text-[9px] mt-1">Tài khoản</span>
        </button>

        {/* QR Code central floating green button */}
        <button className="flex items-center justify-center w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-lg shadow-emerald-500/20 transform -translate-y-2 border-2 border-white cursor-pointer active:scale-95 transition">
          <QrCode size={22} className="stroke-[2.5]" />
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 relative">
          <Bell size={18} />
          <span className="absolute top-2 right-3 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          <span className="text-[9px] mt-1">Thông báo</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400">
          <Grid size={18} />
          <span className="text-[9px] mt-1">Mở rộng</span>
        </button>
      </div>
    </div>
  );
}
