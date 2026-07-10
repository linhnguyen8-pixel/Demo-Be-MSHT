/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Package, Bike, CheckCircle, Clock, XCircle, ArrowRight, User, Phone, MapPin, Truck, ChevronDown } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderStatusTabProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export default function OrderStatusTab({ orders, onUpdateOrderStatus }: OrderStatusTabProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders.length > 0 ? orders[0].id : null
  );

  // Fallback if current selected order is deleted/invalid
  const activeOrder = orders.find((o) => o.id === selectedOrderId) || (orders.length > 0 ? orders[0] : null);

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-orange-500" />;
      case 'preparing':
        return <Package size={16} className="text-blue-500" />;
      case 'delivering':
        return <Bike size={16} className="text-purple-500 animate-bounce" />;
      case 'delivered':
        return <CheckCircle size={16} className="text-emerald-500" />;
      case 'cancelled':
        return <XCircle size={16} className="text-red-500" />;
    }
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return <span className="bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 rounded-lg text-[9px] font-bold">Chờ duyệt</span>;
      case 'preparing':
        return <span className="bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-lg text-[9px] font-bold">Đang chế biến</span>;
      case 'delivering':
        return <span className="bg-purple-50 text-purple-600 border border-purple-100 px-2 py-0.5 rounded-lg text-[9px] font-bold">Đang giao</span>;
      case 'delivered':
        return <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-lg text-[9px] font-bold">Thành công</span>;
      case 'cancelled':
        return <span className="bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-lg text-[9px] font-bold">Đã hủy đơn</span>;
    }
  };

  // Shipper position on path depending on state
  const getShipperProgressPct = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 5;
      case 'preparing': return 25;
      case 'delivering': return 65;
      case 'delivered': return 100;
      case 'cancelled': return 0;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shadow-inner">
          <Truck size={28} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-slate-800 text-sm">Chưa có đơn hàng nào</h4>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Bạn chưa thực hiện đơn đặt món nào. Hãy chọn vài món uống mát lạnh tại Tab Đặt món và trải nghiệm nhé!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
      {/* Scrollable container */}
      <div className="flex-1 overflow-y-auto pb-24 px-3.5 pt-3 space-y-4">
        {/* Quick order selector dropdown */}
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-1.5 shrink-0">
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Chọn đơn hàng theo dõi:</label>
          <div className="relative">
            <select
              value={activeOrder?.id || ''}
              onChange={(e) => {
                setSelectedOrderId(e.target.value);
              }}
              className="w-full p-2 border border-slate-200 rounded-xl text-xs bg-slate-50 cursor-pointer pr-8 font-bold text-slate-700 focus:outline-none focus:border-orange-500"
            >
              {orders.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.id} • {o.total.toLocaleString('vi-VN')}đ • {o.items.length} món ({o.date})
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {activeOrder && (
          <>
            {activeOrder.status === 'delivered' && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-2xl flex items-center gap-3 shadow-2xs animate-pulse">
                <span className="text-xl">🎉</span>
                <div className="flex-1 text-xs">
                  <h4 className="font-extrabold text-emerald-900 leading-tight">Giao hàng thành công!</h4>
                  <p className="text-[10px] text-emerald-700 leading-normal mt-0.5">
                    Đơn hàng đã hoàn tất. Bạn đang tự động quay về <strong>Trang chủ BeFood</strong> để khám phá các món ngon khác...
                  </p>
                </div>
              </div>
            )}

            {/* Simulation Controller Panel */}
            <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-md border border-slate-800 space-y-2.5">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
                  Bảng điều khiển trạng thái đơn hàng (DEMO)
                </span>
                <span className="text-[9px] text-slate-400">Giả lập shipper/Cửa hàng</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpdateOrderStatus(activeOrder.id, 'preparing')}
                  disabled={activeOrder.status === 'preparing' || activeOrder.status === 'delivered' || activeOrder.status === 'cancelled'}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-bold text-center transition cursor-pointer ${
                    activeOrder.status === 'preparing'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed'
                  }`}
                >
                  Chế biến xong 🧑‍🍳
                </button>
                <button
                  onClick={() => onUpdateOrderStatus(activeOrder.id, 'delivering')}
                  disabled={activeOrder.status === 'delivering' || activeOrder.status === 'delivered' || activeOrder.status === 'cancelled' || activeOrder.status === 'pending'}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-bold text-center transition cursor-pointer ${
                    activeOrder.status === 'delivering'
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed'
                  }`}
                >
                  Giao cho Shipper 🏍️
                </button>
                <button
                  onClick={() => onUpdateOrderStatus(activeOrder.id, 'delivered')}
                  disabled={activeOrder.status === 'delivered' || activeOrder.status === 'cancelled'}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-bold text-center transition cursor-pointer ${
                    activeOrder.status === 'delivered'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed'
                  }`}
                >
                  Giao thành công 🏆
                </button>
                <button
                  onClick={() => onUpdateOrderStatus(activeOrder.id, 'cancelled')}
                  disabled={activeOrder.status === 'delivered' || activeOrder.status === 'cancelled'}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-bold text-center transition cursor-pointer ${
                    activeOrder.status === 'cancelled'
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed'
                  }`}
                >
                  Hủy đơn hàng ❌
                </button>
              </div>
              <p className="text-[9px] text-slate-400 text-center leading-normal">
                {activeOrder.affiliateCode ? (
                  <span>Đơn này mua qua Affiliate của <span className="text-orange-400 font-bold">{activeOrder.affiliateCode}</span>. Giao thành công sẽ tự động cộng tiền hoa hồng vào ví tiếp thị!</span>
                ) : (
                  <span>Đơn đặt trực tiếp (không thông qua liên kết Affiliate giới thiệu).</span>
                )}
              </p>
            </div>

            {/* Delivery Map Track Visualizer */}
            {activeOrder.status !== 'cancelled' && (
              <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800 text-xs">Mô phỏng bản đồ lộ trình</span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                    {activeOrder.deliveryType === 'delivery' ? 'Giao hàng tốc hành' : 'Chuẩn bị để lấy'}
                  </span>
                </div>

                {/* Track visual */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100/80 relative overflow-hidden h-24 flex items-center justify-between">
                  {/* Road line background */}
                  <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-200 rounded-full">
                    {/* Active completed route path */}
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all duration-1000 ease-out"
                      style={{ width: `${getShipperProgressPct(activeOrder.status)}%` }}
                    ></div>
                  </div>

                  {/* Left point (The Store) */}
                  <div className="flex flex-col items-center justify-center gap-1 z-10">
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center border border-orange-200">
                      ☕
                    </div>
                    <span className="text-[9px] font-bold text-slate-500">Cửa hàng</span>
                  </div>

                  {/* Motorbike icon crawling along the path */}
                  <div
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 z-20 transition-all duration-1000 ease-out flex flex-col items-center gap-1"
                    style={{ left: `calc(1.5rem + (100% - 3rem) * ${getShipperProgressPct(activeOrder.status)} / 100)` }}
                  >
                    <div className="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 border border-white">
                      {activeOrder.status === 'delivered' ? <CheckCircle size={14} /> : <Bike size={14} className="animate-bounce" />}
                    </div>
                    <span className="text-[8px] bg-slate-800 text-white px-1 py-0.5 rounded font-black whitespace-nowrap leading-none scale-90">
                      {activeOrder.status === 'pending' && 'Đang duyệt'}
                      {activeOrder.status === 'preparing' && 'Chế biến'}
                      {activeOrder.status === 'delivering' && 'Đang giao'}
                      {activeOrder.status === 'delivered' && 'Đã giao'}
                    </span>
                  </div>

                  {/* Right point (Customer Home) */}
                  <div className="flex flex-col items-center justify-center gap-1 z-10">
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center border border-slate-200">
                      🏠
                    </div>
                    <span className="text-[9px] font-bold text-slate-500">Khách hàng</span>
                  </div>
                </div>
              </div>
            )}

            {/* Stepper tracking list details */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-800 text-xs">Trạng thái vận chuyển</span>
                <div>{getStatusBadge(activeOrder.status)}</div>
              </div>

              {activeOrder.status === 'cancelled' ? (
                <div className="py-6 text-center space-y-2">
                  <XCircle size={40} className="text-red-500 mx-auto" />
                  <p className="text-xs font-bold text-slate-700">Đơn hàng đã hủy bỏ</p>
                  <p className="text-[10px] text-slate-400">Đơn hàng bị từ chối hoặc bị hủy bởi khách hàng.</p>
                </div>
              ) : (
                <div className="relative border-l-2 border-slate-100 ml-2.5 pl-4 space-y-5 text-xs py-1">
                  {activeOrder.timeline.map((step, idx) => {
                    // Check if step is completed or active
                    const isCompleted = step.completed;
                    const isActive = activeOrder.status === step.status;

                    return (
                      <div key={idx} className="relative">
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-6 top-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ring-2 transition-all ${
                            isActive
                              ? 'bg-orange-500 ring-orange-100'
                              : isCompleted
                              ? 'bg-orange-400 ring-orange-50'
                              : 'bg-slate-100 ring-slate-50'
                          }`}
                        ></div>

                        <div className="flex justify-between items-start gap-2">
                          <div className="space-y-0.5">
                            <h5 className={`font-bold text-[11px] ${isActive ? 'text-orange-600' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                              {step.title}
                            </h5>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono shrink-0">{isCompleted ? step.time : '--:--'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Recipient info */}
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-2 text-xs text-slate-600">
              <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-1.5 mb-2 text-xs">Thông tin giao nhận</h4>
              <div className="flex items-center gap-2">
                <User size={13} className="text-slate-400 shrink-0" />
                <span className="font-bold text-slate-800">{activeOrder.recipientName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-slate-400 shrink-0" />
                <span>{activeOrder.recipientPhone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{activeOrder.recipientAddress}</span>
              </div>
            </div>

            {/* Order Items Summary list */}
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-2 text-xs">
              <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-1.5 mb-2 text-xs">Sản phẩm trong đơn</h4>
              <div className="divide-y divide-slate-100">
                {activeOrder.items.map((item, index) => (
                  <div key={index} className="py-2 flex justify-between items-center gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800 truncate text-[11px]">
                        {item.product.name} <span className="text-orange-500">x{item.quantity}</span>
                      </p>
                      <p className="text-[9px] text-slate-400 truncate">
                        Size {item.size} • {item.sugar} đường • {item.ice} đá
                      </p>
                    </div>
                    <span className="font-semibold text-slate-700 shrink-0 text-xs">
                      {item.totalPrice.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span>{activeOrder.subtotal.toLocaleString('vi-VN')}đ</span>
                </div>
                {activeOrder.deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span>Phí vận chuyển</span>
                    <span>{activeOrder.deliveryFee.toLocaleString('vi-VN')}đ</span>
                  </div>
                )}
                {activeOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Giảm giá</span>
                    <span>-{activeOrder.discount.toLocaleString('vi-VN')}đ</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-slate-800 text-xs pt-1 border-t border-dashed border-slate-200">
                  <span>Tổng cộng</span>
                  <span className="text-orange-600">{(activeOrder.total).toLocaleString('vi-VN')}đ</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
