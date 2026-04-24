import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  // استخدم القيم الحقيقية من حسابك أو من المتغيرات البيئية
  projectId: 'قيد_مشروعك_هنا', 
  dataset: 'production',
  apiVersion: '2024-03-24',
  useCdn: false, // اجعلها false لضمان جلب البيانات المحدثة فوراً
});

const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}