"use client";

import { motion } from "framer-motion";
import { Product, Coupon } from "@/lib/types";

interface SavingsSummaryProps {
  productName: string;
  products: Product[];
  coupons: Coupon[];
  onBuyNow: () => void;
  onSearchAnother: () => void;
}

export default function SavingsSummary({
  productName,
  products,
  coupons,
  onBuyNow,
  onSearchAnother,
}: SavingsSummaryProps) {
  const bestPrice = products.length > 0 ? parsePrice(products[0].price) : 0;
  const bestCoupon = coupons.length > 0 ? coupons[0].discount : 0;
  const savings = bestCoupon > 0 ? Math.round(bestPrice * (bestCoupon / 100)) : 0;
  const finalPrice = bestPrice - savings;

  function parsePrice(priceStr: string): number {
    return parseInt(priceStr.replace(/[^\d]/g, "")) || 0;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-[#1A7A4A] mb-6">🎉 أنهيت رحلة الشراء الذكي!</h2>
      
      <p className="text-gray-600 mb-4">المنتج: {productName}</p>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>⏱️ وفّرت وقت بحث</span>
          <span>~3 ساعات</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>💰 أرخص سعر</span>
          <span className="font-medium">{bestPrice} جنيه</span>
        </div>
        {savings > 0 && (
          <div className="flex justify-between text-gray-600">
            <span>🎟️ مع الكوبون {coupons[0].code}</span>
            <span className="font-medium">{finalPrice} جنيه</span>
          </div>
        )}
        {savings > 0 && (
          <div className="flex justify-between text-lg font-bold text-[#1A7A4A] pt-3 border-t">
            <span>💚 إجمالي التوفير</span>
            <span>{savings} جنيه!</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onBuyNow}
          className="w-full py-4 bg-[#1A7A4A] text-white rounded-full font-medium text-lg hover:bg-[#156B3F] transition-colors"
        >
          🛒 اشتري بأفضل سعر
        </button>
        <button
          onClick={onSearchAnother}
          className="w-full py-4 border-2 border-gray-200 rounded-full font-medium text-gray-600 hover:border-[#1A7A4A] hover:text-[#1A7A4A] transition-colors"
        >
          🔄 ابحث عن منتج تاني
        </button>
      </div>
    </motion.div>
  );
}