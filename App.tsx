import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveDemo from './components/InteractiveDemo';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-shakti-500 selection:text-white scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <InteractiveDemo />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

export default App;