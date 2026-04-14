import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, ScanLine, User } from 'lucide-react';
import gsap from 'gsap';

export default function BottomNav() {
  useEffect(() => {
    gsap.fromTo('.bottom-nav-animate', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.5)', delay: 0.2 }
    );
  }, []);

  const getNavClass = ({ isActive }) => 
    `flex flex-col items-center justify-center p-3 transition-all active:scale-95 duration-150 rounded-2xl ${
      isActive 
        ? 'bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-lg shadow-primary-dim/20' 
        : 'text-outline hover:text-primary'
    }`;

  const getIconClass = ({ isActive }) => 
    `w-6 h-6 ${isActive ? 'fill-current text-on-primary' : ''}`;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/70 backdrop-blur-xl flex justify-around items-center px-8 pb-8 pt-4 shadow-[0px_-20px_40px_rgba(44,47,49,0.06)] rounded-t-[2rem] bottom-nav-animate">
      <NavLink to="/" className={getNavClass} end>
        {({ isActive }) => <Home className={getIconClass({isActive})} />}
      </NavLink>
      <NavLink to="/search" className={getNavClass}>
        {({ isActive }) => <Search className={getIconClass({isActive})} />}
      </NavLink>
      <NavLink to="/scan" className={getNavClass}>
        {({ isActive }) => <ScanLine className={getIconClass({isActive})} />}
      </NavLink>
      <NavLink to="/profile" className={getNavClass}>
        {({ isActive }) => <User className={getIconClass({isActive})} />}
      </NavLink>
    </nav>
  );
}
