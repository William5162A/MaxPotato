import { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siteConfig } from '../data/appData'; // لا تحذف هذا!
import Footer from '../components/Footer';

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');
  
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const formRef = useRef(null);

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();

    gsap.set(containerRef.current, { visibility: 'visible' });
    gsap.set([contentRef.current, formRef.current], { autoAlpha: 0, y: 30 });

    tl.to(contentRef.current, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" })
      .to(formRef.current, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");

    const handleExit = () => {
      const exitTl = gsap.timeline({ overwrite: true });
      exitTl.to([contentRef.current, formRef.current, ".footer-section"], { 
        autoAlpha: 0, 
        y: -20, 
        duration: 0.4, 
        stagger: 0.1, 
        ease: "power2.in" 
      });
    };

    window.addEventListener('triggerPageExit', handleExit);
    return () => window.removeEventListener('triggerPageExit', handleExit);
  }, { scope: containerRef });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || message.trim() === '') {
      alert("الرجاء اختيار التقييم وكتابة رسالتك أولاً.");
      return;
    }

    const stars = "⭐".repeat(rating);
    const fullMessage = `*تقييم جديد من الموقع*\n\nالتقييم: ${stars} (${rating}/5)\nالرسالة: ${message}`;
    
    // التعديل الهندسي: استخدام رقم الهاتف من appData وتنظيفه برمجياً (RegEx) ليعمل مع الرابط
    const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div ref={containerRef} className="invisible w-full min-h-screen bg-background flex flex-col overflow-hidden">
      
      <div className="grow flex items-center justify-center pt-32 pb-24 px-4 md:px-8 w-full">
        <div className="max-w-[1200px] w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div ref={contentRef} className="w-full lg:w-1/2 text-center lg:text-right">
            <h1 className="text-4xl md:text-6xl font-black text-text-main uppercase tracking-tighter mb-6">
              نحن نقدر  <span className="text-primary">رأيك </span>
            </h1>
            <div className="font-serif text-lg md:text-xl text-text-muted space-y-4 leading-relaxed" dir="rtl">
              <p>
                في <span className="text-text-main font-bold font-sans">MaxPotato</span>، نعتبر كل ملاحظة بمثابة "بهار" إضافي يساعدنا في تحسين وصفتنا الخاصة بالنجاح.
              </p>
              <p>
                سواء كان لديك ثناء أو نقد بناء، فريقنا مهتم جداً بسماع تجربتك لضمان تقديم أعلى معايير الجودة والخدمة التي تليق بك.
              </p>
              <p className="text-primary font-bold">شكراً لكونك جزءاً من رحلتنا.</p>
            </div>
          </div>

          <div ref={formRef} className="w-full lg:w-1/2 bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-[80px] rounded-full"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 flex flex-col space-y-8">
              
              <div className="flex flex-col items-center lg:items-end space-y-4">
                <label className="text-text-main font-bold uppercase tracking-widest text-sm">Rating / التقييم</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                    >
                      <svg 
                        className={`w-10 h-10 md:w-12 md:h-12 transition-colors ${
                          star <= (hover || rating) ? 'text-primary fill-primary' : 'text-white/20 fill-transparent'
                        }`}
                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <label className="text-text-main font-bold uppercase tracking-widest text-sm text-center lg:text-right">Your Message / رسالتك</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="أخبرنا برأيك بكل صراحة..."
                  className="w-full h-40 bg-background border border-white/10 rounded-2xl p-4 text-text-main focus:outline-none focus:border-primary transition-colors resize-none text-right font-serif text-lg"
                  dir="rtl"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-background py-4 rounded-xl font-black text-lg uppercase tracking-widest hover:bg-orange-500 transition-all shadow-[0_0_20px_rgba(255,102,0,0.3)] group flex items-center justify-center gap-3 cursor-pointer"
              >
                Send via WhatsApp
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </button>
            </form>
          </div>

        </div>
      </div>

      <div className="footer-section w-full mt-auto">
        <Footer />
      </div>

    </div>
  );
}