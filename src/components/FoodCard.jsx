import { useCartStore } from '../store/cartStore';
import { urlFor } from '../lib/sanity';
import toast from 'react-hot-toast'; 

export default function FoodCard({ item }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if(typeof addItem === 'function') {
      addItem(item);
      toast.success(`تمت إضافة ${item.name} للسلة`); 
    }
  };

  const imgUrl = item.image 
    ? urlFor(item.image).width(500).format('webp').url() 
    : '/assets/logo.webp'; 

  return (
    <div className="featured-card bg-white/4 border border-white/5 p-6 rounded-2xl shadow-xl flex flex-col items-center group transition-all duration-300 hover:border-primary/20 hover:scale-[1.06] group-hover:shadow-2xl relative">
      
      <div className="w-full h-40 md:h-48 mb-6 overflow-hidden flex items-center justify-center relative">
        <img 
          src={imgUrl} 
          alt={item.name || "Food Item"} 
          className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] group-hover:scale-120 transition-transform duration-500"
          loading="lazy" 
        />
      </div> 
      
      <h3 className="text-xl font-bold text-text-main uppercase mb-2 text-center">
        {item.name}
      </h3>
      
      <p className="text-text-muted text-sm mb-6 text-center line-clamp-2" dir="rtl">
        {item.description}
      </p>
      
      <div className="flex items-center justify-between w-full mt-auto">
        <span className="text-primary font-black text-2xl">{item.price} SPY</span>
        
        <button 
          onClick={handleAddToCart} 
          className="bg-primary text-background px-5 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-orange-500 transition-colors cursor-pointer shadow-[0_0_15px_rgba(255,102,0,0.3)] relative"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

// done