/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, ArrowLeft } from 'lucide-react';
import { Product, ToppingOption, CartItem } from '../types';
import { TOPPING_OPTIONS } from '../data';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [size, setSize] = useState<'S' | 'M' | 'L'>('S');
  const [sugar, setSugar] = useState<'0%' | '30%' | '70%' | '100%'>('100%');
  const [ice, setIce] = useState<'0%' | '50%' | '100%'>('100%');
  const [selectedToppings, setSelectedToppings] = useState<ToppingOption[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [note, setNote] = useState<string>('');
  const [totalItemPrice, setTotalItemPrice] = useState<number>(0);

  // Reset defaults when product changes
  useEffect(() => {
    if (product) {
      setSize('S');
      setSugar('100%');
      setIce('100%');
      setSelectedToppings([]);
      setQuantity(1);
      setNote('');
    }
  }, [product]);

  // Calculate price dynamically
  useEffect(() => {
    if (!product) return;
    let basePrice = product.price;
    
    // Size cost
    if (size === 'M') basePrice += 6000;
    if (size === 'L') basePrice += 10000;

    // Toppings cost
    const toppingsCost = selectedToppings.reduce((acc, curr) => acc + curr.price, 0);

    setTotalItemPrice((basePrice + toppingsCost) * quantity);
  }, [product, size, selectedToppings, quantity]);

  if (!product) return null;

  const handleToppingToggle = (topping: ToppingOption) => {
    const exists = selectedToppings.find(t => t.id === topping.id);
    if (exists) {
      setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleAdd = () => {
    const cartItem: CartItem = {
      id: `${product.id}-${size}-${sugar}-${ice}-${selectedToppings.map(t => t.id).sort().join('-')}-${note ? encodeURIComponent(note) : 'no-note'}`,
      product,
      size,
      sugar,
      ice,
      toppings: selectedToppings,
      quantity,
      totalPrice: totalItemPrice,
      note,
    };
    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50 flex flex-col justify-end">
      {/* Semi-transparent backdrop closer area */}
      <div className="flex-1" onClick={onClose}></div>

      {/* Sheet content */}
      <div className="bg-white rounded-t-3xl max-h-[85%] flex flex-col overflow-hidden shadow-2xl relative animate-in slide-in-from-bottom duration-300">
        {/* Header bar */}
        <div className="flex justify-between items-center px-4 py-3.5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition cursor-pointer flex items-center justify-center border border-slate-200/50"
              title="Quay lại thực đơn"
            >
              <ArrowLeft size={16} className="text-orange-500 stroke-[3]" />
            </button>
            <h3 className="font-bold text-slate-800 text-base line-clamp-1">Tùy chỉnh món</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-5 text-sm">
          {/* Main Product Info */}
          <div className="flex gap-3 pb-4 border-b border-slate-100">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-20 h-20 object-cover rounded-xl shrink-0 shadow-sm border border-slate-100"
            />
            <div className="flex flex-col justify-between py-0.5">
              <div>
                <h4 className="font-bold text-slate-800 text-sm leading-snug">{product.name}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">{product.description}</p>
              </div>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="font-bold text-orange-600 text-base">
                  {product.price.toLocaleString('vi-VN')}đ
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {product.originalPrice.toLocaleString('vi-VN')}đ
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Size selection */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-800">Chọn kích cỡ (Size)</span>
              <span className="text-[11px] text-slate-400 font-medium">Bắt buộc</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSize('S')}
                className={`py-2 px-3 border rounded-xl flex flex-col items-center justify-center transition cursor-pointer ${
                  size === 'S'
                    ? 'border-orange-500 bg-orange-50 text-orange-600 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Nhỏ (S)</span>
                <span className="text-[10px] opacity-80 mt-0.5">+ 0đ</span>
              </button>
              <button
                type="button"
                onClick={() => setSize('M')}
                className={`py-2 px-3 border rounded-xl flex flex-col items-center justify-center transition cursor-pointer ${
                  size === 'M'
                    ? 'border-orange-500 bg-orange-50 text-orange-600 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Vừa (M)</span>
                <span className="text-[10px] opacity-80 mt-0.5">+ 6.000đ</span>
              </button>
              <button
                type="button"
                onClick={() => setSize('L')}
                className={`py-2 px-3 border rounded-xl flex flex-col items-center justify-center transition cursor-pointer ${
                  size === 'L'
                    ? 'border-orange-500 bg-orange-50 text-orange-600 font-bold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Lớn (L)</span>
                <span className="text-[10px] opacity-80 mt-0.5">+ 10.000đ</span>
              </button>
            </div>
          </div>

          {/* Toppings - Hide for products without toppings option or pastry */}
          {product.category !== 'pastry' && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-800">Thêm Topping</span>
                <span className="text-[11px] text-slate-400 font-medium">Tùy chọn</span>
              </div>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
                {TOPPING_OPTIONS.map((topping) => {
                  const isSelected = selectedToppings.some(t => t.id === topping.id);
                  return (
                    <div
                      key={topping.id}
                      onClick={() => handleToppingToggle(topping)}
                      className="flex justify-between items-center px-3.5 py-2.5 hover:bg-slate-50 transition cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center transition ${
                            isSelected
                              ? 'bg-orange-500 border-orange-500 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check size={11} className="stroke-[3]" />}
                        </div>
                        <span className={`text-slate-700 ${isSelected ? 'font-medium' : ''}`}>
                          {topping.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        +{(topping.price).toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ice / Sugar levels - Only for drinks */}
          {product.category !== 'pastry' && (
            <>
              {/* Sugar options */}
              <div className="space-y-2">
                <span className="font-bold text-slate-800">Mức đường</span>
                <div className="grid grid-cols-4 gap-2">
                  {(['0%', '30%', '70%', '100%'] as const).map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setSugar(sug)}
                      className={`py-1.5 px-2 text-xs border rounded-lg transition text-center cursor-pointer ${
                        sugar === sug
                          ? 'border-orange-500 bg-orange-50 text-orange-600 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {sug === '100%' ? '100% (Chuẩn)' : sug === '0%' ? 'Không đường' : sug}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ice options */}
              <div className="space-y-2">
                <span className="font-bold text-slate-800">Mức đá</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['0%', '50%', '100%'] as const).map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setIce(ic)}
                      className={`py-1.5 px-2 text-xs border rounded-lg transition text-center cursor-pointer ${
                        ice === ic
                          ? 'border-orange-500 bg-orange-50 text-orange-600 font-bold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {ic === '100%' ? '100% (Chuẩn)' : ic === '0%' ? 'Không đá' : 'Ít đá (50%)'}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Special notes */}
          <div className="space-y-1.5">
            <span className="font-bold text-slate-800">Ghi chú thêm</span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: ít sữa ngọt mát, thạch để riêng..."
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500 text-xs placeholder:text-slate-400 bg-slate-50/50 focus:bg-white transition"
            />
          </div>
        </div>

        {/* Footer controls: Quantity and Add To Cart */}
        <div className="p-4 border-t border-slate-100 bg-white space-y-3 shrink-0">
          <div className="flex justify-between items-center">
            <span className="font-bold text-slate-700">Số lượng</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-600 flex items-center justify-center transition cursor-pointer"
              >
                <Minus size={14} />
              </button>
              <span className="font-bold text-slate-800 text-base w-6 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* VPBank Expected Cashback highlight banner */}
          <div className="bg-emerald-50 border border-emerald-100 p-2.5 px-3.5 rounded-xl flex items-center justify-between text-[#0f8a4f] text-[11px] font-bold">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Hoàn tiền dự kiến (12.16% qua VPBank)</span>
            </div>
            <span className="font-black text-xs">+{Math.round(totalItemPrice * 0.1216).toLocaleString('vi-VN')}đ</span>
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 text-center transition flex justify-between items-center cursor-pointer"
          >
            <span>Thêm vào giỏ hàng</span>
            <span className="bg-white/20 px-2.5 py-0.5 rounded-lg text-xs tracking-wide">
              {totalItemPrice.toLocaleString('vi-VN')}đ
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
