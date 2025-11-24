import React, { useState, useEffect } from 'react';
import { Mic, Send, Activity, Lock, AlertCircle } from 'lucide-react';
import { processVoiceCommand } from '../services/geminiService';
import { SimulationResult } from '../types';

const InteractiveDemo: React.FC = () => {
  const [input, setInput] = useState('Listen Send to Mom I will be late');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleSimulate = async () => {
    setIsProcessing(true);
    setResult(null);
    setLogs([]);
    
    addLog("Microphone array activated...");
    await new Promise(r => setTimeout(r, 600));
    addLog(`Transcribing audio input: "${input}"`);
    await new Promise(r => setTimeout(r, 600));
    addLog("Sending to Gemini AI Core for Intent Analysis...");
    
    const response = await processVoiceCommand(input);
    
    setResult(response);
    setIsProcessing(false);
    
    if (response.action !== 'IGNORE') {
      addLog(`Intent Detected: ${response.action}`);
      addLog(`Executing: ${response.details}`);
      if(response.location) addLog("GPS Coordinates Locked & Shared.");
    } else {
      addLog("No valid command recognized.");
    }
  };

  return (
    <section id="demo" className="py-20 bg-[#0f172a] relative border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1 rounded-full bg-shakti-900/50 text-shakti-300 border border-shakti-700/50 text-sm font-medium mb-4">
            AI POWERED DEMO
          </span>
          <h2 className="text-3xl font-bold text-white">Experience the "Listen" Command</h2>
          <p className="mt-2 text-slate-400">
            Type a command starting with "Listen" to simulate how the SHAKTI-BAND AI interprets your voice.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 px-6 py-4 flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-slate-300 text-sm font-mono">LIVE_INPUT_STREAM</span>
            </div>
            <div className="flex gap-4 text-xs text-slate-500 font-mono">
               <span>BATTERY: 98%</span>
               <span>LTE: 4 BARS</span>
            </div>
          </div>

          {/* Body */}
          <div className="p-8 grid md:grid-cols-2 gap-8">
            
            {/* Input Side */}
            <div className="space-y-6">
                <div>
                    <label className="block text-slate-400 text-sm mb-2 font-medium">Simulated Voice Input</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="w-full bg-slate-950 text-white rounded-lg pl-10 pr-4 py-3 border border-slate-700 focus:ring-2 focus:ring-shakti-500 focus:border-transparent outline-none transition-all"
                            placeholder="e.g. Listen Help!"
                        />
                        <Mic className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                    </div>
                    <div className="flex gap-2 mt-3">
                        <button onClick={() => setInput("Listen Send to Mom I'm safe")} className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition-colors">"Send Message"</button>
                        <button onClick={() => setInput("Listen Help me")} className="text-xs bg-red-900/30 hover:bg-red-900/50 text-red-300 px-2 py-1 rounded transition-colors">"SOS"</button>
                         <button onClick={() => setInput("Listen Set Alarm 10am")} className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition-colors">"Set Alarm"</button>
                    </div>
                </div>

                <button 
                    onClick={handleSimulate}
                    disabled={isProcessing}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-white transition-all ${isProcessing ? 'bg-slate-700 cursor-not-allowed' : 'bg-shakti-600 hover:bg-shakti-500 hover:shadow-lg hover:shadow-shakti-500/25'}`}
                >
                    {isProcessing ? <Activity className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    {isProcessing ? 'Processing...' : 'Simulate Command'}
                </button>
            </div>

            {/* Output Side */}
            <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm h-64 overflow-y-auto border border-slate-800 custom-scrollbar">
                {logs.length === 0 && !result && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600">
                        <Lock className="w-8 h-8 mb-2 opacity-50" />
                        <p>System Standby</p>
                    </div>
                )}
                {logs.map((log, i) => (
                    <div key={i} className="mb-2 text-slate-400 border-l-2 border-slate-700 pl-2">
                        <span className="opacity-50 text-xs">[{new Date().toLocaleTimeString()}]</span> {log}
                    </div>
                ))}
                
                {result && (
                    <div className={`mt-4 p-4 rounded border ${
                        result.action === 'SOS' ? 'bg-red-900/20 border-red-500/50' : 
                        result.action === 'MESSAGE' ? 'bg-blue-900/20 border-blue-500/50' :
                        result.action === 'ALARM' ? 'bg-gold-500/10 border-gold-500/50' :
                        'bg-slate-800 border-slate-700'
                    }`}>
                        <div className="flex items-center gap-2 mb-2">
                             {result.action === 'SOS' && <AlertCircle className="w-5 h-5 text-red-500" />}
                             <span className={`font-bold ${
                                 result.action === 'SOS' ? 'text-red-400' : 
                                 result.action === 'MESSAGE' ? 'text-blue-400' : 'text-slate-300'
                             }`}>ACTION: {result.action}</span>
                        </div>
                        <p className="text-white mb-1">{result.details}</p>
                        {result.recipient && <p className="text-slate-400 text-xs">Recipient: {result.recipient}</p>}
                        {result.location && <p className="text-green-400 text-xs mt-1">[GPS] Loc: 12.9716° N, 77.5946° E</p>}
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;