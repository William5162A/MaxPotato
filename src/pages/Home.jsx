import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// استيراد المكونات
import Hero from '../components/Hero';
import FeaturedItems from '../components/FeaturedItems';
import About from '../components/About';
import Footer from '../components/Footer';
import DealOfTheDay from '../components/DealOfTheDay';

export default function Home() {
  const homeRef = useRef(null);

  useGSAP(() => {
    // الوظيفة الوحيدة للـ GSAP هنا هي معالجة خروج الصفحة (Unmount Transition)
    const handleExit = () => {
      gsap.to(homeRef.current, { 
        autoAlpha: 0, 
        y: -20, 
        duration: 0.4, 
        ease: "power2.in" 
      });
    };
    
    window.addEventListener('triggerPageExit', handleExit);
    
    return () => {
      window.removeEventListener('triggerPageExit', handleExit);
    };
  }, { scope: homeRef });

  return (
    <div ref={homeRef} className="relative w-full min-h-screen flex flex-col items-center bg-background">
      
      <Hero />

      <div className="w-full">
        <DealOfTheDay />
      </div>

      <div className="w-full">
        <FeaturedItems />
      </div>

      <div className="w-full">
        <About />
      </div>

      <Footer />
      
    </div>
  );
}

// done