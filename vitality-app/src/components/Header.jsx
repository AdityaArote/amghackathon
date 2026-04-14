import React from 'react';
import { Bell } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-highest/70 backdrop-blur-xl flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            alt="Profile avatar" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxh2O5ZXcD2NIYUZhfMPuDSg4tvL0pCbbZ22ECL3Zr1QR8riZUz7PiNKrzNaDqTyFy3jRCqGSL53TXrSDHWBSHzNc6Y8wndIBKtoVGpnk-pfWKThfBh7Ib95IcgkN3jDrqFFD3wpl3R4HnTIvDCJUX_JGBtK8NZJkTT3b1vH8Yz6y830uE4v6MNEb7TlKQCJvGs73A4ON7T7_JD95s0xVITvE5qpIMv_VClwIcyM_VtJ6j31_DsEMIISImPt3dwv1R0atErt7MKabt"
          />
        </div>
        <span className="font-headline font-black text-2xl text-primary italic">Vitality</span>
      </div>
      <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors active:scale-95 duration-200 ease-in-out">
        <Bell className="w-6 h-6 text-primary" />
      </button>
    </header>
  );
}
