/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Share2, DollarSign, Eye, ShoppingCart, Percent, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data';
import { AffiliateStats } from '../types';

interface AffiliateTabProps {
  stats: AffiliateStats;
  onUpdateReferralCode: (code: string) => void;
  onSimulateReferralClick: (code: string, productId?: string) => void;
}

export default function AffiliateTab({
  stats,
  onUpdateReferralCode,
  onSimulateReferralClick,
}: AffiliateTabProps) {
  const [refCodeInput, setRefCodeInput] = useState(stats.referralCode);
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveCode = () => {
    const formatted = refCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!formatted) return;
    onUpdateReferralCode(formatted);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleGenerateLink = () => {
    const appUrl = window.location.origin;
    const link = `${appUrl}?ref=${stats.referralCode}&product=${selectedProductId}`;
    setGeneratedLink(link);
    setCopied(false);
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateClick = () => {
    onSimulateReferralClick(stats.referralCode, selectedProductId);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-3.5 pt-3 space-y-4 bg-slate-50">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 rounded-2xl p-4 text-white shadow-sm space-y-2 relative overflow-hidden">
        <div className="absolute right-2 top-2 bg-white/20 p-1.5 rounded-full">
          <Sparkles size={16} className="text-amber-200 fill-amber-200" />
        </div>
        <h3 className="font-black text-sm tracking-tight flex items-center gap-1.5">
          <span>Hệ Thống Affiliate / CTV</span>
        </h3>
        <p className="text-[11px] text-orange-50/90 leading-relaxed font-light">
          Chương trình tiếp thị liên kết chính thức từ đối tác BeFood. Hãy chia sẻ món ăn, thức uống hấp dẫn từ các quán ngon của BeFood để nhận hoa hồng 10% cho mỗi đơn hàng thành công!
        </p>
      </div>

      {/* Referral Code Configuration */}
      <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-2.5">
        <span className="font-bold text-slate-800 text-xs">Mã giới thiệu của bạn</span>
        <div className="flex gap-2">
          <input
            type="text"
            value={refCodeInput}
            onChange={(e) => setRefCodeInput(e.target.value)}
            placeholder="NICKNAME123"
            className="flex-1 px-3 py-1.5 border border-slate-200 rounded-xl text-xs uppercase focus:outline-none focus:border-orange-500 bg-slate-50 focus:bg-white transition"
          />
          <button
            onClick={handleSaveCode}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition cursor-pointer"
          >
            Lưu mã
          </button>
        </div>
        {saveSuccess && (
          <p className="text-emerald-600 text-[10px] font-semibold flex items-center gap-0.5">
            <Check size={11} /> Cập nhật mã CTV thành công!
          </p>
        )}
      </div>

      {/* Dashboard Statistics */}
      <div className="space-y-2">
        <span className="font-bold text-slate-800 text-xs px-1">Kết quả tiếp thị (Realtime)</span>
        <div className="grid grid-cols-2 gap-2.5">
          {/* Total Earnings */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-medium">Hoa hồng nhận</span>
              <DollarSign size={13} className="text-emerald-500" />
            </div>
            <p className="text-base font-black text-emerald-600 font-mono">
              {stats.totalEarnings.toLocaleString('vi-VN')}đ
            </p>
            <p className="text-[9px] text-slate-400">Tích lũy khả dụng</p>
          </div>

          {/* Pending Commission */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-medium">Chờ đối soát</span>
              <DollarSign size={13} className="text-amber-500" />
            </div>
            <p className="text-base font-black text-amber-500 font-mono">
              {stats.pendingEarnings.toLocaleString('vi-VN')}đ
            </p>
            <p className="text-[9px] text-slate-400">Đơn hàng đang giao</p>
          </div>

          {/* Click Visitors */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-medium">Số lượt clicks</span>
              <Eye size={13} className="text-sky-500" />
            </div>
            <p className="text-base font-black text-slate-800 font-mono">
              {stats.totalClicks}
            </p>
            <p className="text-[9px] text-slate-400">Khách truy cập link</p>
          </div>

          {/* Placed Orders */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-medium">Đơn thành công</span>
              <ShoppingCart size={13} className="text-orange-500" />
            </div>
            <p className="text-base font-black text-slate-800 font-mono">
              {stats.totalOrders}
            </p>
            <p className="text-[9px] text-slate-400">Tỉ lệ mua: {stats.conversionRate}%</p>
          </div>
        </div>
      </div>

      {/* Link Generator Builder */}
      <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
        <span className="font-bold text-slate-800 text-xs flex items-center gap-1">
          <Share2 size={13} className="text-orange-500" />
          Tạo link Affiliate cho từng đồ uống
        </span>

        <div className="space-y-2 text-xs">
          {/* Product selection */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Chọn thức uống quảng bá:</label>
            <select
              value={selectedProductId}
              onChange={(e) => {
                setSelectedProductId(e.target.value);
                setGeneratedLink('');
              }}
              className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-xs bg-slate-50 cursor-pointer"
            >
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.price.toLocaleString('vi-VN')}đ)
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerateLink}
            className="w-full bg-slate-850 hover:bg-slate-750 text-white font-bold py-2 px-3 rounded-xl transition cursor-pointer"
          >
            Tạo link Affiliate
          </button>
        </div>

        {/* Display generated link */}
        {generatedLink && (
          <div className="mt-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500">Link CTV dành riêng cho bạn:</span>
              <button
                onClick={handleCopyLink}
                className="text-orange-600 hover:text-orange-700 flex items-center gap-0.5 font-bold cursor-pointer transition"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-emerald-600" />
                    <span className="text-emerald-600 text-[10px]">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span className="text-[10px]">Copy link</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-[10px] text-slate-600 break-all select-all bg-white p-2 rounded-lg border border-slate-200/50">
              {generatedLink}
            </p>

            {/* Simulated Live Testing Console */}
            <div className="pt-2 border-t border-slate-200/60 mt-1">
              <button
                onClick={handleSimulateClick}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-1.5 px-3 rounded-lg text-[10px] hover:shadow-xs transition cursor-pointer flex justify-center items-center gap-1"
              >
                <span>Mô phỏng truy cập từ link này (MUA HÀNG THỬ)</span>
                <ArrowRight size={10} />
              </button>
              <p className="text-[9px] text-slate-400 mt-1 text-center font-light leading-relaxed">
                Click nút trên để giả lập khách hàng bấm vào link tiếp thị này của bạn. Ứng dụng sẽ tự áp dụng mã giảm giá và tính hoa hồng về tài khoản của bạn khi đơn thanh toán!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* How it works instruction timeline */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
        <h4 className="font-bold text-slate-800 text-xs">Cơ chế hoa hồng hoạt động thế nào?</h4>
        <div className="relative border-l-2 border-orange-100 ml-2.5 pl-4 space-y-4 py-1 text-xs">
          <div className="relative">
            <div className="absolute -left-6 top-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-white ring-2 ring-orange-100"></div>
            <h5 className="font-bold text-slate-800 text-[11px]">BƯỚC 1: Tạo & Chia sẻ</h5>
            <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Copy link sản phẩm có mã CTV của bạn chia sẻ cho bạn bè hoặc đăng Facebook/Zalo.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-white ring-2 ring-orange-100"></div>
            <h5 className="font-bold text-slate-800 text-[11px]">BƯỚC 2: Khách hàng mua được ưu đãi</h5>
            <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Người click link sẽ được tự động kích hoạt mã giảm giá <span className="font-bold text-orange-600">CHAOCTV</span> giảm thêm 10% tổng hóa đơn.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-white ring-2 ring-orange-100"></div>
            <h5 className="font-bold text-slate-800 text-[11px]">BƯỚC 3: Cộng tiền tức thì</h5>
            <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Khi đơn hàng thanh toán thành công, bạn nhận ngay <span className="font-bold text-emerald-600">10% giá trị sản phẩm</span> chuyển vào ví CTV.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
