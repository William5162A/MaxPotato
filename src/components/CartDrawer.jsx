import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useCartStore } from '../store/cartStore';
import { urlFor } from '../lib/sanity';
import { siteConfig } from '../data/appData';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getCartTotal, clearCart } = useCartStore();
  const drawerRef = useRef(null);
  const overlayRef = useRef(null);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.3 });
      gsap.to(drawerRef.current, { x: 0, duration: 0.4, ease: "power3.out" });
      document.body.style.overflow = 'hidden'; 
    } else {
      gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.3 });
      gsap.to(drawerRef.current, { x: '100%', duration: 0.4, ease: "power3.in" });
      document.body.style.overflow = ''; 
    }
    
    // التعديل الهندسي: دالة تنظيف (Cleanup) لمنع تجميد الشاشة إذا تم تدمير المكون
    return () => {
      document.body.style.overflow = ''; 
    };
  }, { dependencies: [isOpen] });

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    let message = `* طلب جديد من الموقع ( اكتب اسمك هنا )* 🍔\n\n`;
    items.forEach(item => {
      message += `- ${item.name} (x${item.quantity}) : ${item.price * item.quantity} SPY\n`;
    });
    message += `\n*الإجمالي: ${getCartTotal()} SPY*`;

    const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, '');
// الكود الصحيح هندسياً
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;    
    window.open(whatsappUrl, '_blank');
    clearCart();
    closeCart();
  };

  const getImageUrl = (imageSource) => {
    if (!imageSource) return '/assets/logo.webp'; 
    
    if (typeof imageSource === 'string') {
      return imageSource;
    }

    if (typeof imageSource === 'object' && imageSource.asset) {
      try {
        return urlFor(imageSource).width(200).format('webp').url();
      } catch (e) {
        console.error("Image processing error:", e);
        return '/assets/logo.webp';
      }
    }

    return '/assets/logo.webp';
  };

  return (
    // التعديل الهندسي: تصحيح صياغة Tailwind z-[200] لضمان عدم التداخل مع Navbar
    <div className={`fixed inset-0 z-200 flex justify-end ${!isOpen ? 'pointer-events-none' : ''}`}>
      
      <div 
        ref={overlayRef}
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 invisible pointer-events-auto"
      ></div>

      <div 
        ref={drawerRef}
        className="relative w-full max-w-md h-full bg-background border-l border-white/10 shadow-2xl flex flex-col translate-x-full pointer-events-auto"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-2xl font-black text-text-main uppercase tracking-widest">Your Cart</h2>
          <button onClick={closeCart} className="text-text-muted hover:text-primary transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-text-muted space-y-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <p className="font-bold uppercase tracking-widest">Cart is Empty</p>
            </div>
          ) : (
            items.map(item => {
              const itemId = item._id || item.id; 
              
              return (
                <div key={itemId} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/5 relative group">
                  <button 
                    onClick={() => removeItem(itemId)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-lg"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>

                  <div className="w-20 h-20 bg-background rounded-lg flex items-center justify-center p-2">
                    <img src={getImageUrl(item.image)} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <h3 className="text-text-main font-bold uppercase text-sm">{item.name}</h3>
                    <div className="flex items-center justify-between w-full mt-2">
                      <span className="text-primary font-black">{item.price * item.quantity} SPY</span>
                      
                      <div className="flex items-center gap-3 bg-background border border-white/10 rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(itemId, -1)} className="text-text-muted hover:text-primary transition-colors cursor-pointer px-1">-</button>
                        <span className="text-text-main font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(itemId, 1)} className="text-text-muted hover:text-primary transition-colors cursor-pointer px-1">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-white/5">
            <div className="flex items-center justify-between mb-6">
              <span className="text-text-muted font-bold uppercase tracking-widest">Total</span>
              <span className="text-2xl font-black text-primary">{getCartTotal()} SPY</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-primary text-background py-4 rounded-xl font-black text-lg uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-[0_0_20px_rgba(255,102,0,0.3)] cursor-pointer"
            >
              Order via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// done