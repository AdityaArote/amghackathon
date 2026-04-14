import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, ArrowRight, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Button = ({ children, className = '', href = '#' }) => {
  return (
    <a href={href} className={`magnetic-btn group relative inline-flex items-center justify-center overflow-hidden rounded-full font-sans font-semibold tracking-wide text-background ${className}`}>
      <span className="btn-bg absolute inset-0 translate-y-[102%] rounded-full bg-slate"></span>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </a>
  );
};

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -10',
        onUpdate: (self) => {
          if (self.direction === 1) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(250, 248, 245, 0.6)', backdropFilter: 'blur(24px)', color: '#0D0D12', borderColor: 'rgba(13, 13, 18, 0.1)', duration: 0.4 });
          } else if (self.progress === 0) {
            gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', color: '#FAF8F5', borderColor: 'transparent', duration: 0.4 });
          }
        }
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav ref={navRef} className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center justify-between gap-8 rounded-full border border-transparent px-8 py-4 text-background transition-all">
      <div className="font-mono font-bold tracking-tighter">index[0]</div>
      <div className="hidden gap-6 font-sans text-sm font-semibold md:flex">
        {['Platform', 'Documentation', 'Access'].map((item) => (
          <a key={item} href="#" className="transition-transform hover:-translate-y-[1px]">{item}</a>
        ))}
      </div>
      <Button className="bg-accent px-6 py-2 text-sm text-primary">
        Book a consultation
      </Button>
    </nav>
  );
};

const Hero = () => {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="relative h-[100dvh] w-full overflow-hidden bg-primary">
      <div className="absolute inset-0 top-0 h-full w-full opacity-60">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Dark luxury interior" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
      </div>
      
      <div className="relative flex h-full w-full flex-col justify-end p-12 pb-24 md:p-24">
        <div className="max-w-4xl">
          <h1 className="hero-elem mb-2 font-sans text-4xl font-bold tracking-tight text-background md:text-5xl lg:text-7xl">
            Design execution meets
          </h1>
          <h1 className="hero-elem mb-8 font-drama text-6xl italic leading-tight text-background md:text-8xl lg:text-9xl">
            functional mastery.
          </h1>
          <p className="hero-elem mb-12 max-w-xl font-mono text-lg text-background/80">
            index[0] provides interactive functional cards that act as high-precision digital instruments for modern brands.
          </p>
          <div className="hero-elem">
            <Button className="bg-accent px-8 py-4 text-lg text-primary hover:bg-white hover:text-primary">
              Book a consultation <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ShufflerCard = () => {
  const [cards, setCards] = useState(['State Management', 'Event Handling', 'Render Cycle']);
  
  useEffect(() => {
    const int = setInterval(() => {
      setCards(prev => {
        const copy = [...prev];
        copy.unshift(copy.pop());
        return copy;
      });
    }, 3000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="relative flex h-[300px] flex-col items-center justify-end rounded-[2rem] border border-slate/10 bg-background p-8 font-sans shadow-xl">
      <div className="absolute top-8 left-8">
        <h3 className="text-xl font-bold text-primary">Interactive Experiences</h3>
        <p className="font-mono text-xs text-slate/50 mt-1">Diagnostic loop</p>
      </div>
      <div className="relative h-[160px] w-full">
        {cards.map((txt, i) => {
          return (
            <div 
              key={txt} 
              className="absolute left-1/2 w-[85%] -translate-x-1/2 rounded-[1.5rem] border border-slate/5 bg-white p-6 shadow-md transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{
                top: `${i * -15 + 40}px`,
                transform: `translateX(-50%) scale(${1 - i * 0.05})`,
                zIndex: 10 - i,
                opacity: 1 - i * 0.2
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold">{txt}</span>
                <div className="h-2 w-2 rounded-full bg-accent"></div>
              </div>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate/10">
                <div className="h-full bg-accent origin-left transition-transform duration-[3000ms] ease-linear" style={{ transform: i === 0 ? 'scaleX(1)' : 'scaleX(0)' }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TypewriterCard = () => {
  const text = "System nominal. Initializing sequential memory allocation. Building DOM structures.";
  const [disp, setDisp] = useState("");
  
  useEffect(() => {
    let i = 0;
    const int = setInterval(() => {
      if (i < text.length) {
        setDisp(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(int);
      }
    }, 40);
    return () => clearInterval(int);
  }, [text]);

  return (
    <div className="relative flex h-[300px] flex-col justify-between rounded-[2rem] border border-slate/10 bg-primary p-8 text-background shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-sans text-xl font-bold">Functional Architecture</h3>
          <p className="font-mono text-xs text-accent mt-1">Telemetry output</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-3 py-1 font-mono text-xs text-background">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"></div>
          Live Feed
        </div>
      </div>
      <div className="font-mono text-sm leading-relaxed text-background/80">
        {disp}<span className="inline-block h-4 w-2 animate-pulse bg-accent align-middle"></span>
      </div>
    </div>
  );
};

const SchedulerCard = () => {
  const comp = useRef(null);
  const [activeDay, setActiveDay] = useState(2);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.to('.cursor-icon', { x: 80, y: 30, duration: 1, ease: 'power2.inOut', delay: 0.5 })
        .to('.cursor-icon', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1, onStart: () => setActiveDay(3) })
        .to('.cursor-icon', { x: 140, y: -20, duration: 1, ease: 'power2.inOut', delay: 0.5 })
        .to('.cursor-icon', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1, onStart: () => setActiveDay(1) })
        .to('.cursor-icon', { x: 0, y: 0, duration: 1, ease: 'power2.inOut', delay: 0.5 });
    }, comp);
    return () => ctx.revert();
  }, []);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div ref={comp} className="relative flex h-[300px] flex-col justify-between rounded-[2rem] border border-slate/10 bg-background p-8 pt-[32px] text-primary shadow-xl overflow-hidden">
      <div>
        <h3 className="font-sans text-xl font-bold">Card-based Systems</h3>
        <p className="font-mono text-xs text-slate/50 mt-1">Protocol scheduler</p>
      </div>
      
      <div className="relative mt-auto w-full">
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) => (
            <div key={i} className={`flex aspect-square items-center justify-center rounded-lg border font-mono text-sm transition-colors ${i === activeDay ? 'border-accent bg-accent/10 text-accent' : 'border-slate/10 text-slate/40'}`}>
              {d}
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <button className="rounded-full bg-slate py-2 px-6 font-sans text-xs text-background font-semibold">Save State</button>
        </div>
        <MousePointer2 className="cursor-icon absolute top-0 left-4 text-primary w-6 h-6 z-10" fill="#0D0D12" />
      </div>
    </div>
  );
};

const Features = () => {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: comp.current,
          start: 'top 70%',
        }
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="px-6 py-32 md:px-24">
      <div className="mb-16">
        <h2 className="font-sans text-4xl font-bold text-primary md:text-5xl">The Component Array</h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="feature-card"><ShufflerCard /></div>
        <div className="feature-card"><TypewriterCard /></div>
        <div className="feature-card"><SchedulerCard /></div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.phil-text-1', {
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: comp.current, start: 'top 60%' }
      });
      gsap.from('.phil-text-2', {
        y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2,
        scrollTrigger: { trigger: comp.current, start: 'top 60%' }
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="relative flex min-h-[80vh] items-center justify-center bg-primary px-6 py-32 text-center md:px-24 overflow-hidden rounded-[3rem] mx-4 mb-24">
      <div className="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1618172193622-ae2d025f4032?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Marble texture" className="h-full w-full object-cover grayscale" />
      </div>
      <div className="relative z-10 max-w-5xl">
        <p className="phil-text-1 mb-8 font-sans text-xl font-medium tracking-wide text-background/60 md:text-2xl">
          Most design focuses on: static aesthetics.
        </p>
        <p className="phil-text-2 font-drama text-5xl italic leading-tight text-background md:text-7xl lg:text-8xl">
          We focus on: <span className="text-accent">interactive</span> functional cards.
        </p>
      </div>
    </section>
  );
};

const ProtocolSteps = [
  { step: '01', title: 'Initialization', desc: 'Pre-flight parsing of core requirements into geometric layouts.' },
  { step: '02', title: 'State Linkage', desc: 'Binding isolated components to global robust state management.' },
  { step: '03', title: 'Deployment Loop', desc: 'Continuous integration of visual finesse and robust backend architecture.' }
];

const Protocol = () => {
  const comp = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pro-card');
      
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
          animation: gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(10px)',
            ease: 'none'
          }),
          scrub: true
        });
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  const rendersvg = (i) => {
    switch (i) {
      case 0: return (
        <svg className="w-full h-full animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#C9A84C" strokeWidth="1" strokeDasharray="5,5" />
          <polygon points="50,15 85,80 15,80" fill="none" stroke="#2A2A35" strokeWidth="0.5" />
        </svg>
      );
      case 1: return (
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="#2A2A35" strokeWidth="0.5"/></pattern></defs>
          <rect width="100" height="100" fill="url(#grid)" />
          <line x1="0" y1="0" x2="100" y2="0" stroke="#C9A84C" strokeWidth="2" className="animate-[bounce_3s_infinite]" />
        </svg>
      );
      case 2: return (
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <path d="M0,50 L30,50 L40,20 L60,80 L70,50 L100,50" fill="none" stroke="#C9A84C" strokeWidth="2" strokeDasharray="200" strokeDashoffset="200" className="animate-[dash_3s_ease-in-out_infinite]" />
          <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
        </svg>
      );
      default: return null;
    }
  };

  return (
    <section ref={comp} className="relative pb-32 pt-16">
      <div className="sticky top-12 z-20 mx-auto max-w-6xl px-6 md:px-24 mb-12">
        <h2 className="font-sans text-4xl font-bold text-primary">The Process</h2>
      </div>
      <div className="relative mx-auto mt-16 max-w-5xl px-6 md:px-0">
        {ProtocolSteps.map((s, i) => (
          <div key={s.step} className="pro-card relative mb-8 flex h-[80vh] flex-col items-center justify-center overflow-hidden rounded-[3rem] bg-white border border-slate/10 p-12 shadow-2xl md:h-[90vh] md:flex-row md:justify-between md:p-24 origin-top bg-gradient-to-br from-ivory to-white">
            <div className="z-10 md:w-1/2">
              <div className="mb-6 font-mono text-6xl font-bold text-accent/30">{s.step}</div>
              <h3 className="mb-4 font-sans text-4xl font-bold text-primary md:text-5xl">{s.title}</h3>
              <p className="font-drama text-2xl italic leading-relaxed text-slate max-w-sm">{s.desc}</p>
            </div>
            <div className="absolute right-0 top-0 h-full w-full opacity-20 md:relative md:w-1/2 md:opacity-100 flex items-center justify-center p-12">
               {rendersvg(i)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="px-6 py-32 md:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <h2 className="font-sans text-4xl font-bold text-primary md:text-5xl">Integrate index[0]</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-center">
          
          <div className="rounded-[2.5rem] border border-slate/10 bg-background p-10 shadow-lg">
            <h3 className="font-sans text-2xl font-bold">Essential</h3>
            <p className="mt-2 font-drama italic text-slate/70">Core components</p>
            <div className="my-8 font-mono text-4xl font-bold">$99<span className="text-lg text-slate/50">/mo</span></div>
            <ul className="mb-8 space-y-4 font-sans text-sm font-medium">
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Base UI Array</li>
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Standard Animations</li>
            </ul>
            <button className="w-full rounded-full border border-slate/20 py-4 font-sans font-semibold text-primary transition-colors hover:bg-slate/5">Select Plan</button>
          </div>

          <div className="relative rounded-[2.5rem] border border-transparent bg-primary p-12 shadow-2xl ring-4 ring-accent/20 md:scale-105">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent px-4 py-1 font-mono text-xs font-bold text-primary">MOST POPULAR</div>
            <h3 className="font-sans text-2xl font-bold text-background">Performance</h3>
            <p className="mt-2 font-drama italic text-background/70">Full architecture</p>
            <div className="my-8 font-mono text-4xl font-bold text-background">$249<span className="text-lg text-background/50">/mo</span></div>
            <ul className="mb-10 space-y-4 font-sans text-sm font-medium text-background/90">
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Premium Component Types</li>
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Custom GSAP Routines</li>
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Expert Support</li>
            </ul>
            <Button className="w-full bg-accent py-4 text-primary w-full block text-center">Select Plan</Button>
          </div>

          <div className="rounded-[2.5rem] border border-slate/10 bg-background p-10 shadow-lg">
            <h3 className="font-sans text-2xl font-bold">Enterprise</h3>
            <p className="mt-2 font-drama italic text-slate/70">Custom engineering</p>
            <div className="my-8 font-mono text-4xl font-bold">Custom</div>
            <ul className="mb-8 space-y-4 font-sans text-sm font-medium">
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Dedicated Engineers</li>
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> SLA Guarantees</li>
              <li className="flex items-center gap-3"><CheckCircle size={16} className="text-accent" /> Priority API Access</li>
            </ul>
            <button className="w-full rounded-full border border-slate/20 py-4 font-sans font-semibold text-primary transition-colors hover:bg-slate/5">Contact Sales</button>
          </div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="mt-16 rounded-t-[4rem] bg-primary px-8 pb-12 pt-24 text-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <h2 className="font-mono text-2xl font-bold">index[0]</h2>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-background/60">
              Precision longevity medicine powered by biological data, engineered inside an interactive digital ecosystem.
            </p>
            <div className="mt-12 flex items-center gap-3 rounded-full border border-background/20 bg-background/5 p-2 pr-6 w-fit">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
              </div>
              <span className="font-mono text-xs font-semibold">System Operational</span>
            </div>
          </div>
          <div>
            <h4 className="mb-6 font-sans text-sm font-bold uppercase tracking-wider text-accent">Platform</h4>
            <ul className="space-y-4 font-sans text-sm text-background/60">
              <li><a href="#" className="hover:text-white transition-colors">Components</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Architecture</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 font-sans text-sm font-bold uppercase tracking-wider text-accent">Legal</h4>
            <ul className="space-y-4 font-sans text-sm text-background/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-24 flex flex-col items-center justify-between border-t border-background/10 pt-8 font-sans text-xs text-background/40 md:flex-row">
          <p>© {new Date().getFullYear()} index[0]. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="relative selection:bg-accent/40 selection:text-primary">
      <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;
