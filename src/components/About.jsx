import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// التعديل الهندسي الإلزامي: تسجيل الإضافة
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.fromTo(textRef.current, 
      { autoAlpha: 0, x: 50 },
      {
        autoAlpha: 1, 
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        }
      }
    );

    gsap.fromTo(imageRef.current,
      { autoAlpha: 0, scale: 0.8 },
      {
        autoAlpha: 1, 
        scale: 1,
        duration: 1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="about-section w-full max-w-[1200px] py-16 md:py-24 px-4 md:px-8 z-10 mx-auto border-t border-white/5 mt-10 mb-20 relative overflow-hidden">
      
      {/* التعديل الهندسي الجذري: استخدام Grid بدلاً من Flex لضمان انقسام الشاشة بدقة 50/50 رياضياً */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
        
        {/* قسم النص: إزالة w-full و w-1/2 لأن Grid يتكفل بالحجم تلقائياً */}
        <div ref={textRef} className="text-center lg:text-right order-2 lg:order-1 opacity-0 invisible flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-black text-primary uppercase tracking-tighter mb-6 font-sans">
            The Homsi Legacy
          </h2>
          <div className="font-serif text-lg md:text-xl leading-relaxed text-text-muted space-y-6" dir="rtl">
            <p>
              في قلب مدينة حمص، حيث تلتقي الأصالة بالشغف، وُلدت فكرة <span className="text-text-main font-bold font-sans"> MaxPotato</span> . نحن لا نقدم مجرد وجبات سريعة؛ بل نصنع تجربة تذوق تعكس الكرم الحمصي والجودة التي لا نساوم عليها.
            </p>
            <p>
              حبات البطاطا الذهبية لدينا تُنتقى بعناية فائقة، وتُحضر يومياً لتضمن لك القرمشة المثالية في كل قضمة. مع مزيجنا السري من البهارات والصلصات المبتكرة، نُحول الوجبة البسيطة إلى <span className="text-text-main font-bold font-sans"> تجربة لا تُنسى.</span> 
            </p>
          </div>
        </div>

        {/* قسم الصورة: إزالة w-full و w-1/2 */}
        <div ref={imageRef} className="flex lg:justify-start justify-center order-1 lg:order-2 opacity-0 invisible">
          <div className="relative w-64 h-64 md:w-[400px] md:h-[400px]">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[60px] md:blur-[100px] -z-10"></div>
            <img 
              src="/assets/mascotS.webp" 
              alt="Golden Homsi Potato" 
              className="w-full h-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.9)]"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

