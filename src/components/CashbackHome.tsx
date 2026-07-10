import React from 'react';
import { 
  ArrowLeft, ChevronRight, HelpCircle, ShoppingBag, 
  Ticket, ClipboardList, Wallet, Headset, Star 
} from 'lucide-react';

interface CashbackHomeProps {
  onBack: () => void;
  onSelectBrand: (brandId: string) => void;
}

export default function CashbackHome({ onBack, onSelectBrand }: CashbackHomeProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#f5f6f8] overflow-y-auto font-sans pb-20 select-none">
      
      {/* Top Header Bar */}
      <div className="bg-white px-4 py-3 border-b border-slate-100 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1.5 hover:bg-slate-100 rounded-full text-slate-800 transition cursor-pointer"
          >
            <ArrowLeft size={18} className="stroke-[2.5]" />
          </button>
          <h1 className="font-extrabold text-sm text-slate-800">Mua sắm hoàn tiền</h1>
        </div>
        <HelpCircle size={16} className="text-slate-400" />
      </div>

      {/* Main Banner Slider - Custom Be Theme */}
      <div className="p-4">
        <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 rounded-2xl overflow-hidden shadow-sm relative border border-amber-200">
          <div className="p-4 pr-28 text-slate-900">
            <span className="bg-black/15 text-slate-950 text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Khuyến mãi độc quyền Be x VPBank
            </span>
            <h3 className="text-xs font-bold mt-2 text-slate-800 leading-tight">SẮM TẾT THẢ GA</h3>
            <h2 className="text-base font-black text-slate-950 leading-none mt-1">BE HOÀN TIỀN CỰC ĐÃ</h2>
            <p className="text-[9px] font-semibold text-amber-950 mt-1">Hỗ trợ đặt xe, giao hàng, ăn uống thả ga!</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="bg-red-500 text-white font-extrabold text-[8px] px-2 py-0.5 rounded shadow-sm">
                ĐẾN 12.16%
              </span>
              <span className="text-[8px] text-slate-800 font-bold">Từ 15.1 - 02.2</span>
            </div>
          </div>

          {/* Be App Branding Mascot Illustration */}
          <div className="absolute right-3 bottom-2 w-20 h-20 flex flex-col items-center justify-center pointer-events-none">
            {/* Be yellow car / bike illustration symbol */}
            <span className="text-4xl animate-pulse">🛵</span>
            <div className="bg-black text-amber-400 font-black text-[9px] px-1.5 py-0.5 rounded mt-1 border border-amber-300 shadow-sm">
              be
            </div>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-1.5 mt-2.5">
          <span className="w-4 h-1.5 bg-emerald-500 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
        </div>
      </div>

      {/* Core Brand Partner Grid cards */}
      <div className="px-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          
          {/* BE (Replaces Lazada with custom yellow look & active click) */}
          <button 
            onClick={() => onSelectBrand('be')}
            id="cashback-be-brand-card"
            className="bg-white rounded-xl p-3 border border-amber-200 text-left hover:border-amber-400 shadow-xs relative transition active:scale-95 cursor-pointer flex flex-col justify-between min-h-[90px]"
          >
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-yellow-400 border border-yellow-300 flex items-center justify-center text-xs font-black text-slate-900 shadow-sm">
                be
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse"></span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-800 mt-2">be app</p>
              <div className="flex items-center justify-between text-emerald-600 mt-0.5">
                <span className="text-[9px] font-extrabold">Hoàn đến 12.16%</span>
                <ChevronRight size={10} className="stroke-[2.5]" />
              </div>
            </div>
          </button>

          {/* Shopee */}
          <div className="bg-white rounded-xl p-3 border border-slate-100 text-left shadow-xs flex flex-col justify-between min-h-[90px]">
            <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-lg shadow-sm">
              🛍️
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-800 mt-2">Shopee</p>
              <div className="flex items-center justify-between text-orange-500 mt-0.5">
                <span className="text-[9px] font-extrabold">Hoàn đến 12.9%</span>
                <ChevronRight size={10} />
              </div>
            </div>
          </div>

          {/* Tiki */}
          <div className="bg-white rounded-xl p-3 border border-slate-100 text-left shadow-xs flex flex-col justify-between min-h-[90px]">
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-lg shadow-sm">
              💙
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-800 mt-2">Tiki</p>
              <div className="flex items-center justify-between text-blue-500 mt-0.5">
                <span className="text-[9px] font-extrabold">Hoàn đến 8.5%</span>
                <ChevronRight size={10} />
              </div>
            </div>
          </div>

        </div>

        {/* Brand highlight banner strip */}
        <div className="bg-white rounded-xl p-3 border border-slate-100 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-inner">
              %
            </div>
            <div>
              <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">285 thương hiệu</span>
              <h4 className="text-xs font-extrabold text-slate-800 leading-none">Hoàn K-Points trực tiếp qua Be App</h4>
            </div>
          </div>
          <button className="text-[10px] font-black text-indigo-600 hover:underline flex items-center">
            <span>Xem thêm</span>
            <ChevronRight size={12} />
          </button>
        </div>

        {/* Voucher promotion strip */}
        <div className="bg-gradient-to-r from-red-500 to-rose-600 rounded-xl overflow-hidden shadow-xs relative">
          <div className="p-3.5 pr-20 text-white">
            <span className="bg-white/20 text-white text-[8px] px-1.5 py-0.5 rounded font-black uppercase">
              BeFood x Highlands
            </span>
            <h3 className="text-xs font-extrabold mt-1.5 leading-tight">VOUCHER THẢ GA ĐẶT MÓN TẾT</h3>
            <div className="flex gap-2 mt-1">
              <span className="bg-yellow-400 text-slate-900 text-[8px] font-black px-1 rounded">-30K ĐƠN ĐẦU</span>
              <span className="bg-white text-rose-600 text-[8px] font-black px-1 rounded">-40K CUỐI TUẦN</span>
            </div>
          </div>
          <div className="absolute right-2 bottom-1 text-4xl opacity-80 select-none">
            ☕🥤
          </div>
        </div>

        {/* Small partners grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Thương hiệu tiêu biểu</h3>
          <div className="grid grid-cols-4 gap-2">
            
            {/* La Roche Posay */}
            <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-center shadow-xs flex flex-col justify-between">
              <div className="text-center font-bold text-[8px] py-1 bg-slate-50 border border-slate-100 rounded text-slate-500">
                La Roche
              </div>
              <p className="text-[8px] text-slate-400 mt-1">Hoàn đến</p>
              <span className="text-[9px] font-extrabold text-indigo-600 leading-none">7.27%</span>
            </div>

            {/* Sulwhasoo */}
            <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-center shadow-xs flex flex-col justify-between">
              <div className="text-center font-bold text-[8px] py-1 bg-slate-50 border border-slate-100 rounded text-amber-700">
                Sulwhasoo
              </div>
              <p className="text-[8px] text-slate-400 mt-1">Hoàn đến</p>
              <span className="text-[9px] font-extrabold text-indigo-600 leading-none">6.64%</span>
            </div>

            {/* Dyson */}
            <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-center shadow-xs flex flex-col justify-between">
              <div className="text-center font-bold text-[8px] py-1 bg-slate-50 border border-slate-100 rounded text-slate-900">
                dyson
              </div>
              <p className="text-[8px] text-slate-400 mt-1">Hoàn đến</p>
              <span className="text-[9px] font-extrabold text-indigo-600 leading-none">3.46%</span>
            </div>

            {/* LocknLock */}
            <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-center shadow-xs flex flex-col justify-between">
              <div className="text-center font-bold text-[8px] py-1 bg-slate-50 border border-slate-100 rounded text-red-500">
                LocknLock
              </div>
              <p className="text-[8px] text-slate-400 mt-1">Hoàn đến</p>
              <span className="text-[9px] font-extrabold text-indigo-600 leading-none">5.36%</span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Sticky Tab Navigation Menu */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex justify-around items-center z-40 select-none pb-1">
        <button className="flex flex-col items-center justify-center w-12 h-12 text-emerald-600 font-bold">
          <ShoppingBag size={18} className="stroke-[2.5]" />
          <span className="text-[9px] mt-1 font-medium">Mua sắm</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 hover:text-slate-600">
          <Ticket size={18} />
          <span className="text-[9px] mt-1 font-medium">Voucher</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 hover:text-slate-600">
          <ClipboardList size={18} />
          <span className="text-[9px] mt-1 font-medium">Đơn hàng</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 hover:text-slate-600">
          <Wallet size={18} />
          <span className="text-[9px] mt-1 font-medium">Rút tiền</span>
        </button>

        <button className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 hover:text-slate-600">
          <Headset size={18} />
          <span className="text-[9px] mt-1 font-medium">Hỗ trợ</span>
        </button>
      </div>

    </div>
  );
}
