import { useNavigate, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/appData';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  // التعديل الهندسي: دالة التوجيه الذكية للحفاظ على الأنيميشن والـ SPA
  const handleNavigation = (e, path) => {
    e.preventDefault();
    if (location.pathname === path) {
      // إذا كنا في نفس الصفحة، نقوم بالصعود للأعلى بنعومة بدلاً من إعادة التحميل
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.dispatchEvent(new CustomEvent('triggerPageExit'));
    setTimeout(() => {
      window.scrollTo(0, 0); // تصفير التمرير للصفحة الجديدة
      navigate(path);
    }, 800);
  };

  return (
    <footer className="w-full bg-background border-t border-white/10 pt-16 pb-8 px-4 md:px-8 mt-auto z-10 relative overflow-hidden">
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-primary/5 blur-[100px] -z-10 rounded-t-full"></div>

      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-12 relative z-10">
        
        <div className="w-full md:w-1/3 flex justify-center md:justify-start relative">
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 -mb-8 md:-mb-12">
                <img 
                    src="/assets/logoFooter.webp" 
                    alt="Relaxing Max Potato" 
                    className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500 cursor-pointer"
                />
            </div>
        </div>

        <div className="w-full md:w-2/3 flex flex-col sm:flex-row items-center sm:items-start justify-end gap-10 md:gap-16 lg:gap-24 text-center sm:text-left">
            
          <div className="flex flex-col items-center text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-black text-text-main uppercase tracking-widest">
              Max Potato
            </h3>
            
            <p className="text-text-muted font-serif text-sm md:text-base max-w-sm leading-relaxed" dir="rtl">
              طعم الأصالة الحمصية، يصلك ساخناً ومقرمشاً أينما كنت.
            </p>

            <div className="flex items-center justify-center gap-6 pt-2">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#25D366] transition-all duration-300 hover:scale-110 hover:-translate-y-1" aria-label="WhatsApp">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#E1306C] transition-all duration-300 hover:scale-110 hover:-translate-y-1" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#1877F2] transition-all duration-300 hover:scale-110 hover:-translate-y-1" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

            <div className="flex flex-col items-center sm:items-start space-y-3">
                <h4 className="text-text-main font-bold uppercase tracking-wider mb-2">Explore</h4>
                {/* التعديل الهندسي: استخدام أزرار مع دالة التوجيه بدلاً من الروابط القاسية */}
                <button onClick={(e) => handleNavigation(e, '/menu')} className="text-text-muted hover:text-primary transition-colors text-sm font-bold tracking-wide uppercase cursor-pointer">Menu</button>
                <button onClick={(e) => handleNavigation(e, '/')} className="text-text-muted hover:text-primary transition-colors text-sm font-bold tracking-wide uppercase cursor-pointer">Home</button>
                <button onClick={(e) => handleNavigation(e, '/feedback')} className="text-text-muted hover:text-primary transition-colors text-sm font-bold tracking-wide uppercase cursor-pointer">Feedback</button>
            </div>

            <div className="flex flex-col items-center sm:items-end space-y-4">
                <h4 className="text-text-main font-bold uppercase tracking-wider mb-2">Connect</h4>
                <div className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors cursor-pointer group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    <span className="font-sans font-bold tracking-wider text-sm">{siteConfig.whatsappNumber}</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span className="font-serif text-sm" dir="rtl">{siteConfig.location}</span>
                </div>
            </div>

        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 md:mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] sm:text-xs font-bold text-text-muted/40 tracking-widest uppercase relative z-10">
        <p>© {new Date().getFullYear()} {siteConfig.restaurantName}. All rights reserved.</p>
        <p className="mt-4 md:mt-0 hover:text-primary transition-colors cursor-pointer">Privacy Policy | Terms</p>
      </div>

    </footer>
  );
}

// done