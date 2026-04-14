import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScanLine, X } from 'lucide-react';

export default function ScannerPage() {
  const [showSheet, setShowSheet] = useState(false);
  const containerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.scanner-anim', 
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }, containerRef);
    
    // Simulate scan after 2 seconds
    const timer = setTimeout(() => {
      setShowSheet(true);
    }, 2000);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (showSheet && sheetRef.current) {
      gsap.fromTo(sheetRef.current, 
        { y: '100%' },
        { y: '0%', duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [showSheet]);

  return (
    <main ref={containerRef} className="fixed inset-0 bg-black z-40 overflow-hidden">
      
      {/* Camera Viewfinder Placeholder */}
      <div className="absolute inset-0 scanner-anim">
        {/* Blurred background image to simulate camera */}
        <div className="absolute inset-0 opacity-40">
           <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" alt="camera view" />
        </div>
        
        {/* Reticle */}
        <div className="absolute inset-x-8 top-1/3 bottom-1/2 border-2 border-white/40 rounded-3xl flex items-center justify-center pointer-events-none">
          <ScanLine className="w-12 h-12 text-white/50 animate-pulse" />
        </div>
        
        <p className="absolute top-1/4 w-full text-center text-white/80 font-headline font-bold">Align barcode within frame</p>
      </div>

      {/* Review Bottom Sheet */}
      {showSheet && (
        <div ref={sheetRef} className="absolute bottom-0 w-full bg-surface-container-lowest rounded-t-[2rem] pt-2 pb-32 px-6 shadow-[0px_-20px_40px_rgba(0,0,0,0.2)] z-[60]">
          <div className="w-12 h-1.5 bg-surface-container rounded-full mx-auto mb-6"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-headline font-bold text-2xl text-on-surface">Almond Milk</h3>
              <p className="text-on-surface-variant text-sm mt-1">1 cup (240ml)</p>
            </div>
            <button onClick={() => setShowSheet(false)} className="p-2 bg-surface-container-low rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
             <div className="bg-surface p-4 rounded-xl text-center">
               <span className="block font-headline font-bold text-xl text-on-surface">30</span>
               <span className="text-[10px] uppercase font-bold text-on-surface-variant">kcal</span>
             </div>
             <div className="bg-surface p-4 rounded-xl text-center">
               <span className="block font-headline font-bold text-xl text-on-surface">1g</span>
               <span className="text-[10px] uppercase font-bold text-on-surface-variant">Protein</span>
             </div>
             <div className="bg-surface p-4 rounded-xl text-center">
               <span className="block font-headline font-bold text-xl text-on-surface">2.5g</span>
               <span className="text-[10px] uppercase font-bold text-on-surface-variant">Fat</span>
             </div>
          </div>

          <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold py-4 rounded-xl shadow-lg shadow-primary-dim/20 active:scale-[0.98] transition-transform">
            Add to Diary
          </button>
        </div>
      )}

    </main>
  );
}
