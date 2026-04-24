import { useState, useMemo, useLayoutEffect, useRef, useEffect } from 'react';
import { client } from '../lib/sanity';
import { CATEGORIES_QUERY } from '../lib/queries';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { types } from '../data/appData'; 
import { useCartStore } from '../store/cartStore'; 
import FoodCard from '../components/FoodCard';
import DealOfTheDay from '../components/DealOfTheDay'; 
import Footer from '../components/Footer';
import CardSkeleton from '../components/CardSkeleton';

const MENU_QUERY = `*[_type == "menuItem"]{
  _id,
  name,
  description,
  price,
  image,
  "category": category->id,
  "categoryLabel": category->title
}`;

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  const [items, setItems] = useState([]);
  const [dynamicCategories, setDynamicCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const menuRef = useRef(null);
  const sidebarRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null); // Ref جديد للتحكم بشبكة البطاقات

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    Promise.all([
      client.fetch(MENU_QUERY),
      client.fetch(CATEGORIES_QUERY)
    ])
      .then(([itemsData, categoriesData]) => {
        setItems(itemsData);
        setDynamicCategories([{ id: 'all', label: 'الكل' }, ...categoriesData]);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Data Fetch Error:", err);
        setIsLoading(false);
      });
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleCategoryToggle = (catId) => {
    if (catId === 'الكل' || catId === 'all') {
      setSelectedCategories([]);
      return;
    }
    setSelectedCategories(prev => 
      prev.includes(catId) ? prev.filter(id => id !== catId) : [...prev, catId]
    );
  };

  const handleTypeToggle = (typeId) => {
    if (typeId === 'الكل' || typeId === 'all') {
      setSelectedTypes([]);
      return;
    }
    setSelectedTypes(prev => 
      prev.includes(typeId) ? prev.filter(id => id !== typeId) : [...prev, typeId]
    );
  };

  const filteredItems = useMemo(() => {
    const currentDate = new Date(); 

    return items.filter((item) => {
      if (item.validUntil) {
        const expirationDate = new Date(item.validUntil);
        if (currentDate > expirationDate) {
          return false;
        }
      }

      const matchesSearch = (item?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             item?.description?.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const itemCatId = typeof item.category === 'object' ? item.category?.id : item.category;
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(itemCatId);
      
      const itemTypeId = typeof item.type === 'object' ? item.type?.id : item.type;
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(itemTypeId);

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [items, searchQuery, selectedCategories, selectedTypes]);

  useGSAP(() => {
    if (isLoading || !menuRef.current) return; 
    
    // 1. أنيميشن الدخول (Entry Animation)
    const tl = gsap.timeline();
    gsap.set(menuRef.current, { visibility: 'visible' });
    gsap.set([headerRef.current, sidebarRef.current, gridRef.current], { autoAlpha: 0, y: 20 });
    
    tl.to(sidebarRef.current, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" })
      .to(headerRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
      .to(gridRef.current, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.3");

    // 2. أنيميشن الخروج (Exit Animation)
    const handlePageExit = () => {
      const exitTl = gsap.timeline();
      exitTl.to([gridRef.current, headerRef.current, sidebarRef.current], { 
        autoAlpha: 0, 
        y: -20, 
        duration: 0.4, 
        stagger: 0.1, 
        ease: "power2.in" 
      });
    };

    window.addEventListener('triggerPageExit', handlePageExit);
    return () => {
      window.removeEventListener('triggerPageExit', handlePageExit);
    };

  }, { scope: menuRef, dependencies: [isLoading] }); 

  // الإبقاء على Skeleton Grid كحالة تحميل للحفاظ على البنية ومنع الـ CLS
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background w-full overflow-hidden flex flex-col pt-32 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 w-full">
          <aside className="w-full lg:w-1/4 space-y-8">
            <div className="h-12 bg-white/5 rounded-2xl animate-pulse"></div>
            <div className="h-40 bg-white/5 rounded-2xl animate-pulse"></div>
          </aside>
  
          <main className="w-full lg:w-3/4">
            <div className="h-12 bg-white/5 rounded-xl w-1/3 mb-8 animate-pulse"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[...Array(6)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="invisible min-h-screen bg-background w-full overflow-hidden flex flex-col">
      <div className="grow pt-32 pb-24 px-4 md:px-8 w-full">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          <aside ref={sidebarRef} className="w-full lg:w-1/4 flex flex-col gap-8 sticky top-32 h-fit">
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-text-main w-full"
              />
            </div>

            <div>
              <h3 className="text-lg font-black text-text-main uppercase tracking-widest mb-4">Categories</h3>
              <div className="flex flex-col gap-2">
                {dynamicCategories?.map((cat) => {
                  const id = cat.id || cat;
                  const label = cat.label || cat;
                  const isAll = id === 'الكل' || id === 'all';
                  const isChecked = isAll ? selectedCategories.length === 0 : selectedCategories.includes(id);

                  return (
                    <label key={id} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center w-5 h-5 rounded border border-white/20 group-hover:border-primary transition-colors">
                        <input 
                          type="checkbox" 
                          checked={isChecked}
                          onChange={() => handleCategoryToggle(id)}
                          className="peer sr-only"
                        />
                        <div className="absolute inset-0 bg-primary scale-0 peer-checked:scale-100 transition-transform rounded-[3px]"></div>
                        <svg className="w-3 h-3 text-background relative z-10 opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 14 14" fill="none">
                          <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className={`text-sm font-bold transition-colors ${isChecked ? 'text-primary' : 'text-text-muted group-hover:text-text-main'}`}>
                        {label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black text-text-main uppercase tracking-widest mb-4">Dietary Types</h3>
              <div className="flex flex-wrap gap-2">
                {types?.map((t) => {
                  const id = t.id || t;
                  const label = t.label || t;
                  const isAll = id === 'الكل' || id === 'all';
                  const isActive = isAll ? selectedTypes.length === 0 : selectedTypes.includes(id);

                  return (
                    <button 
                      key={id}
                      onClick={() => handleTypeToggle(id)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                        isActive 
                          ? 'bg-primary text-background border-primary shadow-[0_0_15px_rgba(255,102,0,0.3)]' 
                          : 'bg-transparent text-text-muted border-white/10 hover:border-white/30'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <main className="w-full lg:w-3/4 flex flex-col">
            
            <DealOfTheDay />

            <div ref={headerRef} className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
              <span className="text-text-muted font-bold">Showing <span className="text-primary">{filteredItems.length}</span> items</span>
              <h1 className="text-3xl md:text-4xl font-black text-text-main uppercase tracking-tighter">Full Menu</h1>
            </div>

            <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => <FoodCard key={item._id} item={item} />)
              ) : (
                <div className="col-span-full py-20 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
                  <p className="text-text-muted font-serif">لا توجد نتائج تطابق بحثك..</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
      <div className="footer-section w-full mt-auto">
        <Footer />
      </div>
    </div>
  );
}