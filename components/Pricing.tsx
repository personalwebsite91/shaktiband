import React from 'react';
import { Check } from 'lucide-react';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    name: "Standard Monthly",
    price: "₹199",
    period: "/mo",
    features: [
      "24/7 Connectivity (eSIM)",
      "Live Location Sharing",
      "SOS Alerts to 3 Contacts",
      "Cloud Audio Backup",
      "Battery Alerts"
    ],
    recommended: false
  },
  {
    name: "Smart Auto-Pay",
    price: "₹159",
    period: "/mo",
    features: [
      "All Standard Features",
      "Priority Emergency Routing",
      "Auto-debit Discount",
      "Instant Office Mode",
      "Monthly Safety Report"
    ],
    recommended: true
  },
  {
    name: "Annual Family",
    price: "₹2999",
    period: "/yr",
    features: [
      "Up to 4 Bands Supported",
      "Unified Family Dashboard",
      "Unlimited Audio Cloud Storage",
      "Police Station Direct Link",
      "Dedicated Support Line"
    ],
    recommended: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">Simple, Affordable Safety</h2>
          <p className="mt-4 text-slate-400">Subscription ensures 24/7 eSIM connectivity and cloud storage operations.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`relative rounded-2xl p-8 flex flex-col ${plan.recommended ? 'bg-slate-800 border-2 border-shakti-500 shadow-2xl shadow-shakti-900/30 transform md:-translate-y-4' : 'bg-slate-900 border border-slate-800'}`}>
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-shakti-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-slate-400 ml-2">{plan.period}</span>
              </div>
              
              <ul className="mb-8 space-y-4 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-center text-slate-300 text-sm">
                    <Check className="w-5 h-5 text-shakti-500 mr-3 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-lg font-bold transition-colors ${plan.recommended ? 'bg-shakti-600 hover:bg-shakti-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center border-t border-slate-800 pt-8">
           <h3 className="text-2xl font-bold text-white">One Nation, One Platform — SHAKTI.</h3>
           <p className="text-slate-500 mt-2">Empowering everyone from Kashmir to Kanyakumari.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;