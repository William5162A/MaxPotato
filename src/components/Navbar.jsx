import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const toggleCart = useCartStore((state) => state.toggleCart);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'MENU' },
    { path: '/feedback', label: 'FEEDBACK' }
  ];

  // التعديل الهندسي: قفل التمرير عند فتح القائمة، وفكه عند الإغلاق أو تدمير المكون
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // حماية إضافية: إغلاق قائمة الموبايل تلقائياً إذا قام المستخدم بتدوير التابلت (تجاوز 1023px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  const handleNavigation = (e, path) => {
    e.preventDefault();
    if (location.pathname === path) {
      setIsMobileMenuOpen(false);
      return;
    }
    setIsMobileMenuOpen(false); 
    window.dispatchEvent(new CustomEvent('triggerPageExit'));
    setTimeout(() => navigate(path), 800);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md border-b border-white/5 font-sans overflow-visible">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between overflow-visible">
          
          {/* Logo */}
          <div 
            className="flex ml-0  items-center gap-3 cursor-pointer group"
            onClick={(e) => handleNavigation(e, '/')}
          >
            <img 
              src="/assets/logo.webp" 
              alt="Max Potato Logo" 
              className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300" 
            />
            <span className="hidden sm:block text-lg md:text-2xl font-black text-text-main uppercase tracking-widest mt-1">
              MaxPotato
            </span>
          </div>

          {/* Desktop Links - تم التعديل إلى lg لدعم 1023px */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavigation(e, link.path)}
                  className={`text-sm font-bold tracking-widest uppercase transition-colors duration-300 ${
                    location.pathname === link.path ? 'text-primary' : 'text-text-main hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
          </div>

          {/* Links, Cart, & Mobile Toggle */}

          {/* Cart Container */}
         {/* 3. القسم الأيمن: السلة وقائمة الموبايل (مجمعة في حاوية واحدة لتبقيا متجاورتين) */}
         <div className="flex items-center gap-2 sm:gap-4 z-20">
            
            {/* حاوية السلة (يجب أن تكون relative لكي لا يطير زر Order Now) */}
            <div className="relative flex items-center">
              
              {cartCount > 0 && (
                // التعديل الهندسي: ضبط موقع Order Now ليتناسب مع الموبايل والديسكتوب
                <div className="absolute top-14 -right-2 lg:-right-3 z-100 pointer-events-none animate-bounce">
                <div className="relative bg-primary text-background px-4 lg:px-8 py-1.5 rounded-xl shadow-[0_8px_20px_rgba(255,102,0,0.4)] flex justify-center text-center whitespace-nowrap">
                  <span className="text-[11px] font-black uppercase tracking-tighter leading-tight">
                    Order Now 🍟
                  </span>
                  <div className="absolute -top-1 right-5 lg:right-6 w-3 h-3 bg-primary rotate-45 rounded-sm"></div>
                </div>
              </div>
              )}

              <button 
                onClick={toggleCart} 
                className="relative p-2 flex items-center justify-center text-text-main hover:text-primary transition-all active:scale-90 cursor-pointer"
                aria-label="Cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="lg:w-7 lg:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                
                <span className="absolute -top-1 -right-1 lg:-right-2 bg-primary text-background text-[10px] lg:text-[12px] font-black w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center rounded-full shadow-lg border-2 border-background">
                  {cartCount}
                </span>
              </button>
            </div>

            {/* زر قائمة الموبايل (Hamburger) */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-text-main hover:text-primary transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              )}
            </button>

          </div>

            {/* Mobile Menu Toggle Button - يظهر تحت 1024px */}
         
        </div>

      </nav>

      {/* Mobile Menu Overlay - تم الإصلاح الإملائي وتحديث نقطة الانكسار */}
      <div 
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-all duration-300 lg:hidden flex flex-col items-center justify-center pt-20 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8 w-full px-6">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => handleNavigation(e, link.path)}
              className={`text-2xl font-black tracking-widest uppercase transition-all duration-300 border-b-2 pb-2 w-full text-center ${
                location.pathname === link.path 
                  ? 'text-primary border-primary' 
                  : 'text-text-main hover:text-primary border-transparent'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

// done