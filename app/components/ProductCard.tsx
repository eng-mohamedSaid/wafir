"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const rankClasses: Record<number, string> = {
    1: "rank-1",
    2: "rank-2",
    3: "rank-3",
  };

  const rankLabels: Record<number, string> = {
    1: "الأفضل قيمة",
    2: "الأرخص",
    3: "الأعلى تقييماً",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="product-card"
    >
      <div className="flex items-start gap-4">
        <div className={`rank-badge ${rankClasses[product.rank]}`}>
          {product.rank === 1 ? "🥇" : product.rank === 2 ? "🥈" : "🥉"}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-900">{product.name}</h3>
            <span className="text-lg font-bold text-[#1A7A4A]">{product.price} جنيه</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <span className="px-2 py-1 bg-gray-100 rounded">{product.store}</span>
            {product.rating && (
              <span>⭐ {product.rating}</span>
            )}
          </div>
          
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-[#1A7A4A] text-white rounded-full text-sm hover:bg-[#156B3F] transition-colors"
          >
            اشتري دلوقتي →
          </a>
        </div>
      </div>
    </motion.div>
  );
}