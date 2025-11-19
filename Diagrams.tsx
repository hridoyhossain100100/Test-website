
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Layers, ArrowUpRight, Box, FileText, DollarSign, TrendingUp, Plus } from 'lucide-react';

// --- IP GRAPH DIAGRAM ---
export const IPGraphDiagram: React.FC = () => {
  const [nodes, setNodes] = useState<{id: number, x: number, y: number, parent: number | null}[]>([
      {id: 0, x: 50, y: 50, parent: null}
  ]);

  const addNode = (parentId: number) => {
    if (nodes.length > 6) {
        setNodes([{id: 0, x: 50, y: 50, parent: null}]); // Reset if too many
        return;
    }
    const parent = nodes.find(n => n.id === parentId);
    if (!parent) return;

    // Random position offset
    const angle = Math.random() * Math.PI * 2;
    const distance = 25;
    const newX = Math.max(10, Math.min(90, parent.x + Math.cos(angle) * distance));
    const newY = Math.max(10, Math.min(90, parent.y + Math.sin(angle) * distance));

    setNodes([...nodes, {id: nodes.length, x: newX, y: newY, parent: parentId}]);
  };

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-800">Interactive: IP Remixing</h3>
      <p className="text-sm text-stone-500 mb-6 text-center max-w-md">
        Click a node to "Remix" it. Story Protocol automatically tracks the parent-child relationship and royalty flow on-chain.
      </p>
      
      <div className="relative w-full max-w-md h-72 bg-[#F9F8F4] rounded-lg border border-stone-200 overflow-hidden">
         
         <svg className="absolute inset-0 w-full h-full pointer-events-none">
             {nodes.map(node => {
                 if (node.parent === null) return null;
                 const parent = nodes.find(n => n.id === node.parent);
                 if (!parent) return null;
                 return (
                     <line 
                        key={`line-${node.id}`}
                        x1={`${parent.x}%`} y1={`${parent.y}%`}
                        x2={`${node.x}%`} y2={`${node.y}%`}
                        stroke="#D1D5DB" strokeWidth="2" strokeDasharray="4"
                     />
                 )
             })}
         </svg>

         {nodes.map(node => (
             <motion.button
                key={node.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={() => addNode(node.id)}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex flex-col items-center justify-center shadow-md transition-all hover:scale-110 z-10 ${node.id === 0 ? 'bg-stone-900 text-white border-4 border-stone-200' : 'bg-white text-stone-800 border-2 border-story-red'}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
             >
                {node.id === 0 ? <Box size={16}/> : <Share2 size={14} />}
                <span className="text-[8px] font-bold mt-0.5 uppercase">{node.id === 0 ? 'ORIG' : 'REMIX'}</span>
             </motion.button>
         ))}
      </div>

      <div className="mt-6 flex items-center gap-6 text-xs font-mono text-stone-500">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-stone-900"></div> Root IP</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full border-2 border-story-red bg-white"></div> Derivative</div>
      </div>
    </div>
  );
};

// --- PROTOCOL STACK DIAGRAM ---
export const ProtocolStackDiagram: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setActiveLayer(s => (s + 1) % 3);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const layers = [
      { id: 0, title: "Application Layer", icon: <Box size={20}/>, desc: "Wallets, Marketplaces, AI Tools", color: "bg-stone-100 text-stone-800" },
      { id: 1, title: "Module Layer", icon: <Layers size={20}/>, desc: "Licensing, Royalties, Dispute Resolution", color: "bg-story-red/10 text-story-red border-story-red" },
      { id: 2, title: "Asset Layer", icon: <FileText size={20}/>, desc: "IP Asset Standard (ERC-721 wrapper)", color: "bg-stone-800 text-white" },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-900">Protocol Architecture</h3>
      <p className="text-sm text-stone-600 mb-8 text-center max-w-md">
        The "noun" (Asset) is separated from the "verb" (Module), allowing infinite flexibility.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-sm relative">
          {/* Connecting Line */}
          <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-stone-300 -z-0"></div>

          {layers.map((layer, index) => (
              <motion.div 
                key={layer.id}
                className={`relative z-10 flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${activeLayer === index ? 'scale-105 shadow-md ' + (layer.id === 1 ? 'border-story-red bg-white' : 'border-stone-400 bg-white') : 'scale-100 border-transparent opacity-60 grayscale'}`}
              >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${layer.color}`}>
                      {layer.icon}
                  </div>
                  <div>
                      <div className="font-bold text-sm uppercase tracking-wider text-stone-900">{layer.title}</div>
                      <div className="text-xs text-stone-500">{layer.desc}</div>
                  </div>
                  {activeLayer === index && (
                      <motion.div layoutId="indicator" className="absolute right-4 text-story-red">
                          <ArrowUpRight size={16} />
                      </motion.div>
                  )}
              </motion.div>
          ))}
      </div>
    </div>
  );
};

// --- GROWTH METRIC CHART ---
export const GrowthMetricDiagram: React.FC = () => {
    const [metric, setMetric] = useState<'revenue' | 'assets'>('assets');
    
    return (
        <div className="flex flex-col md:flex-row gap-8 items-center p-8 bg-stone-900 text-stone-100 rounded-xl my-8 border border-stone-800 shadow-lg">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-white">The Remix Economy</h3>
                <p className="text-stone-400 text-sm mb-4 leading-relaxed">
                    Unlike Web2 where remixing is legally risky, Story Protocol encourages it. More remixes = more revenue for the original creator.
                </p>
                <div className="flex gap-2 mt-6">
                    <button 
                        onClick={() => setMetric('assets')} 
                        className={`px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 border ${metric === 'assets' ? 'bg-story-red text-white border-story-red' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                    >
                        IP Assets Registered
                    </button>
                    <button 
                        onClick={() => setMetric('revenue')} 
                        className={`px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 border ${metric === 'revenue' ? 'bg-story-red text-white border-story-red' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                    >
                        Creator Revenue
                    </button>
                </div>
                <div className="mt-6 font-mono text-xs text-stone-500 flex items-center gap-2">
                    <TrendingUp size={14} className="text-story-red" /> 
                    <span>PROJECTED ECOSYSTEM GROWTH</span>
                </div>
            </div>
            
            <div className="relative w-full max-w-xs h-64 bg-stone-800/50 rounded-xl border border-stone-700/50 p-6 flex items-end gap-2 overflow-hidden">
                {/* Chart Bars */}
                {[30, 45, 55, 70, 60, 85, 95, 100].map((val, i) => (
                    <motion.div
                        key={i}
                        className="flex-1 bg-stone-600 rounded-t-sm hover:bg-story-red transition-colors relative group"
                        initial={{ height: 0 }}
                        animate={{ height: `${metric === 'assets' ? val : val * 0.8 + (i*5)}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.05 }}
                    >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {metric === 'assets' ? `${val}k Assets` : `$${val}M`}
                        </div>
                    </motion.div>
                ))}
                
                {/* Trend Line Overlay */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none p-6 overflow-visible">
                    <motion.path 
                        d={metric === 'assets' 
                            ? "M 10 200 C 50 180, 100 150, 150 80 S 250 20, 280 10" 
                            : "M 10 210 C 50 200, 100 180, 150 120 S 250 60, 280 40"}
                        fill="none"
                        stroke="#F05033"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        strokeLinecap="round"
                    />
                 </svg>
            </div>
        </div>
    )
}
