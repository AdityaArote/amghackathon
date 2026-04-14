import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import BottomNav from './BottomNav';
import Fab from './Fab';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background font-body text-on-surface relative">
      {/* CSS Noise Overlay */}
      <svg className="pointer-events-none fixed z-[999] opacity-[0.05] h-full w-full">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
      
      <Header />
      <div className="pt-24 pb-32">
        <Outlet />
      </div>
      <Fab />
      <BottomNav />
    </div>
  );
}
