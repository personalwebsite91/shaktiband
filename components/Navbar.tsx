import React, { useState, useEffect } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-shakti-600 p-2 rounded-full">
                <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-white">SHAKTI<span className="text-shakti-400 font-light">-BAND</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#features" className="hover:text-shakti-400 text-slate-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Technology</a>
              <a href="#demo" className="hover:text-shakti-400 text-slate-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Live Demo</a>
              <a href="#pricing" className="hover:text-shakti-400 text-slate-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Membership</a>
              <button className="bg-white text-shakti-900 hover:bg-shakti-50 px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-shakti-500/20">
                Pre-Order
              </button>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#features" onClick={() => setIsOpen(false)} className="hover:bg-slate-800 text-slate-300 block px-3 py-2 rounded-md text-base font-medium">Technology</a>
            <a href="#demo" onClick={() => setIsOpen(false)} className="hover:bg-slate-800 text-slate-300 block px-3 py-2 rounded-md text-base font-medium">Live Demo</a>
            <a href="#pricing" onClick={() => setIsOpen(false)} className="hover:bg-slate-800 text-slate-300 block px-3 py-2 rounded-md text-base font-medium">Membership</a>
            <button className="w-full text-left bg-shakti-600 text-white px-3 py-3 rounded-md text-base font-medium mt-4">
              Pre-Order Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;