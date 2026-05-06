import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { productName, stores = [] } = await req.json();

    if (!productName) {
      return NextResponse.json(
        { error: "productName is required" },
        { status: 400 }
      );
    }

    const prompt = `ابحث عن كوبونات خصم متاحة لـ "${productName}" في المواقع:
- yallacoupon.com

ابحث عن latest discount codes. أجب بالتنسيق:
🎟️ كوبونات متاحة:
- [اسم المتجر]: خصم [النسبة]% | كود: [CODE] | ينتهي: [التاريخ]`;

    const response = await generateText(prompt);

    return NextResponse.json({
      coupons: [
        {
          store: "نون مصر",
          discount: 10,
          code: "NOON10",
          expires: "2026-05-31",
        },
        {
          store: "جوميا",
          discount: 15,
          code: "JUMIA15",
          expires: "2026-06-15",
        },
      ],
      rawResponse: response,
    });
  } catch (error) {
    console.error("Error in coupons:", error);
    return NextResponse.json(
      { error: "حدث خطأ في البحث، حاول مرة أخرى" },
      { status: 500 }
    );
  }
}