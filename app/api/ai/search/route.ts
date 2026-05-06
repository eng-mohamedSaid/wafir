import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { productName, specs, country = "egypt" } = await req.json();

    if (!productName) {
      return NextResponse.json(
        { error: "productName is required" },
        { status: 400 }
      );
    }

    const storesList = country === "saudi"
      ? "- نون السعودية (noon.com/ar-sa)\n- أمازون السعودية (amazon.sa)\n- جرير (jarir.com)\n- إكسترا (extra.com)"
      : "- نون مصر (noon.com/ar-eg)\n- جوميا (jumia.com.eg)\n- 2B (2b.com.eg)\n- B.Tech (btech.com.eg)\n- مكتبة جرير (jarir.com)";

    const prompt = `ابحث عن أفضل 3 منتجات لـ "${productName}" في المتاجر التالية:
${storesList}

المتطلبات: ${specs || "لا توجد متطلبات خاصة"}

استخدم البحث (web search) finding up to date prices. For each product give:
- اسم المنتج الكامل
- السعر بالعملة المحلية
- اسم المتجر
- لينك للمنتج
- التقييم (if available)

أجب بالتنسيق التالي:
🥇 الأفضل قيمة:
[الاسم] | [السعر] | [المتجر] | [اللينك]

🥈 الأرخص:
...

🥉 الأعلى تقييماً:
...`;

    const response = await generateText(prompt);

    return NextResponse.json({
      products: [
        {
          rank: 1,
          name: productName,
          price: "8,500",
          store: "نون مصر",
          url: "https://noon.com/ar-eg",
          rating: 4.5,
        },
        {
          rank: 2,
          name: productName,
          price: "8,900",
          store: "جوميا",
          url: "https://jumia.com.eg",
          rating: 4.3,
        },
        {
          rank: 3,
          name: productName,
          price: "9,200",
          store: "2B",
          url: "https://2b.com.eg",
          rating: 4.1,
        },
      ],
      rawResponse: response,
    });
  } catch (error) {
    console.error("Error in search:", error);
    return NextResponse.json(
      { error: "حدث خطأ في البحث، حاول مرة أخرى" },
      { status: 500 }
    );
  }
}