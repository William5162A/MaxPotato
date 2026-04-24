// بيانات تصنيفات المنيو (تُستخدم في أزرار الفلترة)
export const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'shawarma', label: 'شاورما' },
  { id: 'western', label: 'غربي' }, 
  { id: 'burger', label: 'برغر' },
  { id: 'potato', label: 'بطاطا' }
];

// بيانات التصنيفات الفرعية (لأزرار التبديل: ساندويش / وجبات)
export const types = [
  { id: 'all', label: 'الكل' },
  { id: 'sandwich', label: 'ساندويش' },
  { id: 'meal', label: 'وجبات' }
];

// معلومات المطعم العامة (للفوتر، التقييم، والسلة)
export const siteConfig = {
  restaurantName: 'MaxPotato',
  whatsappNumber: '+963937136019', 
  whatsappMessageBase: 'مرحباً ماكس بوتاتو، أود طلب:',
  location: 'حمص، سوريا'
};