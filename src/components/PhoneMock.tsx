/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, RefreshCw, Smartphone, Monitor } from 'lucide-react';

interface PhoneMockProps {
  children: React.ReactNode;
  activeAffiliate?: string | null;
  onResetApp?: () => void;
  isFullscreen: boolean;
  setIsFullscreen: (full: boolean) => void;
}

export default function PhoneMock({
  children,
  activeAffiliate,
  onResetApp,
  isFullscreen,
  setIsFullscreen,
}: PhoneMockProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const strHours = hours < 10 ? '0' + hours : hours;
      const strMinutes = minutes < 10 ? '0' + minutes : minutes;
      setTime(`${strHours}:${strMinutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  if (isFullscreen) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
        {/* Fullscreen header control */}
        <div className="bg-slate-900 text-white px-4 py-2 text-xs flex justify-between items-center z-50 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold tracking-wider font-mono">HỆ SINH THÁI VPBANK NEO x BE APP (FULLSCREEN MODE)</span>
            {activeAffiliate && (
              <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-tight">
                Ref Code Active: {activeAffiliate}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {onResetApp && (
              <button
                onClick={onResetApp}
                className="flex items-center gap-1.5 hover:bg-slate-800 text-slate-300 px-2.5 py-1 rounded transition"
                title="Khởi động lại mô phỏng"
              >
                <RefreshCw size={13} />
                <span>Khởi tạo lại dữ liệu</span>
              </button>
            )}
            <button
              onClick={() => setIsFullscreen(false)}
              className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white px-3 py-1 rounded font-medium transition cursor-pointer"
            >
              <Smartphone size={13} />
              <span>Giao diện Webview điện thoại</span>
            </button>
          </div>
        </div>
        <div className="flex-1 flex flex-col min-h-0 bg-slate-100">
          <div className="max-w-md w-full mx-auto bg-white flex-1 flex flex-col shadow-2xl relative overflow-hidden min-h-0 border-x border-slate-200">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-slate-100 to-amber-100 flex flex-col justify-center items-center py-6 px-4 font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Banner Control Panel */}
      <div className="max-w-5xl w-full mb-4 flex flex-col sm:flex-row justify-between items-center bg-white/80 backdrop-blur border border-slate-200/60 p-4 rounded-2xl shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-md shadow-emerald-600/20">
            <Smartphone size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">Mô Phỏng Hệ Sinh Thái VPBank & Be</h1>
            <p className="text-xs text-slate-500">
              Trải nghiệm luồng Mua Sắm Hoàn Tiền từ app VPBank Neo kết nối Webview Be App (Đặt xe, Giao hàng, Đặt thức ăn).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-stretch sm:self-auto justify-end">
          {onResetApp && (
            <button
              onClick={onResetApp}
              className="flex items-center justify-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-600 px-3.5 py-2 rounded-xl text-sm font-medium transition cursor-pointer"
            >
              <RefreshCw size={14} />
              <span>Reset dữ liệu</span>
            </button>
          )}
          <button
            onClick={() => setIsFullscreen(true)}
            className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer shadow-md shadow-slate-900/10"
          >
            <Monitor size={14} />
            <span>Chế độ toàn màn hình</span>
          </button>
        </div>
      </div>

      {/* Main realistic phone layout */}
      <div className="relative w-[390px] h-[820px] bg-slate-950 rounded-[55px] p-3.5 shadow-[0_25px_60px_-15px_rgba(120,53,4,0.18)] border-4 border-slate-900 outline outline-offset-1 outline-1 outline-slate-800 flex flex-col transition-all duration-300 hover:shadow-[0_30px_70px_-10px_rgba(120,53,4,0.25)]">
        {/* Dynamic Notch / Island */}
        <div className="absolute top-5 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-center pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 mr-14"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
        </div>

        {/* Screen Status Bar */}
        <div className="w-full h-8 bg-white flex justify-between items-center px-6 text-slate-900 text-xs font-semibold select-none rounded-t-[40px] z-40 shrink-0">
          <span className="font-sans font-medium">{time || '12:00'}</span>
          <div className="flex items-center gap-1.5">
            <Signal size={13} className="text-slate-900" />
            <span className="text-[10px] font-sans font-bold">5G</span>
            <Wifi size={13} className="text-slate-900" />
            <Battery size={15} className="text-slate-900" />
          </div>
        </div>

        {/* The screen container */}
        <div className="w-full flex-1 bg-slate-50 overflow-hidden rounded-b-[40px] relative flex flex-col min-h-0">
          {children}
        </div>

        {/* iPhone home indicator */}
        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-50 pointer-events-none"></div>
      </div>

      {/* Help Instructions Footer */}
      <p className="mt-4 text-xs text-slate-400 text-center max-w-sm">
        Ứng dụng được thiết kế tối ưu trên điện thoại. Dùng chuột cuộn và tương tác giống như vuốt chạm trên màn hình cảm ứng.
      </p>
    </div>
  );
}
