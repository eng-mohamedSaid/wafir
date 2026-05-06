export interface Store {
  name: string;
  url: string;
  category: string;
}

export const stores = {
  egypt: [
    { name: "نون مصر", url: "noon.com/ar-eg", category: "multi" },
    { name: "جوميا", url: "jumia.com.eg", category: "multi" },
    { name: "كارفور مصر", url: "carrefouregypt.com", category: "multi" },
    { name: "2B", url: "2b.com.eg", category: "electronics" },
    { name: "B.Tech", url: "btech.com.eg", category: "electronics" },
    { name: "مكتبة جرير", url: "jarir.com", category: "books" },
    { name: "راية", url: "rayashop.com", category: "electronics" },
    { name: "هايبر وان", url: "hyperonegypt.com", category: "multi" },
    { name: "أوليمبيك", url: "olympic-eg.com", category: "home" },
  ] as Store[],
  saudi: [
    { name: "نون السعودية", url: "noon.com/ar-sa", category: "multi" },
    { name: "أمازون السعودية", url: "amazon.sa", category: "multi" },
    { name: "جرير", url: "jarir.com", category: "books" },
    { name: "عبدالله العثيم", url: "othaimmarkets.com", category: "multi" },
    { name: "إكسترا", url: "extra.com", category: "electronics" },
    { name: "ماكس إلكترونيكس", url: "maxelectronics.com", category: "electronics" },
    { name: "سيارة", url: "siyara.com", category: "auto" },
    { name: "ساكو", url: "saco.com.sa", category: "tools" },
    { name: "ايكيا", url: "ikea.com/sa", category: "furniture" },
    { name: "الصيف", url: "alsaif.com.sa", category: "home" },
  ] as Store[],
  international: [
    { name: "أمازون", url: "amazon.com", category: "multi" },
    { name: "علي إكسبريس", url: "aliexpress.com", category: "multi" },
    { name: "علي بابا", url: "alibaba.com", category: "wholesale" },
    { name: "eBay", url: "ebay.com", category: "multi" },
    { name: "Noon UAE", url: "noon.com/ar-ae", category: "multi" },
  ] as Store[],
  coupons: [
    { name: "يلا كوبون", url: "yallacoupon.com", category: "coupons" },
  ] as Store[],
};

export type Country = "egypt" | "saudi" | "international";

export function getStoresForCountry(country: Country): Store[] {
  switch (country) {
    case "egypt":
      return stores.egypt;
    case "saudi":
      return stores.saudi;
    case "international":
      return stores.international;
  }
}

export function formatStoresList(country: Country = "egypt"): string {
  const storeList = getStoresForCountry(country);
  return storeList.map((s) => `- ${s.name} (${s.url}) - ${s.category}`).join("\n");
}