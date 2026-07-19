"use client";

import React, { useState, useMemo } from "react";

// 🌌 Premium Cinematic Space Destinations Data
const DESTINATIONS_DATA = [
  {
    id: 1,
    name: "Neon Kyoto Prime",
    system: "Gliese 581 System",
    type: "Cyberpunk City",
    distance: "20.3 Light Years",
    price: "4.5 CryptoTokens",
    tag: "High Tech",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
    description: "A megacity planet covered in continuous twilight, glowing neon skylines, and flying transit lines. Perfect for cyber-tourism.",
    highlights: ["Artificial Gravity Rings", "Sub-zero Night Clubs", "Quantum Mesh WiFi"]
  },
  {
    id: 2,
    name: "AuraBites Core-Station",
    system: "Kepler-186 Loop",
    type: "Research Station",
    distance: "582 Light Years",
    price: "9.2 CryptoTokens",
    tag: "Zero-G Living",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    description: "A high-end hydroponics orbital ring orbiting a stable red dwarf. Features massive self-sustaining bio-domes and elite dining.",
    highlights: ["Bioluminescent Parks", "Synthetic Sunlight Labs", "Floating Eateries"]
  },
  {
    id: 3,
    name: "Vortex Gas Outpost",
    system: "Sirius B Nexus",
    type: "Mining Station",
    distance: "8.6 Light Years",
    price: "3.1 CryptoTokens",
    tag: "Industrial",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=600&q=80",
    description: "Floating fuel collection grids suspended inside an active blue gas giant. Built for engineers and extreme environment explorers.",
    highlights: ["Plasma Storm Views", "Heavy Radiation Shields", "Mech Rentals"]
  },
  {
    id: 4,
    name: "Elysium Waters",
    system: "TRAPPIST-1e Oceanus",
    type: "Water World",
    distance: "40.7 Light Years",
    price: "7.8 CryptoTokens",
    tag: "Eco-Paradise",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    description: "A global ocean world with zero solid ground. Guests stay in floating high-luxury glass spheres drifting along warm thermal currents.",
    highlights: ["Deep-Sea Submarines", "Coral Glow Diving", "Hyperwave Spa Panels"]
  },
  {
    id: 5,
    name: "Nebula Dust Outskirts",
    system: "Orion Spur Alpha",
    type: "Deep Space Void",
    distance: "1,300 Light Years",
    price: "12.5 CryptoTokens",
    tag: "Isolated",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
    description: "A dark matter observation outpost parked right on the edge of a violent purple stardust nebula. Complete silent isolation.",
    highlights: ["Zero Signal Interruption", "Cosmic Ray Telescope", "Dark Matter Sauna"]
  }
];

export default function SpaceStayCatalog() {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeOverlayDestination, setActiveOverlayDestination] = useState<typeof DESTINATIONS_DATA[0] | null>(null);
  const [bookedDestinations, setBookedDestinations] = useState<number[]>([]);

  const catalogTypes = ["All", "Cyberpunk City", "Research Station", "Mining Station", "Water World", "Deep Space Void"];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS_DATA.filter((dest) => {
      const matchesType = selectedType === "All" || dest.type === selectedType;
      const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            dest.system.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [selectedType, searchQuery]);

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-100 font-sans relative overflow-hidden">
      
      {/* 🔮 Neon Glowing Backdrops */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[130px] pointer-events-none" />

      {/* Modern Glass Navbar */}
      <header className="w-full backdrop-blur-xl bg-[#0d1527]/60 border-b border-slate-800/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              S
            </div>
            <span className="font-black tracking-widest text-sm bg-gradient-to-r from-cyan-400 to-indigo-300 bg-clip-text text-transparent">
              SPACESTAY
            </span>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 px-4 py-1.5 rounded-full text-xs font-mono text-cyan-400 shadow-xl">
            Permits Locked: {bookedDestinations.length}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12 relative z-10">
        
        {/* Hero Typography Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-[11px] font-mono font-bold tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-4 py-1.5 rounded-full uppercase shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            Explore The Galaxy Registry
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Find Your Next Home <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Beyond The Stars.
            </span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-normal max-w-xl mx-auto">
            Book ultra-modern stays, space outposts, and underwater luxury habitats across verified stellar networks.
          </p>
        </div>

        {/* Floating Interactive Filter Hub */}
        <div className="bg-[#0e172c]/80 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl space-y-6 max-w-5xl mx-auto">
          <input 
            type="text" 
            placeholder="Search systems or planetary outposts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-5 py-4 bg-[#070b19]/90 border border-slate-800 focus:border-cyan-500 rounded-xl outline-none text-sm text-slate-200 transition-all placeholder:text-slate-600 shadow-inner"
          />

          <div className="flex flex-wrap gap-2 items-center pt-2">
            {catalogTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`text-xs px-4 py-2 rounded-xl transition-all duration-300 ${
                  selectedType === type 
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:opacity-90" 
                    : "bg-[#070b19] border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Visual Catalog Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((dest) => {
                const isBooked = bookedDestinations.includes(dest.id);
                return (
                  <div 
                    key={dest.id}
                    className="group bg-[#0d1325]/50 border border-slate-800/80 hover:border-slate-700 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
                  >
                    {/* Cinematic Image Frame */}
                    <div className="h-48 w-full relative overflow-hidden bg-slate-900">
                      <img 
                        src={dest.image} 
                        alt={dest.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.85]"
                      />
                      <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-[10px] font-mono font-bold text-cyan-400 border border-slate-800">
                        {dest.type}
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4 text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 tracking-wider block uppercase">{dest.system}</span>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {dest.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-normal leading-relaxed line-clamp-2 pt-1">
                          {dest.description}
                        </p>
                      </div>

                      {/* Specs Row */}
                      <div className="flex items-center justify-between border-t border-slate-800/60 pt-4 text-xs font-mono">
                        <div>
                          <div className="text-[9px] text-slate-500 uppercase">Range</div>
                          <div className="text-slate-300 font-bold">{dest.distance}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-slate-500 uppercase">Rate</div>
                          <div className="text-emerald-400 font-bold">{dest.price}</div>
                        </div>
                      </div>

                      {/* View Specs Trigger */}
                      <button
                        onClick={() => setActiveOverlayDestination(dest)}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs tracking-wide transition-all ${
                          isBooked 
                            ? "bg-slate-800 text-slate-400 border border-slate-700" 
                            : "bg-slate-900 border border-slate-800 text-white hover:bg-white hover:text-slate-950"
                        }`}
                      >
                        {isBooked ? "Permit Active ✓" : "Explore Logistics"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-900/10 border border-slate-800/60 rounded-2xl space-y-3">
              <span className="text-4xl">🛰️</span>
              <h3 className="font-mono text-sm text-slate-500 font-bold">GRID QUERIES EMPTY</h3>
              <p className="text-xs text-slate-600">No planetary hubs match the filter criteria.</p>
            </div>
          )}
        </div>

      </main>

      {/* Cinematic Detail Overlay Modal */}
      {activeOverlayDestination && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#0d1325] border border-slate-800 rounded-2xl overflow-hidden max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            
            <button 
              onClick={() => setActiveOverlayDestination(null)}
              className="absolute right-4 top-4 z-10 bg-slate-950/60 text-slate-400 hover:text-white px-2.5 py-1 rounded-md text-[10px] font-mono border border-slate-800"
            >
              CLOSE
            </button>

            <div className="h-44 w-full bg-slate-900 relative">
              <img 
                src={activeOverlayDestination.image} 
                alt={activeOverlayDestination.name} 
                className="w-full h-full object-cover brightness-[0.75]"
              />
              <div className="absolute bottom-4 left-4 text-left">
                <span className="text-[9px] font-mono text-cyan-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800 uppercase font-bold">{activeOverlayDestination.system}</span>
                <h3 className="text-2xl font-black text-white tracking-wide mt-1">{activeOverlayDestination.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-6 text-left">
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{activeOverlayDestination.description}</p>

              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Environment Modules</span>
                <div className="grid grid-cols-1 gap-2">
                  {activeOverlayDestination.highlights.map((highlight, index) => (
                    <div key={index} className="text-xs font-mono text-slate-300 bg-[#070b19] border border-slate-800 px-3 py-2 rounded-xl flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> {highlight}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                {bookedDestinations.includes(activeOverlayDestination.id) ? (
                  <div className="w-full text-center py-3.5 rounded-xl bg-emerald-950/30 text-emerald-400 font-mono font-bold text-xs border border-emerald-900/40">
                    ✓ TRAVEL PERMIT ISSUED
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setBookedDestinations((prev) => [...prev, activeOverlayDestination.id]);
                      setActiveOverlayDestination(null);
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold text-xs tracking-wider shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:opacity-95"
                  >
                    Lock In Destination ({activeOverlayDestination.price})
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}