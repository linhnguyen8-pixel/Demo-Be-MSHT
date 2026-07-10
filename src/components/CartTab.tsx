/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, MapPin, CreditCard, ChevronRight, CheckCircle2, Ticket } from 'lucide-react';
import { CartItem, PromoCode, Order } from '../types';
import { PROMO_CODES, SIMULATED_STORES } from '../data';

interface CartTabProps {
  cart: CartItem[];
  onUpdateCartItemQty: (id: string, qty: number) => void;
  onRemoveCartItem: (id: string) => void;
  onPlaceOrder: (order: Order) => void;
  activeAffiliate: string | null;
}

export default function CartTab({
  cart,
  onUpdateCartItemQty,
  onRemoveCartItem,
  onPlaceOrder,
  activeAffiliate,
}: CartTabProps) {
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [recipientName, setRecipientName] = useState('Linh Nguyễn');
  const [recipientPhone, setRecipientPhone] = useState('0909123456');
  const [recipientAddress, setRecipientAddress] = useState('180 Trần Quang Khải, Phường Tân Định, Quận 1, TP. Hồ Chí Minh');
  const [selectedStoreId, setSelectedStoreId] = useState(SIMULATED_STORES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'momo' | 'zalopay' | 'shopeepay' | 'card'>('momo');
  
  // Voucher states
  const [couponCode, setCouponCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<PromoCode | null>(null);
  const [voucherError, setVoucherError] = useState('');
  const [voucherSuccess, setVoucherSuccess] = useState('');

  // Cashback animation states
  const [cashbackPhase, setCashbackPhase] = useState<'idle' | 'processing' | 'success' | 'animating' | 'done'>('idle');
  const [currentBalance, setCurrentBalance] = useState(2450000);

  // Auto-apply CHAOCTV if activeAffiliate is set
  useEffect(() => {
    if (activeAffiliate && cart.length > 0) {
      const authVoucher = PROMO_CODES.find(v => v.code === 'CHAOCTV');
      if (authVoucher) {
        setAppliedVoucher(authVoucher);
        setVoucherSuccess('Đã áp dụng mã giới thiệu CHAOCTV (Giảm 10%)!');
        setCouponCode('CHAOCTV');
      }
    }
  }, [activeAffiliate, cart.length]);

  // Calculations
  const subtotal = cart.reduce((acc, curr) => acc + curr.totalPrice, 0);
  const deliveryFee = deliveryType === 'delivery' ? 18000 : 0;
  
  let discount = 0;
  if (appliedVoucher) {
    if (appliedVoucher.code === 'FREEPLAY') {
      discount = Math.min(deliveryFee, appliedVoucher.discountValue);
    } else if (appliedVoucher.discountType === 'percentage') {
      discount = Math.round((subtotal * appliedVoucher.discountValue) / 100);
    } else {
      discount = appliedVoucher.discountValue;
    }
  }

  // Ensure discount doesn't exceed subtotal
  discount = Math.min(subtotal, discount);
  const total = subtotal + deliveryFee - discount;

  // Timed transitions for cashback animation steps
  useEffect(() => {
    if (cashbackPhase === 'processing') {
      const t1 = setTimeout(() => {
        setCashbackPhase('success');
      }, 1500);
      return () => clearTimeout(t1);
    } else if (cashbackPhase === 'success') {
      const t2 = setTimeout(() => {
        setCashbackPhase('animating');
      }, 1200);
      return () => clearTimeout(t2);
    }
  }, [cashbackPhase]);

  // Dynamic ticking counter of balance in VPBank during cashback flow
  useEffect(() => {
    if (cashbackPhase === 'animating') {
      const cashbackAmount = Math.round(total * 0.1216);
      const startBalance = 2450000;
      const targetBalance = startBalance + cashbackAmount;
      const duration = 2000; // 2 seconds
      const stepTime = 30; // 30ms per update
      const totalSteps = duration / stepTime;
      let step = 0;

      const timer = setInterval(() => {
         step++;
         const progress = step / totalSteps;
         // easing out quadratic
         const easeProgress = 1 - (1 - progress) * (1 - progress);
         const nextVal = Math.round(startBalance + cashbackAmount * easeProgress);
         
         if (step >= totalSteps) {
           setCurrentBalance(targetBalance);
           clearInterval(timer);
           setTimeout(() => {
             setCashbackPhase('done');
           }, 1200);
         } else {
           setCurrentBalance(nextVal);
         }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [cashbackPhase, total]);

  const handleApplyVoucher = (codeToApply?: string) => {
    setVoucherError('');
    setVoucherSuccess('');
    const targetCode = (codeToApply || couponCode).trim().toUpperCase();

    if (!targetCode) {
      setVoucherError('Vui lòng nhập mã coupon');
      return;
    }

    const voucher = PROMO_CODES.find(v => v.code === targetCode);
    if (!voucher) {
      setVoucherError('Mã giảm giá không tồn tại hoặc đã hết hạn.');
      setAppliedVoucher(null);
      return;
    }

    if (subtotal < voucher.minOrderValue) {
      setVoucherError(`Đơn hàng tối thiểu từ ${voucher.minOrderValue.toLocaleString('vi-VN')}đ để áp dụng.`);
      setAppliedVoucher(null);
      return;
    }

    setAppliedVoucher(voucher);
    setCouponCode(targetCode);
    setVoucherSuccess(`Áp dụng thành công mã ${voucher.code}!`);
  };

  const handleRemoveVoucher = () => {
    setAppliedVoucher(null);
    setCouponCode('');
    setVoucherSuccess('');
    setVoucherError('');
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;

    if (deliveryType === 'delivery' && !recipientAddress.trim()) {
      setVoucherError('Vui lòng điền địa chỉ nhận hàng.');
      return;
    }
    if (!recipientName.trim()) {
      setVoucherError('Vui lòng nhập tên người nhận.');
      return;
    }
    if (!recipientPhone.trim()) {
      setVoucherError('Vui lòng nhập số điện thoại.');
      return;
    }

    setCashbackPhase('processing');
  };

  if (cart.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shadow-inner">
          <ShoppingBag size={28} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-slate-800 text-sm">Giỏ hàng đang trống</h4>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Bạn chưa chọn món nào vào giỏ hàng. Hãy lướt qua thực đơn với những loại nước ngon mát của chúng tôi!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
      {/* Scrollable list of items and checkout options */}
      <div className="flex-1 overflow-y-auto pb-24 px-3.5 pt-3 space-y-4">
        {/* Recipient Delivery Selector */}
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setDeliveryType('delivery')}
              className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                deliveryType === 'delivery'
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Giao tận nơi
            </button>
            <button
              onClick={() => setDeliveryType('pickup')}
              className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                deliveryType === 'pickup'
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tự đến lấy (Pickup)
            </button>
          </div>

          {/* Delivery fields */}
          {deliveryType === 'delivery' ? (
            <div className="space-y-2.5 pt-1 text-xs">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-orange-500 mt-1 shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <span className="font-bold text-slate-800">Địa chỉ giao hàng</span>
                  <textarea
                    rows={2}
                    value={recipientAddress}
                    onChange={(e) => setRecipientAddress(e.target.value)}
                    placeholder="Nhập địa chỉ nhà, tên đường, số ngõ..."
                    className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-xs bg-slate-5/50 focus:bg-white resize-none transition"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-orange-500 mt-0.5 shrink-0" />
                <div className="flex-1 space-y-1">
                  <span className="font-bold text-slate-800">Chọn cửa hàng nhận món</span>
                  <select
                    value={selectedStoreId}
                    onChange={(e) => setSelectedStoreId(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-xs bg-slate-50 cursor-pointer"
                  >
                    {SIMULATED_STORES.map(store => (
                      <option key={store.id} value={store.id}>
                        {store.name} ({store.distance})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Recipient Details */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-slate-700">Họ tên người nhận</span>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Họ tên..."
                className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 bg-slate-5/50 focus:bg-white"
              />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-slate-700">Số điện thoại</span>
              <input
                type="tel"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                placeholder="SĐT..."
                className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 bg-slate-5/50 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* List of Cart Items */}
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
          <h4 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-2">Món đã chọn</h4>
          <div className="divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={item.id} className="py-2.5 flex gap-3 first:pt-0 last:pb-0 text-xs">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-cover rounded-xl border border-slate-100 shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <h5 className="font-bold text-slate-800 text-xs line-clamp-1">{item.product.name}</h5>
                      <button
                        onClick={() => onRemoveCartItem(item.id)}
                        className="text-slate-400 hover:text-red-500 p-0.5 transition cursor-pointer shrink-0"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    {/* Item Customizations */}
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                      Size {item.size}
                      {item.product.category !== 'pastry' && ` • ${item.sugar} đường • ${item.ice} đá`}
                      {item.toppings.length > 0 && ` • +${item.toppings.map(t => t.name).join(', ')}`}
                      {item.note && ` (${item.note})`}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-1.5">
                    <span className="font-bold text-orange-600 text-xs">
                      {item.totalPrice.toLocaleString('vi-VN')}đ
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateCartItemQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="font-bold text-slate-800 text-xs w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCartItemQty(item.id, item.quantity + 1)}
                        className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promo Voucher Area */}
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-2.5">
          <span className="font-bold text-slate-800 text-xs flex items-center gap-1">
            <Ticket size={14} className="text-orange-500" />
            Khuyến mãi / Mã giảm giá
          </span>

          <div className="flex gap-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Nhập mã ưu đãi (Ví dụ: TCH35, FREEPLAY)"
              disabled={appliedVoucher !== null}
              className="flex-1 px-3 py-1.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-orange-500 bg-slate-50 focus:bg-white transition disabled:opacity-75 disabled:bg-slate-100"
            />
            {appliedVoucher ? (
              <button
                onClick={handleRemoveVoucher}
                className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded-xl text-xs transition cursor-pointer border border-red-200"
              >
                Hủy áp dụng
              </button>
            ) : (
              <button
                onClick={() => handleApplyVoucher()}
                className="bg-slate-850 hover:bg-slate-750 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition cursor-pointer shadow-sm"
              >
                Áp dụng
              </button>
            )}
          </div>

          {/* Quick voucher select chips */}
          {!appliedVoucher && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PROMO_CODES.map((v) => (
                <button
                  key={v.code}
                  onClick={() => handleApplyVoucher(v.code)}
                  className="bg-orange-50/50 hover:bg-orange-100 border border-orange-100 px-2 py-1 rounded-lg text-[10px] text-orange-700 font-bold flex items-center gap-1 transition"
                >
                  <span>{v.code}</span>
                  <span className="font-light opacity-85">({v.code === 'CHAOCTV' ? '-10%' : v.code === 'TCH35' ? '-35k' : 'Freeship'})</span>
                </button>
              ))}
            </div>
          )}

          {voucherError && <p className="text-red-500 text-[10px] font-semibold">{voucherError}</p>}
          {voucherSuccess && <p className="text-emerald-600 text-[10px] font-semibold flex items-center gap-1">
            <CheckCircle2 size={11} className="fill-emerald-100 text-emerald-600" />
            {voucherSuccess}
          </p>}
        </div>

        {/* Payment Methods */}
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-2.5">
          <span className="font-bold text-slate-800 text-xs flex items-center gap-1">
            <CreditCard size={14} className="text-orange-500" />
            Phương thức thanh toán
          </span>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => setPaymentMethod('momo')}
              className={`p-2 border.5 rounded-xl flex items-center gap-2 transition cursor-pointer text-left ${
                paymentMethod === 'momo'
                  ? 'border-pink-500 bg-pink-50/30 font-bold text-pink-700'
                  : 'border-slate-100 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <div className="w-5 h-5 bg-pink-500 rounded-md flex items-center justify-center text-white text-[9px] font-black shrink-0">Mo</div>
              <span className="truncate">Ví MoMo</span>
            </button>
            <button
              onClick={() => setPaymentMethod('zalopay')}
              className={`p-2 border.5 rounded-xl flex items-center gap-2 transition cursor-pointer text-left ${
                paymentMethod === 'zalopay'
                  ? 'border-sky-500 bg-sky-50/30 font-bold text-sky-700'
                  : 'border-slate-100 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <div className="w-5 h-5 bg-blue-500 rounded-md flex items-center justify-center text-white text-[9px] font-black shrink-0">Za</div>
              <span className="truncate">ZaloPay</span>
            </button>
            <button
              onClick={() => setPaymentMethod('shopeepay')}
              className={`p-2 border.5 rounded-xl flex items-center gap-2 transition cursor-pointer text-left ${
                paymentMethod === 'shopeepay'
                  ? 'border-orange-500 bg-orange-50/30 font-bold text-orange-700'
                  : 'border-slate-100 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <div className="w-5 h-5 bg-orange-600 rounded-md flex items-center justify-center text-white text-[9px] font-black shrink-0">Sp</div>
              <span className="truncate">ShopeePay</span>
            </button>
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`p-2 border.5 rounded-xl flex items-center gap-2 transition cursor-pointer text-left ${
                paymentMethod === 'cash'
                  ? 'border-emerald-600 bg-emerald-50/30 font-bold text-emerald-800'
                  : 'border-slate-100 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <div className="w-5 h-5 bg-emerald-600 rounded-md flex items-center justify-center text-white text-xs shrink-0">💵</div>
              <span className="truncate">Tiền mặt</span>
            </button>
          </div>
        </div>

        {/* Payment Summary breakdown */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs space-y-3 text-xs text-slate-600">
          <h4 className="font-extrabold text-slate-800 border-b border-slate-100 pb-2 mb-1.5 text-xs flex justify-between items-center">
            <span>Chi tiết thanh toán</span>
            <span className="text-[10px] bg-yellow-400 text-slate-900 font-extrabold px-2 py-0.5 rounded">BeFood</span>
          </h4>
          
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Tổng tiền món ăn (tạm tính)</span>
            <span className="font-bold text-slate-800">{subtotal.toLocaleString('vi-VN')}đ</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Phí vận chuyển</span>
            <span className="font-bold text-slate-800">{deliveryFee === 0 ? 'Miễn phí' : `${deliveryFee.toLocaleString('vi-VN')}đ`}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-red-500 font-medium">
              <span>Mã giảm giá đã áp dụng</span>
              <span>-{discount.toLocaleString('vi-VN')}đ</span>
            </div>
          )}

          {/* Highlighted VPBank Cashback Box */}
          <div className="bg-emerald-50/70 border border-emerald-200 p-2.5 rounded-xl flex items-center justify-between text-[#0f8a4f] mt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-bold">Được hoàn (12.16% qua VPBank)</span>
            </div>
            <span className="font-black text-sm">+{Math.round(total * 0.1216).toLocaleString('vi-VN')}đ</span>
          </div>

          <div className="flex justify-between pt-2.5 border-t border-slate-100 text-slate-800 font-black text-sm">
            <span>Tổng thanh toán thực tế</span>
            <span className="text-orange-600 text-base">{(total).toLocaleString('vi-VN')}đ</span>
          </div>

          <p className="text-[9.5px] text-slate-400 leading-tight">
            * Bạn sẽ thanh toán gốc <strong className="text-slate-700">{total.toLocaleString('vi-VN')}đ</strong> và được hoàn lại trực tiếp <strong className="text-emerald-600">{Math.round(total * 0.1216).toLocaleString('vi-VN')}đ</strong> vào tài khoản VPBank Neo ngay khi giao dịch hoàn tất.
          </p>
        </div>
      </div>

      {/* Floating Checkout Button Bar at the very bottom */}
      <div className="absolute bottom-16 left-0 right-0 p-4 bg-white border-t border-slate-100 shadow-2xl flex items-center justify-between shrink-0 z-40">
        <div>
          <span className="text-[10px] text-slate-400 font-medium">Tổng số tiền:</span>
          <p className="font-black text-orange-600 text-lg leading-tight">{(total).toLocaleString('vi-VN')}đ</p>
        </div>
        <button
          onClick={handleSubmitOrder}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold py-3 px-6 rounded-xl shadow-md shadow-orange-500/20 text-sm transition cursor-pointer flex items-center gap-1"
        >
          <span>Đặt hàng ngay</span>
          <ChevronRight size={16} />
        </button>
      </div>

      {cashbackPhase !== 'idle' && (
        <div className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col items-center justify-center p-4 font-sans text-white select-none">
          
          {/* Custom keyframes style injection for coins */}
          <style>{`
            @keyframes flyCoin {
              0% {
                transform: translate(0, 0) scale(0.6) rotate(0deg);
                opacity: 0;
              }
              15% {
                opacity: 1;
              }
              85% {
                opacity: 1;
              }
              100% {
                transform: translate(var(--tx), var(--ty)) scale(1.2) rotate(360deg);
                opacity: 0;
              }
            }
            .coin-particle {
              position: absolute;
              animation: flyCoin var(--dur) cubic-bezier(0.16, 1, 0.3, 1) var(--delay) forwards;
              pointer-events: none;
            }
          `}</style>

          {/* Phase 1: Processing */}
          {cashbackPhase === 'processing' && (
            <div className="text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto flex items-center justify-center">
                <span className="text-lg">🔒</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-sm text-slate-100 tracking-tight">Đang kết nối cổng VPBank...</h3>
                <p className="text-[10px] text-slate-400 max-w-[240px] mx-auto">Vui lòng không đóng ứng dụng. Giao dịch đang được bảo mật bằng mã hóa 256-bit.</p>
              </div>
            </div>
          )}

          {/* Phase 2: Success */}
          {cashbackPhase === 'success' && (
            <div className="text-center space-y-4 animate-scale-up">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-3xl shadow-lg shadow-emerald-500/30 animate-bounce">
                ✓
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-sm text-emerald-400 uppercase tracking-wider">Thanh toán thành công!</h3>
                <p className="text-[10px] text-slate-200">Đơn hàng BeFood đã được tiếp nhận</p>
                <p className="text-[9px] text-slate-400 mt-2 animate-pulse">Đang chuẩn bị hoàn tiền 12.16%...</p>
              </div>
            </div>
          )}

          {/* Phase 3: Animating Cashback */}
          {cashbackPhase === 'animating' && (
            <div className="w-full flex flex-col items-center justify-between h-full py-10 animate-fade-in">
              
              {/* TOP: VPBank Virtual Card */}
              <div className="w-full max-w-[280px] bg-gradient-to-br from-[#12422c] to-[#0a8a4f] rounded-2xl p-4.5 border border-emerald-500/30 shadow-2xl relative overflow-hidden transition-all duration-300 transform hover:scale-102">
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl"></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[8px] text-emerald-200 uppercase tracking-widest font-black block">Tài khoản thanh toán</span>
                    <h4 className="text-xs font-bold text-white tracking-wide mt-0.5">VPBank Mastercard</h4>
                  </div>
                  <span className="text-emerald-300 font-extrabold text-[10px] bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    NEO Cashback
                  </span>
                </div>

                <div className="space-y-2 relative z-10">
                  <span className="text-[9px] text-emerald-200 block">Số dư hiện tại</span>
                  <div className="flex items-baseline gap-1 animate-pulse">
                    <span className="text-lg font-black text-white tracking-tight">
                      {currentBalance.toLocaleString('vi-VN')}
                    </span>
                    <span className="text-xs font-bold text-emerald-300">đ</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6 text-[8px] text-emerald-100/70 font-mono">
                  <span>**** **** **** 8888</span>
                  <span className="bg-yellow-400 text-slate-900 font-black text-[7px] px-1 rounded-sm leading-none py-0.5">VIP</span>
                </div>
              </div>

              {/* CENTER: COIN FLOW STAGE */}
              <div className="relative w-full flex-1 flex items-center justify-center my-4 overflow-hidden">
                {/* Visual link beam */}
                <div className="absolute w-1 h-full bg-gradient-to-b from-emerald-500/20 to-yellow-500/20 rounded-full blur-xs"></div>

                {/* Coin particles */}
                {Array.from({ length: 18 }).map((_, idx) => {
                  const tx = `${-100 + Math.random() * 200}px`; // random disperse
                  const ty = `${-180 - Math.random() * 120}px`; // fly up toward card
                  const delay = `${idx * 0.08}s`;
                  const dur = `${1.0 + Math.random() * 0.4}s`;
                  return (
                    <div 
                      key={idx}
                      className="coin-particle text-xl z-20"
                      style={{ 
                        '--tx': tx, 
                        '--ty': ty, 
                        '--delay': delay, 
                        '--dur': dur,
                        left: '50%',
                        bottom: '20px',
                        transform: 'translateX(-50%)'
                      } as React.CSSProperties}
                    >
                      🪙
                    </div>
                  );
                })}

                {/* Sparkling effects */}
                <div className="absolute top-1/3 left-1/4 text-yellow-400 text-sm animate-pulse">✨</div>
                <div className="absolute top-1/2 right-1/4 text-yellow-400 text-xs animate-ping">✨</div>
                <div className="absolute bottom-1/3 left-1/3 text-emerald-400 text-sm animate-bounce">⚡</div>
              </div>

              {/* BOTTOM: Be Food Cashback Emitter */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-slate-900 shadow-lg shadow-yellow-500/20 border-2 border-white relative">
                  <span className="text-2xl animate-bounce">🛵</span>
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] px-1.5 py-0.5 rounded-full font-black">be</span>
                </div>
                <div className="text-center">
                  <span className="text-[9px] text-yellow-400 font-extrabold uppercase tracking-widest block">Nguồn hoàn tiền</span>
                  <h4 className="text-xs font-black text-slate-100">BeFood Order Cashback</h4>
                  <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1.5 inline-block">
                    +{(Math.round(total * 0.1216)).toLocaleString('vi-VN')}đ (12.16%)
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Phase 4: Completed Receipt */}
          {cashbackPhase === 'done' && (
            <div className="w-full max-w-[280px] bg-white rounded-3xl p-5 text-slate-800 shadow-2xl animate-scale-up space-y-4">
              <div className="text-center space-y-1 pb-3 border-b border-dashed border-slate-200">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h4 className="font-extrabold text-xs text-emerald-600 uppercase tracking-widest pt-1">HOÀN TIỀN THÀNH CÔNG</h4>
                <p className="text-[9px] text-slate-400">Giao dịch VPBank Neo liên kết Be App</p>
              </div>

              {/* Receipt info */}
              <div className="space-y-2 text-[11px] leading-relaxed">
                <div className="flex justify-between">
                  <span className="text-slate-400">Đơn vị thanh toán</span>
                  <span className="font-bold text-slate-800">BeFood App</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tổng thanh toán</span>
                  <span className="font-bold text-slate-800">{total.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50 p-1.5 rounded">
                  <span>Hoàn lại VPBank</span>
                  <span>+{Math.round(total * 0.1216).toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-400">Mã giao dịch</span>
                  <span className="font-mono font-bold text-slate-700">VPB{Math.floor(100000 + Math.random() * 899999)}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-400">Số dư VPBank mới</span>
                  <span className="font-bold text-[#0f8a4f]">{(2450000 + Math.round(total * 0.1216)).toLocaleString('vi-VN')}đ</span>
                </div>
              </div>

              {/* Success greeting info */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5 text-center">
                <p className="text-[10px] text-emerald-800 font-medium leading-tight">
                  🎉 Hoan nghênh! Hoàn tiền đã được cộng trực tiếp vào số dư thẻ VPBank của bạn thành công.
                </p>
              </div>

              {/* Call to Action to see live delivery tracking */}
              <button 
                onClick={() => {
                  const finalAddress = deliveryType === 'delivery' 
                    ? recipientAddress 
                    : SIMULATED_STORES.find(s => s.id === selectedStoreId)?.name || '';

                  const newOrder: Order = {
                    id: `TCH-${Math.floor(100000 + Math.random() * 900000)}`,
                    items: [...cart],
                    subtotal,
                    deliveryFee,
                    discount,
                    total,
                    recipientName,
                    recipientPhone,
                    recipientAddress: finalAddress,
                    deliveryType,
                    paymentMethod,
                    status: 'pending',
                    date: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN'),
                    affiliateCode: activeAffiliate || undefined,
                    timeline: [
                      { status: 'pending', time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }), title: 'Đã nhận đơn hàng', description: 'BeFood đang chuyển giao cho đối tác nhà bếp', completed: true },
                      { status: 'preparing', time: '--:--', title: 'Đang chuẩn bị', description: 'Cửa hàng đang đóng gói ly sành và đồ uống nóng hổi', completed: false },
                      { status: 'delivering', time: '--:--', title: 'Shipper BeBike đang giao', description: 'Tài xế Be đang vội vã đem đồ uống thơm ngon đến cho bạn', completed: false },
                      { status: 'delivered', time: '--:--', title: 'Giao hàng thành công', description: 'Chúc bạn thưởng thức đồ uống ngon miệng!', completed: false },
                    ]
                  };
                  onPlaceOrder(newOrder);
                  setCashbackPhase('idle');
                }}
                className="w-full bg-[#ffdb00] hover:bg-[#e6c500] text-slate-900 font-black py-2.5 rounded-xl text-xs transition cursor-pointer text-center shadow-md shadow-yellow-400/10 block active:scale-98"
              >
                Theo dõi đơn hàng trên Be
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
