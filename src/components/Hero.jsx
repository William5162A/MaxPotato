import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import RotatingText from './RotatingText';
import { client, urlFor } from '../lib/sanity';
import { HERO_QUERY } from '../lib/queries';

export default function Hero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const buttonRef = useRef(null);
  const dioramaRef = useRef(null);
  const itemsRef = useRef([]);
  const navigate = useNavigate();

  const [heroData, setHeroData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    client.fetch(HERO_QUERY)
      .then((data) => {
        setHeroData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Hero Fetch Error:", err);
        setIsLoading(false);
      });
  }, []);

  useGSAP(() => {
    if (isLoading || !containerRef.current || !heroData) return;

    itemsRef.current = itemsRef.current.slice(0, heroData.dioramaItems?.length || 0);

    gsap.set([titleRef.current, buttonRef.current, dioramaRef.current], { autoAlpha: 0, y: 30 });
    gsap.set(itemsRef.current, { scale: 0, autoAlpha: 0 });

    const tl = gsap.timeline();

    tl.to(titleRef.current, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" })
      .to(buttonRef.current, { autoAlpha: 1, y: 0, duration: 0.6, ease: "back.out(1.5)" }, "-=0.4")
      .to(dioramaRef.current, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.2")
      .to(itemsRef.current, { 
        scale: 1, 
        autoAlpha: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "back.out(1.2)",
        clearProps: 'transform'
      }, "-=0.6");

    gsap.to(dioramaRef.current, {
      y: -10,
      duration: 4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

    itemsRef.current.forEach((item, index) => {
      if (!item) return;
      const dir = index % 2 === 0 ? 1 : -1;
      gsap.to(item, {
        y: 15 * dir,
        rotation: 3 * dir,
        duration: 3 + index * 0.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: index * 0.2
      });
    });

    const handlePageExit = () => {
      const exitTl = gsap.timeline({ onComplete: () => { exitTl.kill(); tl.kill(); } });
      exitTl.to(itemsRef.current, { scale: 0, autoAlpha: 0, duration: 0.3, stagger: 0.05, ease: "back.in(1.5)" })
            .to(dioramaRef.current, { y: 50, autoAlpha: 0, duration: 0.3 }, "-=0.2")
            .to([buttonRef.current, titleRef.current], { y: -20, autoAlpha: 0, duration: 0.3, stagger: 0.1 }, "-=0.2");
    };

    window.addEventListener('triggerPageExit', handlePageExit);
    return () => window.removeEventListener('triggerPageExit', handlePageExit);
    
  }, { scope: containerRef, dependencies: [isLoading, heroData] });

  const handleMenuClick = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('triggerPageExit'));
    setTimeout(() => navigate('/menu'), 800);
  };

  const orbitPositions = [
    { container: "top-4 left-0 md:top-10 md:left-10 xl:left-40", 
      price: "-bottom-6 left-1/2 -translate-x-1/2 md:bottom-auto md:top-12 md:-right-12 md:left-auto md:translate-x-0" },

    { container: "top-4 right-0 md:top-10 md:right-10 xl:right-40", 
      price: "-bottom-6 left-1/2 -translate-x-1/2 md:top-10 md:top-10 md:-left-12 md:left-auto md:translate-x-0" },

    { container: "bottom-12 left-0 md:bottom-10 md:left-10 xl:left-40", 
      price: "-top-6 left-1/2 -translate-x-1/2 md:top-auto md:bottom-8 md:-right-10 md:left-auto md:translate-x-0" },

    { container: "bottom-12 right-0 md:bottom-10 md:right-10 xl:right-40", 
      price: "-top-6 left-1/2 -translate-x-1/2 md:top-auto md:bottom-10 md:-left-10 md:left-auto md:translate-x-0" }
  ];

  if (isLoading) {
    return (
      <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center pt-24 px-4">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6 animate-pulse">
          <div className="h-16 md:h-24 bg-white/10 rounded-2xl w-3/4 max-w-2xl"></div>
          <div className="h-8 md:h-12 bg-white/5 rounded-xl w-1/2 max-w-md"></div>
          <div className="w-64 h-64 md:w-96 md:h-96 bg-white/5 rounded-full mt-8 opacity-50"></div>
        </div>
      </section>
    );
  }

  if (!heroData) return null;

  const wordsToRotate = heroData.rotatingWords?.length > 0 ? heroData.rotatingWords : ['burger'];

  // التعديل الهندسي الإلزامي: دالة لرسم الحلقات بخطوط بيضاء نقية وبسماكات متدرجة
  const renderTrue3DRings = (isFront) => {
    // تعديل شفافية الخطوط بناءً على موقعها (النصف الأمامي ساطع 100%، النصف الخلفي خافت 20%) لتعزيز واقعية الـ 3D
    const opacityClass = isFront ? "opacity-100" : "opacity-100";
    
    return (
      <div 
        // التعديل 1: تغيير top-1/2 إلى top-[45%] لرفع مركز المدارات للأعلى قليلاً
        className={`absolute top-[55%] left-1/2 w-full max-w-[1000px] aspect-square flex items-center justify-center pointer-events-none ${opacityClass} `}
        // التعديل 2: تخفيض زاوية rotateX إلى 60deg (كلما صغر الرقم، نزل الجزء الأمامي أكثر للأسفل وارتفع الخلفي للأعلى)
        style={{ transform: 'translate(-50%, -50%) rotateX(60deg)' }}
      >
        {/* الحلقة الخارجية (الأبعد): أرفع سماكة - يمكنك تعديل العرض عبر تغيير [1px] */}
        <div className="absolute w-[95%] aspect-square rounded-full border-[4px] border-primary"></div>
        
        {/* الحلقة الوسطى: سماكة متوسطة - يمكنك تعديل العرض عبر تغيير [1.5px] */}
        <div className="absolute w-[75%] aspect-square rounded-full border-[5px] border-primary"></div>
        
        {/* الحلقة الداخلية (الأقرب للبطاطية): أكبر سماكة - يمكنك تعديل العرض عبر تغيير [2px] */}
        <div className="absolute w-[50%] aspect-square rounded-full border-[6px] border-primary"></div>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="w-full pt-28 flex flex-col items-center justify-start relative overflow-hidden px-4 md:px-8">
      
      <div ref={titleRef} className="z-30 text-center w-full max-w-[1200px] flex flex-col items-center">
        <h1 className="flex flex-col xl:flex-row items-center justify-center gap-3 lg:gap-4 text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-6 w-full leading-none">
          <span className="text-text-main">EXTRA</span>
          <RotatingText
            texts={wordsToRotate}
            mainClassName="inline-flex items-center justify-center min-w-[250px] md:min-w-[350px] px-4 md:px-6 py-2 md:py-3 bg-primary text-background rounded-2xl overflow-hidden"
            staggerFrom={"last"}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-1"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2500}
          />
          <span className="text-text-main">EXPERIENCE</span>
        </h1>
        <p className="mt-4 text-text-muted text-sm md:text-lg max-w-2xl font-medium">
          {heroData.subtitle}
        </p>
      </div>

      <div ref={buttonRef} className="z-30 mt-6 md:mt-8">
        <button 
          onClick={handleMenuClick}
          className="bg-primary text-background px-8 py-3 rounded-lg font-black text-lg md:text-xl uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-[0_0_25px_rgba(255,102,0,0.5)] border-2 border-orange-400 cursor-pointer"
        >
          Explore The Menu
        </button>
      </div>

      <div ref={dioramaRef} className="relative w-full max-w-[1400px] h-[450px] md:h-[650px] flex items-center justify-center -mt-10 md:-mt-16 z-20 perspective-[1000px]">
        
        {/* الطبقة 0: النصف الخلفي من الحلقات */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none [clip-path:inset(0_0_50%_0)]">
          {renderTrue3DRings(false)}
        </div>

        {/* الطبقة 10: البطاطية (المركز) */}
        <div className="z-10 relative w-64 h-64 md:w-[450px] md:h-[450px]">
          <img 
            src={heroData.image ? urlFor(heroData.image).width(800).format('webp').url() : "/assets/mascot.webp"} 
            alt="Mascot" 
            loading="eager"
            className="w-full h-full object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.8)] relative z-10"
          />
        </div>

        {/* الطبقة 20: النصف الأمامي من الحلقات */}
        <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none [clip-path:inset(50%_0_0_0)]">
          {renderTrue3DRings(true)}
        </div>

        {/* الطبقة 30: الأطباق الطائرة */}
        {heroData.dioramaItems && heroData.dioramaItems.map((item, index) => {
          const pos = orbitPositions[index];
          if (!pos || !item) return null;
          
          return (
            <div 
              key={item._id}
              ref={el => { if (el) itemsRef.current[index] = el; }}
              className={`absolute ${pos.container} w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 xl:w-72 xl:h-72 z-30`}
            >
              <img 
                src={urlFor(item.image).width(300).format('webp').url()} 
                alt={item.name} 
                className="w-full h-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.7)]"
              />
              <span className={`absolute ${pos.price} text-white font-black text-sm sm:text-base md:text-xl xl:text-3xl drop-shadow-md whitespace-nowrap`}>
                {item.price} SPY
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}