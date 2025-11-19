
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { NetworkScene, IPAssetScene } from './components/QuantumScene';
import { IPGraphDiagram, ProtocolStackDiagram, GrowthMetricDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, BookOpen, ExternalLink } from 'lucide-react';

const TeamCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-story-red/50" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-story-red mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Account for fixed header offset
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-story-red selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm">S</div>
            <span className={`font-sans font-bold text-lg tracking-tighter transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              STORY <span className="text-story-red">PROTOCOL</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Vision</a>
            <a href="#architecture" onClick={scrollToSection('architecture')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Architecture</a>
            <a href="#ecosystem" onClick={scrollToSection('ecosystem')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Ecosystem</a>
            <a href="#team" onClick={scrollToSection('team')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Team</a>
            <a 
              href="https://www.storyprotocol.xyz/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-story-red transition-colors shadow-sm cursor-pointer flex items-center gap-2"
            >
              Start Building <ExternalLink size={14}/>
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#vision" onClick={scrollToSection('vision')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Vision</a>
            <a href="#architecture" onClick={scrollToSection('architecture')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Architecture</a>
            <a href="#ecosystem" onClick={scrollToSection('ecosystem')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Ecosystem</a>
            <a href="#team" onClick={scrollToSection('team')} className="hover:text-story-red transition-colors cursor-pointer uppercase">Team</a>
            <a 
              href="https://www.storyprotocol.xyz/" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => setMenuOpen(false)} 
              className="px-6 py-3 bg-story-red text-white rounded-full shadow-lg cursor-pointer"
            >
              Start Building
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <NetworkScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.85)_0%,rgba(249,248,244,0.5)_50%,rgba(249,248,244,0.2)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-story-red text-story-red text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            The World's IP Blockchain
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight md:leading-[1.1] mb-8 text-stone-900 drop-shadow-sm">
            Programmable <br/><span className="italic font-normal text-stone-600 block mt-2">Intellectual Property</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            Transforming ideas into liquid assets. Story Protocol is the infrastructure layer for the AI era, enabling permissionless licensing, remixing, and monetization.
          </p>
          
          <div className="flex justify-center">
             <a href="#vision" onClick={scrollToSection('vision')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>EXPLORE THE PROTOCOL</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Vision / Intro */}
        <section id="vision" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">The Vision</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">Why IP Needs a Blockchain</h2>
              <div className="w-16 h-1 bg-story-red mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-story-red">I</span>ntellectual Property is the world's largest asset class, yet it remains completely offline and illiquid. In the age of Generative AI, the speed of creation has outpaced the speed of legal infrastructure.
              </p>
              <p>
                <strong className="text-stone-900 font-medium">Story Protocol</strong> turns IP into "IP Legos"—programmable, on-chain assets that can be composed, remixed, and monetized by anyone, anywhere. It creates a universal provenance layer where creators are automatically compensated when their work is used by AI or other creators.
              </p>
            </div>
          </div>
        </section>

        {/* Architecture: IP Graph */}
        <section id="architecture" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                            <BookOpen size={14}/> The Mechanism
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">The IP Asset Graph</h2>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           At the core is the <strong>IP Asset</strong>. When you register an idea on Story, it becomes a graph node. Other creators can "fork" or "remix" your node—creating a parent-child relationship on the blockchain.
                        </p>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                            This creates a transparent dependency tree. Royalties flow automatically from child to parent, ensuring the original creator is paid no matter how many times their work is remixed.
                        </p>
                    </div>
                    <div>
                        <IPGraphDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Architecture: The Stack */}
        <section className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                {/* Decorative background pattern */}
                <div className="w-96 h-96 rounded-full bg-story-red blur-[120px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-blue-500 blur-[120px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <ProtocolStackDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-story-red text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            THE STACK
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Modules & Assets</h2>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed">
                            Story Protocol is built on a modular architecture separating the "Nouns" (IP Assets) from the "Verbs" (Modules).
                        </p>
                        <ul className="space-y-4 text-stone-300">
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-story-red mt-2.5"></div>
                                <div><strong className="text-white">Licensing Module:</strong> Define terms (commercial, non-commercial) in code.</div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-story-red mt-2.5"></div>
                                <div><strong className="text-white">Royalty Module:</strong> Automatically distribute revenue streams across the graph.</div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-story-red mt-2.5"></div>
                                <div><strong className="text-white">Dispute Module:</strong> Community-governed arbitration for IP infringement.</div>
                            </li>
                        </ul>
                     </div>
                </div>
            </div>
        </section>

        {/* Ecosystem / Metrics */}
        <section id="ecosystem" className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Network Effects for Creativity</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        By lowering the barrier to licensing, Story Protocol catalyzes a Cambrian explosion of remix culture. When licensing is as easy as an API call, the value of the original IP skyrockets.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <GrowthMetricDiagram />
                </div>
            </div>
        </section>

        {/* Application Layer */}
        <section className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative">
                    <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner">
                        <IPAssetScene />
                        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-stone-400 font-serif italic">Visualization of a Programmable IP Container</div>
                    </div>
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">ECOSYSTEM</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">Built for Builders</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        Developers are building the next generation of creative apps on Story. From AI model marketplaces to collaborative fan-fiction platforms and decentralized media franchises.
                    </p>
                    
                    <div className="p-6 bg-[#F9F8F4] border border-stone-200 rounded-lg border-l-4 border-l-story-red">
                        <p className="font-serif italic text-xl text-stone-800 mb-4">
                            "In a world where AI creates abundance, scarcity shifts to provenance. Story Protocol allows creators to prove they are the source and get paid for it."
                        </p>
                        <span className="text-sm font-bold text-stone-500 tracking-wider uppercase">— S.Y. Lee, Co-Founder</span>
                    </div>
                </div>
             </div>
        </section>

        {/* Team */}
        <section id="team" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">THE BUILDERS</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Leadership</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">Backed by a16z crypto, Endeavor, Hashed, and other world-class investors.</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                    <TeamCard 
                        name="S.Y. Lee" 
                        role="Co-Founder & CEO" 
                        delay="0s" 
                    />
                    <TeamCard 
                        name="Jason Zhao" 
                        role="Co-Founder & CPO" 
                        delay="0.1s" 
                    />
                    <TeamCard 
                        name="Ben Sternberg" 
                        role="CFO" 
                        delay="0.2s" 
                    />
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-sans font-bold text-2xl mb-2 tracking-tighter">STORY <span className="text-story-red">PROTOCOL</span></div>
                <p className="text-sm">The Programmable IP Layer for the AI Era.</p>
            </div>
             <div className="flex gap-8 text-sm font-medium">
                <a href="#" className="hover:text-white transition-colors">Documentation</a>
                <a href="#" className="hover:text-white transition-colors">Whitepaper</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Discord</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600 border-t border-stone-800 pt-8">
            © 2024 Story Protocol. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
