import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Search, ChevronRight } from 'lucide-react';

export default function SearchPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.search-anim', 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="px-6 max-w-2xl mx-auto space-y-8">
      {/* Search Input */}
      <section className="search-anim pt-4">
        <h2 className="font-headline font-bold text-3xl mb-6 text-on-surface">Smart Search</h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-on-surface-variant" />
          </div>
          <input 
            type="text" 
            placeholder="Search for food or describe a meal..." 
            className="w-full bg-surface-container-low text-on-surface font-body p-4 pl-12 rounded-xl focus:outline-none focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/30 transition-all shadow-sm"
          />
        </div>
      </section>

      {/* Favorites */}
      <section className="search-anim space-y-4">
        <h3 className="font-headline font-bold text-xl text-on-surface">Recent &amp; Favorites</h3>
        <div className="flex flex-col gap-4">
          
          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between cursor-pointer hover:shadow-[0_10px_30px_rgba(44,47,49,0.04)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="Grilled Salmon" src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=200&h=200"/>
              </div>
              <div>
                <h4 className="font-bold text-on-surface font-headline">Grilled Salmon</h4>
                <p className="text-xs text-on-surface-variant font-medium mt-1">45g Protein • 0g Carbs • 14g Fat</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-headline font-bold text-lg">320</span>
              <ChevronRight className="w-5 h-5 text-on-surface-variant" />
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between cursor-pointer hover:shadow-[0_10px_30px_rgba(44,47,49,0.04)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="Greek Yogurt" src="https://images.unsplash.com/photo-1596131498634-118f6f59c252?auto=format&fit=crop&q=80&w=200&h=200"/>
              </div>
              <div>
                <h4 className="font-bold text-on-surface font-headline">Greek Yogurt</h4>
                <p className="text-xs text-on-surface-variant font-medium mt-1">15g Protein • 6g Carbs • 0g Fat</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-headline font-bold text-lg">90</span>
              <ChevronRight className="w-5 h-5 text-on-surface-variant" />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
