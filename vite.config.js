import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // التعديل الهندسي الإلزامي: استيراد محرك Tailwind 4

export default defineConfig({
  plugins: [react() , tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // التعديل الهندسي: استخدام دالة (Function) كما يشترط محرك Rolldown
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor';
            }
            if (id.includes('gsap')) {
              return 'gsap';
            }
            if (id.includes('motion')) {
              return 'motion';
            }
            if (id.includes('@sanity')) {
              return 'sanity';
            }
            // وضع باقي المكتبات في ملف منفصل اختياري
            return 'dependencies'; 
          }
        }
      }
    },
    chunkSizeWarningLimit: 800,
  }
})