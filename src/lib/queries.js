// src/lib/queries.js

export const MENU_QUERY = `*[_type == "menuItem"]{
  _id,
  name,
  description,
  price,
  image,
  validUntil, 
  "category": category->id,
  "categoryLabel": category->title,
  type // التعديل الإلزامي: جلب نوع الوجبة لكي يعمل الفلتر في صفحة المنيو
}`;

export const DEAL_QUERY = `*[_type == "deal" && isActive == true][0]{
  _id,
  title,
  description,
  price,
  oldPrice,
  image,
  validUntil
}`;

export const CATEGORIES_QUERY = `*[_type == "category"]{
  "id": id,
  "label": title
}`;

// التعديل الإلزامي: تحديث الاستعلام ليتطابق مع المخطط العلائقي الجديد
export const HERO_QUERY = `*[_type == "hero"][0]{
  rotatingWords,
  subtitle,
  image,
  dioramaItems[]->{
    _id,
    name,
    price,
    image
  }
}`;

// done