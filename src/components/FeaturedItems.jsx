import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { client, urlFor } from '../lib/sanity';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';
import CardSkeleton from './CardSkeleton';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import FoodCard from './FoodCard'; // تأكد من صحة مسار الاستيراد

// التعديل الهندسي الإلزامي: تسجيل الإضافة قبل استخدامها
gsap.registerPlugin(ScrollTrigger);

const POPULAR_QUERY = `*[_type == "menuItem" && isPopular == true][0...4]{
  _id,
  name,
  description,
  price,
  image
}`;

export default function FeaturedItems() {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  
  const [popularItems, setPopularItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const containerRef = useRef(null);

  useEffect(() => {
    client.fetch(POPULAR_QUERY)
      .then((data) => {
        setPopularItems(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Popular Error:", err);
        setIsLoading(false);
      });
  }, []);

  const handleAddToCart = (item) => {
    if(typeof addItem === 'function') {
      addItem(item);
      toast.success(`تمت إضافة ${item.name} للسلة 🍟`); 
    }
  };

  const handleMenuClick = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('triggerPageExit'));
    setTimeout(() => navigate('/menu'), 800);
  };

  const getImageUrl = (imageObj) => {
    return imageObj ? urlFor(imageObj).width(300).format('webp').url() : '/assets/logo.webp';
  };

  useGSAP(() => {
    if (isLoading || !containerRef.current) return; 

    // التعديل الهندسي: استهداف الحاوية الأب بدلاً من مكون البطاقة نفسه
const cards = gsap.utils.toArray(".gsap-card-wrapper", containerRef.current);
    
    if (cards.length === 0) return;

    // التعديل الهندسي: إزالة clearProps لضمان عمل دالة reverse دون مسح الحالة
    gsap.fromTo(cards, 
      {
        y: 50,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.2)", 
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", 
          toggleActions: "play reverse play reverse"
        }
      }
    );
  }, { scope: containerRef, dependencies: [isLoading, popularItems] });

  return (
    <section ref={containerRef} className="featured-items w-full max-w-[1200px] min-h-[calc(100vh-80px)] flex flex-col justify-center items-center px-4 md:px-8 mx-auto relative z-10 py-4">
      
      <h2 className="text-3xl md:text-4xl font-black text-text-main uppercase tracking-tighter mb-6 md:mb-10 text-center">
        🔥 Featured Items 🔥
      </h2>
      
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full">
        
        <div className="hidden lg:flex w-full lg:w-2/5 justify-center relative featured-mascot">
          <img 
            src="/assets/mascotF.webp" 
            alt="MaxPotato pointing at featured items" 
            className="w-full max-w-[320px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="w-full lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">
          {isLoading ? (
            [...Array(4)].map((_, i) => (
              <CardSkeleton key={i} />
            ))
          ) : ( 
            popularItems.map((item) => (
             
            // {/* داخل دالة العرض (Map) في قسم الأطباق المميزة */}
              
              <div key={item._id} className="gsap-card-wrapper invisible">
                <FoodCard item={item} />
              </div>
              
            ))
          )}
        </div>

      </div>

      <div className="mt-8 md:mt-12">
        <button 
          onClick={handleMenuClick}
          className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors cursor-pointer group uppercase tracking-widest font-bold text-sm"
        >
          View The Entire Menu
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
            <path d="M5 12h14"></path>
            <path d="M12 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>

    </section>
  );
}
// done