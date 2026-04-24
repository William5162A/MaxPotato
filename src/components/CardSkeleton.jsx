export default function CardSkeleton() {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col h-full animate-pulse shadow-lg overflow-hidden relative">
        {/* تأثير الوميض العابر (Shimmer) */}
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
  
        {/* منطقة الصورة */}
        <div className="w-full h-28 bg-white/5 rounded-xl mb-4"></div>
        
        {/* العنوان والوصف */}
        <div className="space-y-3 grow">
          <div className="h-4 bg-white/10 rounded-full w-3/4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-white/5 rounded-full w-full"></div>
            <div className="h-3 bg-white/5 rounded-full w-5/6"></div>
          </div>
        </div>
        
        {/* الفوتر: السعر والزر */}
        <div className="flex items-center justify-between mt-6 pt-2 border-t border-white/5">
          <div className="h-6 bg-primary/20 rounded-lg w-16"></div>
          <div className="w-10 h-10 bg-white/10 rounded-xl"></div>
        </div>
      </div>
    );
  }

  // done