"use client";

import { motion } from "framer-motion";
import { Coupon } from "@/lib/types";

interface CouponCardProps {
  coupon: Coupon;
}

export default function CouponCard({ coupon }: CouponCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-3 bg-[#FFF8E6] rounded-lg border border-[#F0A500]/30"
    >
      <div>
        <span className="font-medium text-gray-900">{coupon.store}</span>
        <span className="mx-2 text-[#F0A500] font-bold">خصم {coupon.discount}%</span>
      </div>
      <div className="flex items-center gap-2">
        <code className="px-3 py-1 bg-white border border-dashed border-[#F0A500] rounded text-sm font-mono">
          {coupon.code}
        </code>
      </div>
    </motion.div>
  );
}