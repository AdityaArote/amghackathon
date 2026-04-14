import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Zap } from 'lucide-react';

export default function DashboardPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.set('.card-animate', { y: 20, opacity: 0 });
      gsap.set('.hero-animate', { y: 30, opacity: 0 });

      const tl = gsap.timeline();
      
      tl.to('.hero-animate', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      })
      .to('.card-animate', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.6');

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="px-6 max-w-2xl mx-auto space-y-8">
      {/* Daily Intake Hero */}
      <section className="relative bg-surface-container-lowest rounded-xl p-8 overflow-hidden hero-animate">
        <div className="flex justify-between items-start relative z-10">
          <div className="space-y-1">
            <h2 className="font-headline font-extrabold text-on-surface-variant text-sm uppercase tracking-widest">Daily Intake</h2>
            <div className="flex items-baseline gap-1">
              <span className="font-headline font-bold text-5xl text-on-surface tracking-tight">1,840</span>
              <span className="font-headline font-medium text-on-surface-variant text-xl">/ 2,400 kcal</span>
            </div>
            <p className="text-primary font-semibold pt-4 flex items-center gap-2">
              <Zap className="w-4 h-4 fill-current" />
              560 kcal remaining
            </p>
          </div>
          
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-90">
            <svg className="drop-shadow-[0_0_15px_rgba(0,106,45,0.15)]" height="200" viewBox="0 0 200 200" width="200">
              <circle className="text-surface-container-highest" cx="100" cy="100" fill="transparent" r="85" stroke="currentColor" strokeWidth="14"></circle>
              <circle 
                className="progress-ring-circle" 
                cx="100" cy="100" fill="transparent" r="85" 
                stroke="url(#gradient-primary)" 
                strokeDasharray="534" strokeDashoffset="128" 
                strokeLinecap="round" strokeWidth="14">
              </circle>
              <defs>
                <linearGradient id="gradient-primary" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#006a2d"></stop>
                  <stop offset="100%" stopColor="#6bff8f"></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      {/* Macros Breakdown */}
      <section className="grid grid-cols-3 gap-4">
        {/* Protein */}
        <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center gap-3 card-animate">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <circle className="text-surface-container-highest" cx="18" cy="18" fill="none" r="16" stroke="currentColor" strokeWidth="3"></circle>
              <circle className="progress-ring-circle" cx="18" cy="18" fill="none" r="16" stroke="#006a2d" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round" strokeWidth="3"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold">75%</span>
            </div>
          </div>
          <div className="text-center">
            <span className="block font-headline font-bold text-on-surface">142g</span>
            <span className="block text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Protein</span>
          </div>
        </div>

        {/* Carbs */}
        <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center gap-3 card-animate">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <circle className="text-surface-container-highest" cx="18" cy="18" fill="none" r="16" stroke="currentColor" strokeWidth="3"></circle>
              <circle className="progress-ring-circle" cx="18" cy="18" fill="none" r="16" stroke="#006573" strokeDasharray="100" strokeDashoffset="40" strokeLinecap="round" strokeWidth="3"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold">60%</span>
            </div>
          </div>
          <div className="text-center">
            <span className="block font-headline font-bold text-on-surface">210g</span>
            <span className="block text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Carbs</span>
          </div>
        </div>

        {/* Fats */}
        <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center gap-3 card-animate">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <circle className="text-surface-container-highest" cx="18" cy="18" fill="none" r="16" stroke="currentColor" strokeWidth="3"></circle>
              <circle className="progress-ring-circle" cx="18" cy="18" fill="none" r="16" stroke="#b02500" strokeDasharray="100" strokeDashoffset="65" strokeLinecap="round" strokeWidth="3"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold">35%</span>
            </div>
          </div>
          <div className="text-center">
            <span className="block font-headline font-bold text-on-surface">52g</span>
            <span className="block text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Fats</span>
          </div>
        </div>
      </section>

      {/* Recent Meals */}
      <section className="space-y-6">
        <div className="flex justify-between items-end card-animate">
          <h3 className="font-headline font-bold text-2xl">Recent Meals</h3>
          <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View History</span>
        </div>
        
        <div className="space-y-4">
          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-[0px_20px_40px_rgba(44,47,49,0.06)] cursor-pointer card-animate">
            <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover" alt="Avocado Quinoa Bowl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBsP5QfWyEtZ4mj6HSexS5N1R8VjhAGgnvS32EFSwbTTrisDWV2udG9GLzKeziZOPTfGfrhL7WHf08D-VWR74PtMT3BFQGzXPXhuKXRQFeMWsXsbNpudN7tWRaUX4CUQReHYLPW8dMC_vnG7I786QUb7jHmJzrMtKBvk95WJeuMW203gUuhRWX4gDtd3hh0ay36JZO91ySgpa0QGb67iOvWCYsz05LnIYjUUAqX0Xn6JDss4ZTjV-wLHMKtDCZZWyhwNL3diX1H_HK"/>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-on-surface">Avocado Quinoa Bowl</h4>
                <span className="text-on-surface font-headline font-bold text-lg">420</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-on-surface-variant font-medium">Lunch • 1:30 PM</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">kcal</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-[0px_20px_40px_rgba(44,47,49,0.06)] cursor-pointer card-animate">
            <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover" alt="Blueberry Protein Oats" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJdMYfXiKyj6U_-hrMmDZX_XZK0mFN-fQ-cBsmDouu9JTMk5WEg6kOWiyazsMDI8bOTMlg5kzp8YbkN5FCwXgF9FwSLB90T6wt7niWCmgElvBBMmv3ayVIDzoXMJpaeHmcN2b3Ttf8ElzKsmkYf99Fdk2GzUsCTUHxgjI-quiE3TwgMcsgcE2RNb6c3wtaFg2SkIOFKah1uvL8x8bExwnDsUn02ez9wfLAEPJMkl762PIV93tMdJBpC9SC2a6b17By6dnmZKtJRNVi"/>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-on-surface">Blueberry Protein Oats</h4>
                <span className="text-on-surface font-headline font-bold text-lg">350</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-on-surface-variant font-medium">Breakfast • 8:15 AM</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">kcal</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-[0px_20px_40px_rgba(44,47,49,0.06)] cursor-pointer card-animate">
            <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden shrink-0">
              <img className="w-full h-full object-cover" alt="Almonds & Boiled Eggs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpd1idEG3oG1Ns-cslOHjYtqqh4nHtDlo091E-6Lk4ai2fPYe-6imKbR3enPRu8jGRtl076jYvYcbk50pwk7eeMpFyPPa28sRjf3paHtt2u5jCNAncjQU9dWITvbTiTZVqcV5KNyZHDXhtJL1Pk_kQkbKxQ4IaIQPwKRDx2UmJnfMXRcbN3Pp6JaT3mjeyZtUOuNGyxiXogxkUS_HJ-DL7MZVI9OxeGh1K3XwhWfjNKNqhvYW7ayl8PXdRgge4OqAZUEswh70-vvLq"/>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-on-surface">Almonds &amp; Boiled Eggs</h4>
                <span className="text-on-surface font-headline font-bold text-lg">180</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-on-surface-variant font-medium">Snack • 11:00 AM</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">kcal</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
