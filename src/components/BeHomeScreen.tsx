import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Bike, Truck, Coffee, MapPin, 
  ChevronRight, Compass, Sparkles, Navigation, Send 
} from 'lucide-react';

interface BeHomeScreenProps {
  onBack: () => void;
  onSelectFeature: (feature: string) => void;
}

export default function BeHomeScreen({ onBack, onSelectFeature }: BeHomeScreenProps) {
  const [activeModal, setActiveModal] = useState<'ride' | 'delivery' | null>(null);
  
  // States for simulated booking
  const [pickup, setPickup] = useState('180 Trần Quang Khải, Quận 1');
  const [dropoff, setDropoff] = useState('Dinh Độc Lập, Quận 1');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookRide = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setActiveModal(null);
      // Let's redirect them to order status tracking tab
      onSelectFeature('status');
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#fbfbfb] overflow-y-auto font-sans pb-20 select-none">
      
      {/* Yellow Be Header Top Bar */}
      <div className="bg-[#ffdb00] px-4 pt-10 pb-5 rounded-b-[2rem] shadow-sm relative text-slate-900">
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="p-1.5 hover:bg-black/10 rounded-full transition cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft size={16} className="stroke-[2.5]" />
            <span className="text-[10px] font-black uppercase tracking-wider">Trở lại</span>
          </button>
          
          <div className="bg-slate-900 text-[#ffdb00] font-black text-xs px-3 py-1 rounded-full border border-slate-950 shadow-md">
            be app
          </div>
        </div>

        {/* Hello and Search Bar */}
        <div className="mt-5 space-y-3.5">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-700">Chào mừng bạn quay lại</span>
            <h2 className="text-base font-black leading-tight text-slate-950">Hôm nay bạn muốn đi đâu, ăn gì?</h2>
          </div>

          <div className="bg-white rounded-xl shadow-md border border-slate-100 p-2.5 flex items-center gap-2.5">
            <Search size={16} className="text-slate-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Tìm điểm đến, món ăn ngon, thương hiệu..." 
              className="text-xs text-slate-800 placeholder-slate-400 bg-transparent outline-none w-full font-medium"
              disabled
            />
          </div>
        </div>
      </div>

      {/* Main Core Features Grid (Đặt xe, Giao hàng, Đặt thức ăn) */}
      <div className="px-4 -mt-4 z-10">
        <div className="bg-white rounded-2xl p-5 shadow-md border border-slate-100">
          <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-4">Dịch vụ nổi bật</h3>
          
          <div className="grid grid-cols-3 gap-3 text-center">
            
            {/* Đặt xe (BeBike / BeCar) */}
            <button 
              onClick={() => setActiveModal('ride')}
              id="be-ride-btn"
              className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-yellow-50/50 transition cursor-pointer border border-slate-50 hover:border-yellow-200 group active:scale-95"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#ffdb00]/10 border border-[#ffdb00]/30 flex items-center justify-center text-[#e0bd00] shadow-sm group-hover:scale-105 transition-transform duration-200">
                <Bike size={24} className="stroke-[2]" />
              </div>
              <span className="text-[10px] font-black text-slate-800 leading-tight">Đặt xe di chuyển</span>
            </button>

            {/* Giao hàng (BeDelivery) */}
            <button 
              onClick={() => setActiveModal('delivery')}
              id="be-delivery-btn"
              className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-yellow-50/50 transition cursor-pointer border border-slate-50 hover:border-yellow-200 group active:scale-95"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 shadow-sm group-hover:scale-105 transition-transform duration-200">
                <Truck size={24} />
              </div>
              <span className="text-[10px] font-black text-slate-800 leading-tight">Giao hàng siêu tốc</span>
            </button>

            {/* Đặt thức ăn (BeFood) - LAUNCHES THE ORDERING APP! */}
            <button 
              onClick={() => onSelectFeature('food')}
              id="be-food-btn"
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-[#ffdb00]/5 border-2 border-[#ffdb00]/40 text-center hover:bg-yellow-50 transition cursor-pointer group active:scale-95 relative"
            >
              <span className="absolute -top-2 right-1 bg-red-500 text-white text-[7px] px-1 py-0.5 rounded-full font-black scale-90 z-10 shadow-sm">
                Freeship
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#ffdb00] flex items-center justify-center text-slate-950 shadow-md shadow-[#ffdb00]/20 group-hover:scale-110 transition-transform duration-200">
                <Coffee size={24} className="stroke-[2.5]" />
              </div>
              <span className="text-[10px] font-black text-slate-900 leading-tight">Đặt thức ăn</span>
            </button>

          </div>
        </div>
      </div>

      {/* Promotions & Offers */}
      <div className="p-4 space-y-4">
        
        {/* Banner with 10k fixed price offer */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl overflow-hidden shadow-sm relative text-white">
          <div className="p-4 pr-24">
            <span className="bg-amber-400 text-slate-900 text-[8px] font-black px-2 py-0.5 rounded-full uppercase">
              Đồng giá BeBike
            </span>
            <h3 className="text-xs font-extrabold mt-1.5 leading-tight">CHỈ TỪ 10,000Đ</h3>
            <p className="text-[9px] text-indigo-200 mt-1">Áp dụng cho mọi khách hàng đặt xe di chuyển dưới 3km.</p>
            <button className="mt-3 bg-white text-slate-950 font-black text-[9px] px-3 py-1 rounded-full hover:bg-slate-100 transition shadow-sm">
              ĐẶT XE NGAY
            </button>
          </div>
          <div className="absolute right-2 bottom-2 text-5xl">
            🛵💨
          </div>
        </div>

        {/* Favorite locations */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa điểm yêu thích</h4>
          
          <div className="divide-y divide-slate-100">
            <div className="flex items-center justify-between py-2 cursor-pointer hover:bg-slate-50 rounded px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin size={14} className="text-[#ffdb00] shrink-0" />
                <div className="min-w-0">
                  <h5 className="text-xs font-bold text-slate-800 truncate">Văn phòng làm việc</h5>
                  <p className="text-[9px] text-slate-400 truncate">180 Trần Quang Khải, Quận 1, TP. HCM</p>
                </div>
              </div>
              <ChevronRight size={12} className="text-slate-300" />
            </div>

            <div className="flex items-center justify-between py-2 cursor-pointer hover:bg-slate-50 rounded px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin size={14} className="text-indigo-400 shrink-0" />
                <div className="min-w-0">
                  <h5 className="text-xs font-bold text-slate-800 truncate">Nhà riêng</h5>
                  <p className="text-[9px] text-slate-400 truncate">24A Điện Biên Phủ, Quận Bình Thạnh, TP. HCM</p>
                </div>
              </div>
              <ChevronRight size={12} className="text-slate-300" />
            </div>
          </div>
        </div>

      </div>

      {/* Booking Ride Mock Modal Dialog sheet */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-t-[2rem] p-5 shadow-2xl animate-slide-up space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-slate-900 shadow-sm">
                  {activeModal === 'ride' ? <Bike size={16} /> : <Truck size={16} />}
                </div>
                <h3 className="font-extrabold text-sm text-slate-800">
                  {activeModal === 'ride' ? 'Simulate BeBike Ride' : 'Simulate BeDelivery'}
                </h3>
              </div>
              <button 
                onClick={() => { setActiveModal(null); setBookingSuccess(false); }}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold px-2.5 py-1 bg-slate-100 rounded-full cursor-pointer"
              >
                Đóng
              </button>
            </div>

            {bookingSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto text-xl shadow-lg shadow-emerald-500/20 animate-bounce">
                  ✓
                </div>
                <h4 className="font-black text-sm text-slate-800">Đặt xe thành công!</h4>
                <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto">Tài xế đang di chuyển đến đón bạn. Hệ thống đang chuyển sang màn hình định vị.</p>
              </div>
            ) : (
              <form onSubmit={handleBookRide} className="space-y-4">
                <div className="space-y-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Navigation size={14} className="text-emerald-500 shrink-0" />
                    <div className="flex-1">
                      <label className="text-[8px] font-black uppercase text-slate-400 block">Điểm đón</label>
                      <input 
                        type="text" 
                        value={pickup} 
                        onChange={(e) => setPickup(e.target.value)}
                        className="text-xs text-slate-700 font-bold bg-transparent outline-none w-full"
                        required
                      />
                    </div>
                  </div>

                  <hr className="border-slate-200/60" />

                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-red-500 shrink-0" />
                    <div className="flex-1">
                      <label className="text-[8px] font-black uppercase text-slate-400 block">Điểm đến</label>
                      <input 
                        type="text" 
                        value={dropoff} 
                        onChange={(e) => setDropoff(e.target.value)}
                        className="text-xs text-slate-700 font-bold bg-transparent outline-none w-full"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-yellow-50 border border-yellow-200/50 p-3 rounded-xl">
                  <div>
                    <span className="text-[8px] font-black uppercase text-slate-400 block">Giá cước ước tính</span>
                    <span className="text-sm font-black text-slate-900">18,000đ</span>
                  </div>
                  <span className="bg-[#ffdb00] text-slate-900 text-[8px] font-black px-2 py-0.5 rounded">
                    Hoàn 12.16% K-Points
                  </span>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#ffdb00] hover:bg-[#e6c500] text-slate-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-yellow-400/20 active:scale-98 transition cursor-pointer"
                >
                  <Send size={14} />
                  <span>Xác nhận đặt dịch vụ</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
