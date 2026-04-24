import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Feedback from './pages/Feedback';
import { Toaster } from 'react-hot-toast';

function App() {
  const location = useLocation();

  return (
    // التعديل الهندسي: إزالة overflow-hidden للسماح بالتمرير الطبيعي للصفحات
    // وإضافة min-h-svh لضمان تغطية كامل الشاشة في المتصفحات الحديثة
    <div className="min-h-svh text-text-main flex flex-col relative bg-background selection:bg-primary/30">
      
      <Toaster 
        position="top-center" // التغيير لـ top-center لتجنب التداخل مع عناصر التحكم في الموبايل
        toastOptions={{
          duration: 3000,
          style: {
            background: '#261814',
            color: '#f4ece1',
            border: '1px solid rgba(255,102,0,0.3)',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
          },
          success: {
            iconTheme: {
              primary: '#FF6600',
              secondary: '#261814',
            },
          },
        }}
      />

      <Navbar />
      <CartDrawer />

      <main className="grow relative w-full flex flex-col">
        {/* الحاوية التي تحمل الـ key هي المسؤولة عن تحفيز أنيميشن الدخول في كل صفحة */}
        <div key={location.pathname} className="w-full grow">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </div>
      </main>

      {/* Footer يوضع هنا إذا أردت ظهوره في كل الصفحات، أو داخل الصفحات نفسها لمرونة أكبر */}
      {/* <Footer /> */}
    </div>
  );
}

export default App;

// done