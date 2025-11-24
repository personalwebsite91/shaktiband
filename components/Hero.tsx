import React from 'react';
import { ArrowRight, Wifi, Mic, Battery, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-[#0f172a] overflow-hidden pt-24 pb-16 sm:pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden z-0">
         <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-shakti-700/20 rounded-full blur-[100px] animate-pulse-slow"></div>
         <div className="absolute bottom-[20%] right-[20%] w-72 h-72 bg-gold-500/10 rounded-full blur-[80px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        
        {/* Text Content */}
        <div className="lg:w-1/2 text-center lg:text-left pt-12 lg:pt-0">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6">
            Boom! Safety Becomes Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-shakti-400 to-pink-400">Smile.</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0">
            The Invisible Safety Guardian. A premium bangle that works silently, constantly, and intelligently to protect you.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <button className="bg-gradient-to-r from-shakti-600 to-shakti-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-shakti-500/30 hover:shadow-shakti-500/50 transition-all transform hover:-translate-y-1 flex items-center gap-2">
              Get Protected <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-all">
              Watch Video
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-800 pt-8">
            <div className="text-center lg:text-left">
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-slate-400 text-sm">Active Protection</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-3xl font-bold text-white">4G</p>
              <p className="text-slate-400 text-sm">eSIM LTE Support</p>
            </div>
             <div className="text-center lg:text-left">
              <p className="text-3xl font-bold text-white">0%</p>
              <p className="text-slate-400 text-sm">Visible Gadgetry</p>
            </div>
          </div>
        </div>

        {/* 3D Model Representation */}
        <div className="lg:w-1/2 mt-20 lg:mt-0 flex justify-center [perspective:1200px]">
          {/* Container defining the tilt and size */}
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 group [transform-style:preserve-3d] [transform:rotateX(50deg)_rotateZ(-10deg)] hover:[transform:rotateX(40deg)_rotateZ(0deg)] transition-transform duration-700 cursor-pointer">
            
            {/* =========================================================
                INTERNAL VIEW (Tech Layer)
                Revealed on Hover (opacity-0 -> opacity-100)
               ========================================================= */}
            <div className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100 ease-out z-10 [transform-style:preserve-3d]">
               {/* Glassy Chassis */}
               <div className="absolute inset-0 rounded-full border-[40px] border-slate-700/30 backdrop-blur-sm shadow-[0_0_30px_rgba(255,255,255,0.05)] box-border"></div>
               
               {/* Internal Wire Loops */}
               <div className="absolute inset-0 rounded-full border-[1px] border-cyan-400/40 m-[12px]"></div>
               <div className="absolute inset-0 rounded-full border-[1px] border-yellow-400/40 m-[28px]"></div>

               {/* Green Curved Battery (Left side arc) */}
               <div className="absolute inset-0 rounded-full border-[32px] border-transparent border-l-green-400/80 border-b-green-400/80 rotate-[45deg] m-[4px] blur-[1px]"></div>
               <div className="absolute inset-0 rounded-full border-[32px] border-transparent border-l-green-300 border-b-green-300 rotate-[45deg] m-[4px] shadow-[0_0_20px_#4ade80]"></div>

               {/* Blue MCU Box (Bottom) */}
               <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-14 h-14 bg-blue-600 rounded-lg shadow-[0_0_25px_#2563eb] border border-blue-400 [transform:translateY(50%)_rotateX(-45deg)] flex items-center justify-center z-20">
                 <div className="w-8 h-8 bg-blue-900 rounded"></div>
               </div>

               {/* Orange Microphone Spheres (Tri-array) */}
               <div className="absolute top-[15%] right-[15%] w-8 h-8 bg-gradient-to-br from-orange-300 to-orange-600 rounded-full shadow-[0_0_15px_#f97316] z-20"></div>
               <div className="absolute top-[15%] left-[15%] w-8 h-8 bg-gradient-to-br from-orange-300 to-orange-600 rounded-full shadow-[0_0_15px_#f97316] z-20"></div>
               <div className="absolute bottom-[15%] right-[30%] w-6 h-6 bg-gradient-to-br from-orange-300 to-orange-600 rounded-full shadow-[0_0_15px_#f97316] z-20"></div>

               {/* Copper Coil (Antenna) */}
               <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-12 h-6 border-2 border-amber-600 rounded-[100%] rotate-0 shadow-[0_0_10px_#d97706]">
                 <div className="absolute inset-0 border-2 border-amber-600 rounded-[100%] scale-75"></div>
                 <div className="absolute inset-0 border-2 border-amber-600 rounded-[100%] scale-50"></div>
               </div>

               {/* Labels Overlay (Appears on Hover) */}
                <div className="absolute -top-10 -right-20 [transform:translateZ(40px)] bg-slate-900/90 p-4 rounded-xl border border-slate-700 text-left w-48 shadow-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Internal Specs</div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-green-300">
                            <Battery className="w-3 h-3" /> 5-Day Curved Cell
                        </div>
                        <div className="flex items-center gap-2 text-xs text-blue-300">
                            <Cpu className="w-3 h-3" /> Secure MCU Core
                        </div>
                        <div className="flex items-center gap-2 text-xs text-orange-300">
                            <Mic className="w-3 h-3" /> Tri-Mic Array
                        </div>
                         <div className="flex items-center gap-2 text-xs text-yellow-300">
                            <Wifi className="w-3 h-3" /> eSIM Antenna
                        </div>
                    </div>
                </div>

            </div>

            {/* =========================================================
                EXTERNAL VIEW (Gold Layer)
                Visible by Default (opacity-100 -> opacity-0)
               ========================================================= */}
            <div className="absolute inset-0 transition-opacity duration-500 opacity-100 group-hover:opacity-0 ease-in z-20 pointer-events-none">
                {/* Main Gold Ring Body */}
                <div className="absolute inset-0 rounded-full border-[40px] border-[#fbbf24] shadow-[inset_-8px_-8px_25px_rgba(180,83,9,0.6),inset_8px_8px_25px_rgba(253,230,138,0.9),0_25px_50px_rgba(0,0,0,0.5)]"></div>
                
                {/* High Gloss Reflection (Top Left) */}
                <div className="absolute top-[20px] left-[20px] w-[90%] h-[90%] rounded-full border-[40px] border-transparent border-t-white/40 border-l-white/40 blur-[5px] opacity-80"></div>
                
                {/* Secondary Reflection (Bottom Right) */}
                <div className="absolute bottom-[20px] right-[20px] w-[90%] h-[90%] rounded-full border-[40px] border-transparent border-b-yellow-900/30 border-r-yellow-900/30 blur-[8px]"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/40 font-light text-xs tracking-[0.2em] animate-pulse">HOVER TO REVEAL</span>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;