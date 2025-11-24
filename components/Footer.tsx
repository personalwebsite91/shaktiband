import React from 'react';
import { ShieldCheck, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-6 w-6 text-shakti-500" />
              <span className="font-bold text-xl text-white">SHAKTI</span>
            </div>
            <p className="text-slate-500 text-sm">
              We Bring Safety At Your Doorstep. 
              The most advanced, invisible safety wearable for the modern world.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-shakti-400">Features</a></li>
              <li><a href="#" className="hover:text-shakti-400">Technology</a></li>
              <li><a href="#" className="hover:text-shakti-400">Design</a></li>
              <li><a href="#" className="hover:text-shakti-400">App Download</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-shakti-400">Setup Guide</a></li>
              <li><a href="#" className="hover:text-shakti-400">Emergency Protocols</a></li>
              <li><a href="#" className="hover:text-shakti-400">Warranty</a></li>
              <li><a href="#" className="hover:text-shakti-400">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Stay Connected</h4>
            <div className="flex space-x-4 mb-4">
               <a href="#" className="text-slate-400 hover:text-white"><Twitter className="w-5 h-5"/></a>
               <a href="#" className="text-slate-400 hover:text-white"><Instagram className="w-5 h-5"/></a>
               <a href="#" className="text-slate-400 hover:text-white"><Linkedin className="w-5 h-5"/></a>
            </div>
             <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Mail className="w-4 h-4"/> support@shaktiband.com
             </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} Shakti Safety Systems Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;