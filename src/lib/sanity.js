import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const client = createClient({
  projectId: 'ogx9260v',
  dataset: 'production',
  useCdn: true, 
  apiVersion: '2024-04-16',
});

const builder = createImageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}

// ==========================================
// هندسة تجاوز الحجب (Smart Proxy Interceptor)
// ==========================================

// 1. الاحتفاظ بنسخة من الدالة الأصلية
const originalFetch = client.fetch.bind(client);

// 2. اختطاف وتعديل الدالة
client.fetch = async (query, params) => {
  // import.meta.env.PROD تكون true فقط في النسخة المرفوعة على الإنترنت (Production)
  if (import.meta.env.PROD) {
    try {
      // توجيه الطلب إلى ملف PHP الموجود على استضافتك
      const proxyUrl = `/proxy.php?query=${encodeURIComponent(query)}`;
      const response = await fetch(proxyUrl);
      
      if (!response.ok) {
        throw new Error(`Proxy Request Failed: ${response.status}`);
      }
      
      const data = await response.json();
      return data.result; // سيرفر Sanity يعيد البيانات دائماً داخل مصفوفة اسمها result
    } catch (error) {
      console.error("Proxy Fetch Error:", error);
      throw error;
    }
  }
  
  // في بيئة التطوير المحلية (Localhost)، استخدم الاتصال المباشر لتوفير الوقت
  return originalFetch(query, params);
};

// done