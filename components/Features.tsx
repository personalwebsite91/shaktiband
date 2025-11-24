import React from 'react';
import { Mic, Zap, Cpu, Lock, MapPin, MessageSquare, Bell, ShieldAlert } from 'lucide-react';

const FeatureCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; color: string }> = ({ title, desc, icon, color }) => (
  <div className="group relative bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-shakti-500/50 transition-all duration-300 hover:bg-slate-800 hover:shadow-xl hover:shadow-shakti-900/20">
    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${color} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
    <div className="mb-4 inline-block p-3 bg-slate-900 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-shakti-400 font-semibold tracking-wide uppercase text-sm">Technological Marvel</h2>
          <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Invisible Power. Unmatched Safety.</h3>
          <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
            Engineered to be undetectable yet instantly responsive. The SHAKTI-BAND packs enterprise-grade security into a fashion statement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            title="Tri-Microphone Array" 
            desc="Three directional mics identify wake-words ('Listen') instantly. Filters noise to capture commands even in crowded streets."
            icon={<Mic className="w-6 h-6 text-red-400"/>}
            color="from-red-500 to-orange-500"
          />
          <FeatureCard 
            title="Embedded eSIM (LTE)" 
            desc="Works independently of your phone. Sends live location and audio directly to the cloud and trusted contacts."
            icon={<Zap className="w-6 h-6 text-blue-400"/>}
            color="from-blue-500 to-cyan-500"
          />
          <FeatureCard 
            title="Smart MCU Core" 
            desc="Optimized for low power. Controls sensors, encryption, and emergency operations with split-second latency."
            icon={<Cpu className="w-6 h-6 text-gold-400"/>}
            color="from-yellow-500 to-amber-500"
          />
           <FeatureCard 
            title="Long-Life Battery" 
            desc="Curved custom cell lasts days. Sends proactive battery alerts to you and your guardians before it dies."
            icon={<Zap className="w-6 h-6 text-green-400"/>}
            color="from-green-500 to-emerald-500"
          />
        </div>

        <div className="mt-12 bg-slate-800 rounded-3xl p-8 lg:p-12 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-shakti-600/10 rounded-full blur-[60px]"></div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-6">SHAKTI-Code (SHCD0101) Protocol</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <ShieldAlert className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-white font-semibold">Instant SOS Trigger</h4>
                                <p className="text-slate-400 text-sm">Live location, contact sharing, and network-wide alert instantly.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="w-6 h-6 text-shakti-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-white font-semibold">Office Safety Mode</h4>
                                <p className="text-slate-400 text-sm">Auto-activates at geofence. Restricted cam/mic usage unless emergency.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <MessageSquare className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-white font-semibold">Silent Voice Messaging</h4>
                                <p className="text-slate-400 text-sm">"Listen → Send to Mom". Communicates without touching a phone.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-3">
                            <Bell className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-white font-semibold">Alarm Assistant</h4>
                                <p className="text-slate-400 text-sm">Set silent vibration alarms via voice commands.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700/50 shadow-inner">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
                        <span className="text-xs font-mono text-slate-500">SYSTEM LOG</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs text-green-500 font-bold">ONLINE</span>
                        </div>
                    </div>
                    <div className="space-y-3 font-mono text-xs sm:text-sm">
                        <div className="text-slate-400">[10:00:01] <span className="text-blue-400">Microphone</span> active. Waiting for wake-word...</div>
                        <div className="text-slate-400">[10:14:22] Wake-word "LISTEN" detected.</div>
                        <div className="text-slate-400">[10:14:23] Processing intent via <span className="text-gold-400">MCU AI</span>...</div>
                        <div className="text-slate-400">[10:14:23] Command identified: <span className="text-white bg-red-900/30 px-1">SOS_TRIGGER</span></div>
                        <div className="text-slate-300 border-l-2 border-red-500 pl-2 ml-2">
                             Activating eSIM LTE...<br/>
                             Locking GPS Coordinates...<br/>
                             Uploading Audio Buffer (Pre-Event)...<br/>
                             Alert Sent to: MOM, DAD, POLICE
                        </div>
                        <div className="text-green-400">[10:14:25] Data Packet Sent Successfully.</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;