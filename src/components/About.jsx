import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// التعديل الهندسي الإلزامي: تسجيل الإضافة
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  // فصل المراجع لضمان تحريك كل عنصر باستقلالية تامة
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // 1. تحريك قسم النص (ينزلق من اليمين لليسار)
    gsap.fromTo(textRef.current, 
      { autoAlpha: 0, x: 50 },
      {
        autoAlpha: 1, 
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%", // يبدأ عندما يلامس أعلى القسم 75% من الشاشة
          toggleActions: "play reverse play reverse",
        }
      }
    );

    // 2. تحريك قسم الصورة (تنبثق بنعومة مع تكبير خفيف)
    gsap.fromTo(imageRef.current,
      { autoAlpha: 0, scale: 0.8 },
      {
        autoAlpha: 1, 
        scale: 1,
        duration: 1,
        ease: "back.out(1.2)", // تأثير ارتداد خفيف
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        }
      }
    );
  }, { scope: containerRef });

  return (
    // التعديل الهندسي: إزالة كلاس invisible من الحاوية الأم
    <section ref={containerRef} className="about-section w-full max-w-[1200px] py-16 md:py-24 px-4 md:px-8 z-10 mx-auto border-t border-white/5 mt-10 mb-20 relative">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        
        {/* قسم النص - ربط بالمرجع الثاني */}
        <div ref={textRef} className="w-full lg:w-1/2 text-center lg:text-right order-2 lg:order-1 opacity-0 invisible">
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

        {/* قسم الصورة - ربط بالمرجع الثالث */}
        <div ref={imageRef} className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2 opacity-0 invisible">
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
// done