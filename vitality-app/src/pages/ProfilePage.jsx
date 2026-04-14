import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Settings, TrendingUp } from 'lucide-react';

export default function ProfilePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.profile-anim', 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="px-6 max-w-2xl mx-auto space-y-8">
      
      <div className="profile-anim pt-4">
        <h2 className="font-headline font-bold text-3xl text-on-surface">Vitality Core</h2>
      </div>

      {/* Trends */}
      <section className="profile-anim bg-surface-container-lowest p-6 rounded-xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline font-bold text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Weekly Trend
          </h3>
          <span className="text-sm font-medium text-on-surface-variant bg-surface px-3 py-1 rounded-full">Last 7 days</span>
        </div>
        
        {/* Mock Vanish Axis Chart */}
        <div className="h-40 w-full relative flex items-end justify-between px-2">
           {/* Chart line SVG */}
           <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
             <path 
               d="M 0,100 C 40,90 80,120 120,80 C 160,40 200,60 240,30 C 280,0 320,50 360,20 L 360,160 L 0,160 Z" 
               fill="url(#trend-gradient)" 
               stroke="none"
             />
             <path 
               d="M 0,100 C 40,90 80,120 120,80 C 160,40 200,60 240,30 C 280,0 320,50 360,20" 
               fill="none" 
               stroke="#006a2d" 
               strokeWidth="3"
               className="drop-shadow-[0_5px_10px_rgba(0,106,45,0.3)]"
             />
             <defs>
               <linearGradient id="trend-gradient" x1="0" y1="0" x2="0" y2="1">
                 <stop offset="0%" stopColor="#6bff8f" stopOpacity="0.4" />
                 <stop offset="100%" stopColor="#f5f6f8" stopOpacity="0" />
               </linearGradient>
             </defs>
           </svg>
           
           {/* X-Axis labels (No Y-Axis) */}
           {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
             <span key={i} className="text-xs font-bold text-on-surface-variant relative z-10 block mb-2">{day}</span>
           ))}
        </div>
      </section>

      {/* Settings Form Layout */}
      <section className="profile-anim space-y-4">
        <h3 className="font-headline font-bold text-lg flex items-center gap-2 mb-4">
          <Settings className="w-5 h-5 text-on-surface-variant" />
          Base Targets
        </h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Daily Goal (kcal)</label>
            <input 
              type="text" 
              defaultValue="2400"
              className="w-full bg-surface-container-low text-on-surface font-headline font-bold text-xl p-4 rounded-xl focus:outline-none focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/30 transition-all font-mono"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Protein (g)</label>
               <input 
                 type="text" 
                 defaultValue="180"
                 className="w-full bg-surface-container-low text-on-surface font-headline font-bold text-xl p-4 rounded-xl focus:outline-none"
               />
             </div>
             <div>
               <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Carbs (g)</label>
               <input 
                 type="text" 
                 defaultValue="300"
                 className="w-full bg-surface-container-low text-on-surface font-headline font-bold text-xl p-4 rounded-xl focus:outline-none"
               />
             </div>
          </div>
        </div>
      </section>

    </main>
  );
}
