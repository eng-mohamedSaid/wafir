"use client";

import { motion } from "framer-motion";

interface HeroProps {
  onSubmit: (product: string) => void;
  isLoading: boolean;
}

export default function Hero({ onSubmit, isLoading }: HeroProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const product = formData.get("product")?.toString().trim();
    if (product) {
      onSubmit(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-12 text-center"
    >
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#1A7A4A] mb-4">
          وفّر مالك
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          أداة ذكاء اصطناعي محادثاتي على اتخاذ قرار شراء ذكي — من التحقق من الحاجة الفعلية للمنتج، إلى إيجاد أفضل سعر مع كوبونات الخصم
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-sm font-medium text-gray-500 mb-4">من هم المستخدمون؟</h2>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="px-4 py-2 bg-[#E8F5EE] text-[#1A7A4A] rounded-full text-sm">
              🛒 المتسوق الذكي
            </span>
            <span className="px-4 py-2 bg-[#FFF8E6] text-[#F0A500] rounded-full text-sm">
              📊 المخطط المالي
            </span>
            <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm">
              🏪 المتسوق الميداني
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-3 max-w-lg mx-auto">
          <input
            name="product"
            type="text"
            placeholder="اكتب اسم المنتج اللي تفكر تشتريه..."
            className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-full text-lg focus:outline-none focus:border-[#1A7A4A] transition-colors"
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-4 bg-[#1A7A4A] text-white rounded-full font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#156B3F] transition-colors"
          >
            {isLoading ? "جاري..." : "ابدأ التدبير ✨"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}