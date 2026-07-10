/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Home, Coffee, ShoppingBag, Share2, Compass, AlertCircle, Sparkles, X, Heart, BadgeCheck, Truck, ArrowLeft } from 'lucide-react';
import { Product, CartItem, Order, AffiliateStats, OrderStatus } from './types';
import { PRODUCTS } from './data';

// Import child components
import PhoneMock from './components/PhoneMock';
import ProductModal from './components/ProductModal';
import HomeTab from './components/HomeTab';
import OrderTab from './components/OrderTab';
import CartTab from './components/CartTab';
import AffiliateTab from './components/AffiliateTab';
import OrderStatusTab from './components/OrderStatusTab';
import VPBankHome from './components/VPBankHome';
import CashbackHome from './components/CashbackHome';
import BeHomeScreen from './components/BeHomeScreen';

export default function App() {
  const [appFlow, setAppFlow] = useState<'vpbank' | 'cashback' | 'be-home' | 'be-food'>('vpbank');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Affiliate State
  const [activeAffiliate, setActiveAffiliate] = useState<string | null>(null);
  const [showAffiliateAlert, setShowAffiliateAlert] = useState<boolean>(false);
  const [affiliateStats, setAffiliateStats] = useState<AffiliateStats>({
    referralCode: 'LINHNGUYEN8',
    totalClicks: 24,
    totalOrders: 2,
    totalEarnings: 38000,
    pendingEarnings: 0,
    conversionRate: 8.3,
    clicksHistory: [],
    ordersHistory: [],
  });

  // Load initial orders to make the Status Tab feel alive right away
  useEffect(() => {
    // Generate a default mock order in history so status tab has content on startup
    const mockOrder: Order = {
      id: 'TCH-923847',
      items: [
        {
          id: 'p4-S-100%-100%-no-note',
          product: PRODUCTS[3], // Trà Đào Cam Sả
          size: 'S',
          sugar: '100%',
          ice: '100%',
          toppings: [],
          quantity: 1,
          totalPrice: 49000,
          note: 'Nhiều sả đá riêng',
        },
        {
          id: 'p9-S-100%-100%-no-note',
          product: PRODUCTS[8], // Bánh Mì Chà Bông Phô Mai
          size: 'S',
          sugar: '100%',
          ice: '100%',
          toppings: [],
          quantity: 1,
          totalPrice: 35000,
          note: '',
        }
      ],
      subtotal: 84000,
      deliveryFee: 18000,
      discount: 0,
      total: 102000,
      recipientName: 'Linh Nguyễn',
      recipientPhone: '0909123456',
      recipientAddress: '180 Trần Quang Khải, Phường Tân Định, Quận 1, TP. Hồ Chí Minh',
      deliveryType: 'delivery',
      paymentMethod: 'momo',
      status: 'preparing', // Started in preparing so users can test tracking!
      date: '12:30 ' + new Date().toLocaleDateString('vi-VN'),
      timeline: [
        { status: 'pending', time: '12:30', title: 'Đã tiếp nhận đơn hàng', description: 'Đơn hàng của bạn đã gửi đến nhà bếp', completed: true },
        { status: 'preparing', time: '12:32', title: 'Đang chế biến', description: 'Cửa hàng đang đóng gói ly sành và thức uống nóng hổi', completed: true },
        { status: 'delivering', time: '--:--', title: 'Shipper đang giao hàng', description: 'Tài xế đang vội vã đem đồ uống thơm ngon đến cho bạn', completed: false },
        { status: 'delivered', time: '--:--', title: 'Giao hàng thành công', description: 'Chúc bạn thưởng thức đồ uống ngon miệng!', completed: false },
      ]
    };
    setOrders([mockOrder]);
  }, []);

  // Parse URL search parameters on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get('ref');
    const productId = params.get('product');

    if (refCode) {
      handleSimulateReferralClick(refCode, productId || undefined);
    }
  }, []);

  // Reset application to startup defaults
  const handleResetApp = () => {
    setCart([]);
    setActiveAffiliate(null);
    setShowAffiliateAlert(false);
    setCategoryFilter('all');
    setActiveTab('home');
    setAppFlow('vpbank');
    setAffiliateStats({
      referralCode: 'LINHNGUYEN8',
      totalClicks: 24,
      totalOrders: 2,
      totalEarnings: 38000,
      pendingEarnings: 0,
      conversionRate: 8.3,
      clicksHistory: [],
      ordersHistory: [],
    });

    // Reset standard order
    const mockOrder: Order = {
      id: 'TCH-923847',
      items: [
        {
          id: 'p4-S-100%-100%-no-note',
          product: PRODUCTS[3],
          size: 'S',
          sugar: '100%',
          ice: '100%',
          toppings: [],
          quantity: 1,
          totalPrice: 49000,
          note: 'Nhiều sả đá riêng',
        },
        {
          id: 'p9-S-100%-100%-no-note',
          product: PRODUCTS[8],
          size: 'S',
          sugar: '100%',
          ice: '100%',
          toppings: [],
          quantity: 1,
          totalPrice: 35000,
          note: '',
        }
      ],
      subtotal: 84000,
      deliveryFee: 18000,
      discount: 0,
      total: 102000,
      recipientName: 'Linh Nguyễn',
      recipientPhone: '0909123456',
      recipientAddress: '180 Trần Quang Khải, Phường Tân Định, Quận 1, TP. Hồ Chí Minh',
      deliveryType: 'delivery',
      paymentMethod: 'momo',
      status: 'preparing',
      date: '12:30 ' + new Date().toLocaleDateString('vi-VN'),
      timeline: [
        { status: 'pending', time: '12:30', title: 'Đã tiếp nhận đơn hàng', description: 'Đơn hàng của bạn đã gửi đến nhà bếp', completed: true },
        { status: 'preparing', time: '12:32', title: 'Đang chế biến', description: 'Cửa hàng đang đóng gói ly sành và thức uống nóng hổi', completed: true },
        { status: 'delivering', time: '--:--', title: 'Shipper đang giao hàng', description: 'Tài xế đang vội vã đem đồ uống thơm ngon đến cho bạn', completed: false },
        { status: 'delivered', time: '--:--', title: 'Giao hàng thành công', description: 'Chúc bạn thưởng thức đồ uống ngon miệng!', completed: false },
      ]
    };
    setOrders([mockOrder]);
  };

  const handleAddToCart = (item: CartItem) => {
    // Check if identical item (same size, toppings, sugar, ice, note) exists
    const existingIndex = cart.findIndex((i) => i.id === item.id);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += item.quantity;
      updatedCart[existingIndex].totalPrice += item.totalPrice;
      setCart(updatedCart);
    } else {
      setCart([...cart, item]);
    }
  };

  const handleUpdateCartItemQty = (id: string, newQty: number) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const basePriceUnit = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity: newQty,
            totalPrice: basePriceUnit * newQty,
          };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handlePlaceOrder = (newOrder: Order) => {
    // Add to active orders
    setOrders([newOrder, ...orders]);
    
    // Clear shopping cart
    setCart([]);

    // Update Affiliate pending stat if order is placed through affiliate
    if (newOrder.affiliateCode) {
      // Calculate commission (10% of subtotal)
      const commission = Math.round(newOrder.subtotal * 0.1);
      setAffiliateStats((prev) => ({
        ...prev,
        pendingEarnings: prev.pendingEarnings + commission,
      }));
    }

    // Switch to order tracking tab
    setActiveTab('status');
  };

  // Status updates (simulating admin/shipper dashboard)
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    const timeNow = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          // Update timelines
          const updatedTimeline = order.timeline.map((step) => {
            if (step.status === newStatus) {
              return { ...step, time: timeNow, completed: true };
            }
            // For general steps before the new status, make sure they are completed
            if (newStatus === 'delivering' && step.status === 'preparing') {
              return { ...step, completed: true };
            }
            if (newStatus === 'delivered' && (step.status === 'preparing' || step.status === 'delivering')) {
              return { ...step, completed: true };
            }
            return step;
          });

          // Check if newly marked as delivered, finalize the affiliate commission
          if (newStatus === 'delivered' && order.status !== 'delivered') {
            if (order.affiliateCode) {
              const commission = Math.round(order.subtotal * 0.1);
              setAffiliateStats((prev) => ({
                ...prev,
                pendingEarnings: Math.max(0, prev.pendingEarnings - commission),
                totalEarnings: prev.totalEarnings + commission,
                totalOrders: prev.totalOrders + 1,
              }));
            }
          }

          return {
            ...order,
            status: newStatus,
            timeline: updatedTimeline,
          };
        }
        return order;
      })
    );

    // Auto-redirect to main food home tab after 4.5 seconds if order is delivered successfully
    if (newStatus === 'delivered') {
      setTimeout(() => {
        setActiveTab('home');
      }, 4500);
    }
  };

  // CTV referral code changes
  const handleUpdateReferralCode = (code: string) => {
    setAffiliateStats((prev) => ({
      ...prev,
      referralCode: code,
    }));
  };

  // Simulated link clicking
  const handleSimulateReferralClick = (code: string, productId?: string) => {
    setActiveAffiliate(code);
    setAffiliateStats((prev) => ({
      ...prev,
      totalClicks: prev.totalClicks + 1,
    }));

    if (productId) {
      const prod = PRODUCTS.find((p) => p.id === productId);
      if (prod) {
        setSelectedProduct(prod);
      }
    }

    // Navigate to order list or home
    setActiveTab('order');
    setShowAffiliateAlert(true);
  };

  const cartTotalQty = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <PhoneMock
      activeAffiliate={activeAffiliate}
      onResetApp={handleResetApp}
      isFullscreen={isFullscreen}
      setIsFullscreen={setIsFullscreen}
    >
      {appFlow === 'vpbank' && (
        <VPBankHome onSelectFeature={(feat) => { if (feat === 'cashback') setAppFlow('cashback'); }} />
      )}

      {appFlow === 'cashback' && (
        <CashbackHome 
          onBack={() => setAppFlow('vpbank')} 
          onSelectBrand={(brand) => { if (brand === 'be') setAppFlow('be-home'); }} 
        />
      )}

      {appFlow === 'be-home' && (
        <BeHomeScreen 
          onBack={() => setAppFlow('cashback')} 
          onSelectFeature={(feat) => { 
            if (feat === 'food') setAppFlow('be-food'); 
            else if (feat === 'status') { 
              setAppFlow('be-food'); 
              setActiveTab('status'); 
            } 
          }} 
        />
      )}

      {appFlow === 'be-food' && (
        <div className="flex-1 flex flex-col min-h-0 relative bg-slate-50">
          {/* Top Header Bar */}
          <div className="bg-white px-4 py-2.5 border-b border-slate-100 flex justify-between items-center shrink-0 z-40 shadow-xs">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setAppFlow('be-home')}
                className="p-1 hover:bg-slate-100 rounded-full text-slate-700 mr-0.5 transition cursor-pointer"
                title="Quay lại Be"
              >
                <ArrowLeft size={16} className="stroke-[2.5]" />
              </button>
              <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center font-black text-slate-900 text-xs shadow-md shadow-yellow-500/10">
                be
              </div>
              <div>
                <h2 className="font-extrabold text-xs text-slate-800 leading-tight">BeFood</h2>
                <p className="text-[9px] text-slate-400">Giao nhanh trong 15 phút</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {activeAffiliate ? (
                <div className="bg-amber-500/10 border border-amber-300 text-amber-700 px-2 py-0.5 rounded-lg text-[9px] font-bold flex items-center gap-1">
                  <Sparkles size={9} className="fill-amber-600 animate-pulse" />
                  <span>Ưu đãi CTV Active</span>
                </div>
              ) : (
                <div className="bg-orange-50 border border-orange-100 text-orange-600 px-2 py-0.5 rounded-lg text-[9px] font-bold">
                  K-Points +5%
                </div>
              )}
            </div>
          </div>

          {/* Referral Welcome Notification Alert */}
          {showAffiliateAlert && activeAffiliate && (
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2.5 flex justify-between items-center shrink-0 text-xs shadow-sm">
              <div className="flex items-center gap-1.5 min-w-0">
                <Sparkles size={14} className="shrink-0 text-amber-200 fill-amber-200" />
                <p className="truncate font-medium">
                  Bạn được CTV <span className="font-black">{activeAffiliate}</span> giới thiệu! Nhập mã <span className="font-black underline">CHAOCTV</span> để được giảm 10%
                </p>
              </div>
              <button
                onClick={() => setShowAffiliateAlert(false)}
                className="p-1 text-white/80 hover:text-white rounded-full transition"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {/* Tab Render Switch Engine */}
          <div className="flex-1 flex flex-col min-h-0 relative bg-slate-50">
            {activeTab === 'home' && (
              <HomeTab
                onSelectProduct={setSelectedProduct}
                onNavigateToTab={setActiveTab}
                activeAffiliate={activeAffiliate}
                onSetCategoryFilter={setCategoryFilter}
                onSetSearchQuery={setSearchQuery}
              />
            )}

            {activeTab === 'order' && (
              <OrderTab
                onSelectProduct={setSelectedProduct}
                categoryFilter={categoryFilter}
                onSetCategoryFilter={setCategoryFilter}
                searchQuery={searchQuery}
                onSetSearchQuery={setSearchQuery}
                onNavigateToTab={setActiveTab}
              />
            )}

            {activeTab === 'cart' && (
              <CartTab
                cart={cart}
                onUpdateCartItemQty={handleUpdateCartItemQty}
                onRemoveCartItem={handleRemoveCartItem}
                onPlaceOrder={handlePlaceOrder}
                activeAffiliate={activeAffiliate}
              />
            )}

            {activeTab === 'affiliate' && (
              <AffiliateTab
                stats={affiliateStats}
                onUpdateReferralCode={handleUpdateReferralCode}
                onSimulateReferralClick={handleSimulateReferralClick}
              />
            )}

            {activeTab === 'status' && (
              <OrderStatusTab
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}
          </div>

          {/* Bottom Sticky Tab Navigation Menu */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur border-t border-slate-100 flex justify-around items-center shrink-0 z-40 select-none pb-1">
            <button
              onClick={() => {
                setActiveTab('home');
                setSearchQuery('');
              }}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition cursor-pointer ${
                activeTab === 'home' ? 'text-[#e0bd00] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home size={18} className={activeTab === 'home' ? 'stroke-[2.5]' : ''} />
              <span className="text-[9px] mt-1 font-medium">Trang chủ</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('order');
                setSearchQuery('');
                setCategoryFilter('all');
              }}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition cursor-pointer ${
                activeTab === 'order' ? 'text-[#e0bd00] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Coffee size={18} className={activeTab === 'order' ? 'stroke-[2.5]' : ''} />
              <span className="text-[9px] mt-1 font-medium">Đặt món</span>
            </button>

            <button
              onClick={() => setActiveTab('cart')}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition cursor-pointer relative ${
                activeTab === 'cart' ? 'text-[#e0bd00] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <ShoppingBag size={18} className={activeTab === 'cart' ? 'stroke-[2.5]' : ''} />
              <span className="text-[9px] mt-1 font-medium">Giỏ hàng</span>
              {cartTotalQty > 0 && (
                <span className="absolute top-1 right-1.5 bg-red-500 text-white font-black text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                  {cartTotalQty}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('affiliate')}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition cursor-pointer ${
                activeTab === 'affiliate' ? 'text-[#e0bd00] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Share2 size={18} className={activeTab === 'affiliate' ? 'stroke-[2.5]' : ''} />
              <span className="text-[9px] mt-1 font-medium">Affiliate</span>
            </button>

            <button
              onClick={() => setActiveTab('status')}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition cursor-pointer relative ${
                activeTab === 'status' ? 'text-[#e0bd00] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Truck size={18} className={activeTab === 'status' ? 'stroke-[2.5]' : ''} />
              <span className="text-[9px] mt-1 font-medium">Giao hàng</span>
              {orders.some(o => o.status !== 'delivered' && o.status !== 'cancelled') && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-yellow-500 rounded-full border border-white animate-ping"></span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Product Options Modal Overlay sheet */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </PhoneMock>
  );
}
