import React, { useEffect } from 'react';
import gsap from 'gsap';
import { Plus } from 'lucide-react';

export default function Fab() {
  useEffect(() => {
    gsap.fromTo('.fab-animate', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.5)', delay: 0.4 }
    );
  }, []);

  return (
    <div className="fixed bottom-28 right-8 z-50 fab-animate">
      <button className="w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-2xl flex items-center justify-center shadow-[0px_20px_40px_rgba(44,47,49,0.06)] hover:-translate-y-1 transition-transform duration-200">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
