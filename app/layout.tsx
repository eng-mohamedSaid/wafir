import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "وفّر مالك - أداة الذكاء الاصطناعي للتدبير المالي الذكي",
  description: "أداة ذكاء اصطناعي على اتخاذ قرار شراء ذكي — من التحقق من الحاجة الفعلية للمنتج، إلى إيجاد أفضل سعر مع كوبونات الخصم، كل ذلك في صفحة واحدة بخطوات واضحة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col bg-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}