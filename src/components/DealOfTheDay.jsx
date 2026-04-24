import { useState, useEffect, useRef } from 'react';
import { client, urlFor } from '../lib/sanity';
import { DEAL_QUERY } from '../lib/queries';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function DealOfTheDay() {
  const [deal, setDeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);
  
  const containerRef = useRef(null);

  useEffect(() => {
    client.fetch(DEAL_QUERY)
      .then((data) => {
        setDeal(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Deal Fetch Error:", err);
        setIsLoading(false);
      });
  }, []);

  useGSAP(() => {
    if (isLoading || !deal || !containerRef.current) return;

    // التعديل الهندسي: إزالة clearProps لمنع التصادم مع كلاسات Tailwind
    gsap.fromTo(containerRef.current, 
      { 
        scale: 0.95,
        autoAlpha: 0 
      },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power2.out"
      }
    );

    const handleExit = () => {
      gsap.to(containerRef.current, { 
        autoAlpha: 0, 
        scale: 0.95, 
        duration: 0.4, 
        ease: "power2.in" 
      });
    };
    
    window.addEventListener('triggerPageExit', handleExit);
    return () => window.removeEventListener('triggerPageExit', handleExit);

  }, { scope: containerRef, dependencies: [isLoading, deal] }); 

  if (isLoading) {
    return (
      <div className="w-full max-w-[1400px] mx-auto mb-10 h-[280px] md:h-[320px] rounded-3xl bg-white/5 animate-pulse border border-white/10"></div>
    );
  }

  if (!deal) return null;
  
  if (deal.validUntil) {
    const expirationDate = new Date(deal.validUntil);
    const currentDate = new Date();
    if (currentDate > expirationDate) return null; 
  }

  const cartItem = {
    _id: deal._id,
    name: deal.title,
    price: deal.price,
    image: deal.image,
    quantity: 1
  };

  const handleClaimOffer = () => {
    addItem(cartItem);
    toast.success(`تمت إضافة عرض "${deal.title}" للسلة 🍟`);
  };

  return (
    // {/* التعديل الهندسي الإلزامي: إضافة opacity-0 و invisible لمنع وميض الفريم الأول (FOUC) */}
    <div ref={containerRef} className="deal-of-day-section opacity-0 invisible w-full max-w-[1400px] mx-auto mb-10 p-6 md:p-10 rounded-3xl bg-linear-to-r from-[#1a1311] to-[#261814] border border-primary/20 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative overflow-hidden group shadow-2xl">
      
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none"></div>
      
      <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 relative z-10 flex items-center justify-center">
        <img 
          src={deal.image ? urlFor(deal.image).width(400).format('webp').url() : '/assets/deal-mascot.webp'} 
          alt={deal.title} 
          className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500" 
          loading="lazy"
        />
      </div>

      <div className="grow text-center lg:text-right z-10 flex flex-col items-center lg:items-end w-full" dir="rtl">
        <span className="bg-primary text-background text-xs font-black px-3 py-1 rounded-full uppercase mb-4 inline-block tracking-wider">عرض لفترة محدودة</span>
        
        <h2 className="text-2xl md:text-4xl font-black text-text-main mb-3 leading-tight">{deal.title}</h2>
        
        {deal.description && (
          <p className="text-sm md:text-base text-text-muted font-serif mb-6 max-w-2xl leading-relaxed">
            {deal.description}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto">
          <div className="flex items-end gap-3 flex-row-reverse">
            <span className="text-4xl md:text-5xl font-black text-primary">{deal.price} <span className="text-xl">SPY</span></span>
            {deal.oldPrice && (
              <span className="text-text-muted line-through text-lg font-bold mb-1 opacity-60">{deal.oldPrice} SPY</span>
            )}
          </div>
          
          <button 
            onClick={handleClaimOffer} 
            className="bg-primary text-background px-8 py-4 rounded-xl font-black text-sm md:text-base uppercase tracking-widest hover:bg-orange-500 transition-all shadow-[0_0_20px_rgba(255,102,0,0.4)] hover:shadow-[0_0_30px_rgba(255,102,0,0.6)] cursor-pointer hover:-translate-y-1 relative z-20"
          >
            Claim Offer Now
          </button>
        </div>
      </div>
    </div>
  );
}