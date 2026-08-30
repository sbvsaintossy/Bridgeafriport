import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  Layers, 
  MapPin, 
  Compass, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  Activity, 
  Sparkles,
  Info,
  Maximize2
} from 'lucide-react';
import { ORIGIN_REGIONS, AFRICAN_MARKETS, GLOBAL_CONNECTIONS } from '../data/tradeNetworkData';
import { AfricanMarket, OriginRegion, TradeConnection } from '../types';

interface GlobalTradeMapProps {
  onSelectMarket?: (market: AfricanMarket) => void;
  onExploreServices?: () => void;
  compact?: boolean;
}

export const GlobalTradeMap: React.FC<GlobalTradeMapProps> = ({ 
  onSelectMarket, 
  onExploreServices,
  compact = false 
}) => {
  const [activeOrigin, setActiveOrigin] = useState<string>('all');
  const [selectedHub, setSelectedHub] = useState<AfricanMarket | null>(AFRICAN_MARKETS[0]);
  const [activeConnection, setActiveConnection] = useState<TradeConnection | null>(null);
  const [animationTick, setAnimationTick] = useState(0);
  const [viewMode, setViewMode] = useState<'flows' | 'hubs' | 'afcfta'>('flows');

  // Animation cycle for trade particle flow
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationTick((prev) => (prev + 1) % 100);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const filteredConnections = activeOrigin === 'all' 
    ? GLOBAL_CONNECTIONS 
    : GLOBAL_CONNECTIONS.filter(
        c => c.originContinent.toLowerCase().replace(/\s+/g, '_') === activeOrigin
      );

  // Helper to calculate SVG bezier curve control point for dramatic arching trade lanes
  const createCurvedPath = (from: [number, number], to: [number, number]) => {
    const [x1, y1] = from;
    const [x2, y2] = to;
    const dx = x2 - x1;
    const dy = y2 - y1;
    // Arch upward or downward depending on direction to look like great-circle aeronautic/maritime lanes
    const arcHeight = Math.min(100, Math.max(40, Math.sqrt(dx * dx + dy * dy) * 0.15));
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 - arcHeight;
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  };

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden bg-[#060A12] border border-amber-500/25 shadow-[0_20px_60px_rgba(0,0,0,0.8)] ${compact ? 'p-4' : 'p-6 lg:p-8'}`}>
      {/* Background Architectural Grid & Radial Glow */}
      <div className="absolute inset-0 gold-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-radial from-amber-500/10 via-amber-900/5 to-transparent blur-3xl pointer-events-none" />
      
      {/* Top Header & Interactive Region Controls */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-amber-500/15">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono-telemetry uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>GLOBAL INTER-CONTINENTAL COMMODITY & GOODS CORRIDORS</span>
          </div>
          <h3 className="text-xl lg:text-2xl font-serif font-bold text-white tracking-wide">
            Africa as the Global Commercial Destination
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Connecting Asia, Europe, North America, South America, Middle East & Oceania directly into verified African distribution channels.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center space-x-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setViewMode('flows')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === 'flows' 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Global Trade Inbound
          </button>
          <button
            onClick={() => setViewMode('hubs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === 'hubs' 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            6 Core African Hubs
          </button>
          <button
            onClick={() => setViewMode('afcfta')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === 'afcfta' 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            AfCFTA Trade Matrix
          </button>
        </div>
      </div>

      {/* Origin Continent Filter Pill Matrix */}
      <div className="relative z-10 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-mono-telemetry text-slate-400 uppercase whitespace-nowrap pl-1">
          FILTER ORIGIN:
        </span>
        <button
          onClick={() => setActiveOrigin('all')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            activeOrigin === 'all'
              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_12px_rgba(212,175,55,0.4)]'
              : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-amber-500/40 hover:text-slate-200'
          }`}
        >
          All Continents (Global)
        </button>
        {ORIGIN_REGIONS.map((region) => (
          <button
            key={region.id}
            onClick={() => setActiveOrigin(region.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
              activeOrigin === region.id
                ? 'bg-amber-400 text-black shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-amber-500/40 hover:text-slate-200'
            }`}
          >
            <span>{region.name}</span>
            <span className="text-[10px] opacity-75 font-mono-telemetry">[{region.code}]</span>
          </button>
        ))}
      </div>

      {/* Main SVG Interactive Map Canvas */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] min-h-[380px] lg:min-h-[460px] my-3 rounded-xl bg-[#04070D] border border-slate-800/80 overflow-hidden">
        {/* World Map Vector Silhouette Representation */}
        <svg 
          viewBox="0 0 1000 500" 
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="tradeArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#E5C07B" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="activeArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#FCD34D" stopOpacity="1" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
            </linearGradient>

            <radialGradient id="africaCentralGlow" cx="48%" cy="58%" r="35%">
              <stop offset="0%" stopColor="rgba(212, 175, 55, 0.25)" />
              <stop offset="50%" stopColor="rgba(16, 185, 129, 0.12)" />
              <stop offset="100%" stopColor="rgba(5, 8, 14, 0)" />
            </radialGradient>

            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Africa Focus Halo */}
          <rect x="0" y="0" width="1000" height="500" fill="url(#africaCentralGlow)" />

          {/* Coordinate Grid Lines */}
          <g opacity="0.15" stroke="#64748B" strokeWidth="0.5" strokeDasharray="3 3">
            <line x1="0" y1="125" x2="1000" y2="125" />
            <line x1="0" y1="250" x2="1000" y2="250" />
            <line x1="0" y1="375" x2="1000" y2="375" />
            <line x1="250" y1="0" x2="250" y2="500" />
            <line x1="500" y1="0" x2="500" y2="500" />
            <line x1="750" y1="0" x2="750" y2="500" />
          </g>

          {/* Simplified Continental Geographic Landmass Polygons */}
          {/* North America */}
          <path
            d="M 120 100 Q 200 80 260 120 T 320 200 Q 280 260 210 270 T 150 220 Q 90 160 120 100 Z"
            fill="#121B2B"
            stroke="#1E293B"
            strokeWidth="1"
            className="transition-colors hover:fill-[#1E293B]"
          />
          {/* South America */}
          <path
            d="M 270 300 Q 340 310 350 360 T 320 460 Q 280 470 260 410 T 250 340 Z"
            fill="#121B2B"
            stroke="#1E293B"
            strokeWidth="1"
            className="transition-colors hover:fill-[#1E293B]"
          />
          {/* Europe */}
          <path
            d="M 450 110 Q 520 90 550 130 T 560 190 Q 500 210 460 190 T 440 140 Z"
            fill="#141E30"
            stroke="#223249"
            strokeWidth="1"
            className="transition-colors hover:fill-[#1E2C44]"
          />
          {/* Asia */}
          <path
            d="M 570 120 Q 750 90 850 140 T 920 250 Q 820 320 740 320 T 630 240 Q 570 190 570 120 Z"
            fill="#121B2B"
            stroke="#1E293B"
            strokeWidth="1"
            className="transition-colors hover:fill-[#1E293B]"
          />
          {/* Oceania */}
          <path
            d="M 820 370 Q 910 360 930 410 T 870 470 Q 810 460 800 410 Z"
            fill="#121B2B"
            stroke="#1E293B"
            strokeWidth="1"
            className="transition-colors hover:fill-[#1E293B]"
          />
          {/* Middle East */}
          <path
            d="M 570 210 Q 640 200 660 250 T 610 290 Q 570 270 560 230 Z"
            fill="#141E30"
            stroke="#223249"
            strokeWidth="1"
          />

          {/* Central African Landmass — Highlighted in Rich Obsidian & Gold Contour */}
          <path
            d="M 430 220 Q 550 200 580 250 T 560 380 Q 530 470 490 480 T 410 380 Q 360 300 430 220 Z"
            fill="#0F1F18"
            stroke="#D4AF37"
            strokeWidth="1.75"
            filter="url(#glowEffect)"
            className="cursor-pointer"
          />
          {/* West Africa Region Accentuation */}
          <path
            d="M 370 280 Q 480 270 490 330 T 430 350 Q 370 340 370 280 Z"
            fill="rgba(212, 175, 55, 0.2)"
            stroke="#E5C07B"
            strokeWidth="1.2"
            strokeDasharray="4 2"
          />

          {/* Geodesic Trade Arc Lanes */}
          {filteredConnections.map((conn) => {
            const isHovered = activeConnection?.id === conn.id;
            const pathData = createCurvedPath(conn.fromCoords, conn.toCoords);
            
            // Calculate a moving particle along the path using parametric interpolation
            const progress = (animationTick / 100);
            const [x1, y1] = conn.fromCoords;
            const [x2, y2] = conn.toCoords;
            const dx = x2 - x1;
            const dy = y2 - y1;
            const arcHeight = Math.min(100, Math.max(40, Math.sqrt(dx * dx + dy * dy) * 0.15));
            const cx = (x1 + x2) / 2;
            const cy = (y1 + y2) / 2 - arcHeight;
            
            // Quadratic Bezier Formula: B(t) = (1-t)^2*P0 + 2(1-t)t*P1 + t^2*P2
            const t = progress;
            const px = Math.pow(1 - t, 2) * x1 + 2 * (1 - t) * t * cx + Math.pow(t, 2) * x2;
            const py = Math.pow(1 - t, 2) * y1 + 2 * (1 - t) * t * cy + Math.pow(t, 2) * y2;

            return (
              <g 
                key={conn.id} 
                className="cursor-pointer group"
                onMouseEnter={() => setActiveConnection(conn)}
                onMouseLeave={() => setActiveConnection(null)}
              >
                {/* Background thicker hit target */}
                <path
                  d={pathData}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="18"
                />
                
                {/* Visual Trade Arc */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={isHovered ? "url(#activeArcGrad)" : "url(#tradeArcGrad)"}
                  strokeWidth={isHovered ? "2.5" : "1.25"}
                  strokeDasharray={isHovered ? "none" : "6 4"}
                  className="transition-all duration-300"
                />

                {/* Animated Pulsing Trade Particle */}
                <circle
                  cx={px}
                  cy={py}
                  r={isHovered ? 4.5 : 3}
                  fill="#FCD34D"
                  filter="url(#glowEffect)"
                />
                <circle
                  cx={px}
                  cy={py}
                  r={isHovered ? 8 : 6}
                  fill="rgba(212, 175, 55, 0.4)"
                  className="animate-ping"
                />
              </g>
            );
          })}

          {/* Origin Region Anchor Nodes */}
          {ORIGIN_REGIONS.map((origin) => {
            const [ox, oy] = origin.coordinates;
            const isSelected = activeOrigin === origin.id;
            return (
              <g 
                key={origin.id} 
                className="cursor-pointer"
                onClick={() => setActiveOrigin(origin.id)}
              >
                <circle
                  cx={ox}
                  cy={oy}
                  r="14"
                  fill="rgba(148, 163, 184, 0.1)"
                  stroke={isSelected ? "#F59E0B" : "#475569"}
                  strokeWidth="1"
                />
                <circle
                  cx={ox}
                  cy={oy}
                  r={isSelected ? "5" : "3.5"}
                  fill={isSelected ? "#F59E0B" : "#94A3B8"}
                />
                <text
                  x={ox}
                  y={oy - 12}
                  textAnchor="middle"
                  fill={isSelected ? "#FCD34D" : "#CBD5E1"}
                  fontSize="11"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={isSelected ? "bold" : "normal"}
                  letterSpacing="1"
                >
                  {origin.name.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* African Destination Hub Nodes */}
          {AFRICAN_MARKETS.map((market) => {
            const [mx, my] = market.coordinates;
            const isSelected = selectedHub?.id === market.id;
            const isCore = market.status === 'Active Core';

            return (
              <g 
                key={market.id} 
                className="cursor-pointer"
                onClick={() => {
                  setSelectedHub(market);
                  if (onSelectMarket) onSelectMarket(market);
                }}
              >
                {/* Outer pulsing ring */}
                <circle
                  cx={mx}
                  cy={my}
                  r={isCore ? "16" : "12"}
                  fill={isCore ? "rgba(212, 175, 55, 0.15)" : "rgba(16, 185, 129, 0.1)"}
                  className="animate-pulse"
                />
                
                {/* Center Node Pin */}
                <circle
                  cx={mx}
                  cy={my}
                  r={isSelected ? "6" : isCore ? "4.5" : "3.5"}
                  fill={isSelected ? "#10B981" : isCore ? "#D4AF37" : "#059669"}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  filter="url(#glowEffect)"
                />

                {/* Hub Label */}
                <text
                  x={mx + 8}
                  y={my + 4}
                  fill={isSelected ? "#34D399" : isCore ? "#FDE68A" : "#94A3B8"}
                  fontSize={isCore ? "10" : "8.5"}
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  fontWeight="600"
                >
                  {market.name} {isCore && '★'}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Active Connection Telemetry Card */}
        {activeConnection && (
          <div className="absolute top-4 left-4 z-20 p-3 rounded-xl bg-[#090F1B]/95 border border-amber-500/40 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-xs">
            <div className="flex items-center space-x-2 text-amber-400 font-mono-telemetry text-[10px] uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE TRADE CORRIDOR: {activeConnection.originContinent} → {activeConnection.destinationCountry}</span>
            </div>
            <div className="text-white font-bold text-sm mt-1">
              {activeConnection.originCity} ➔ {activeConnection.destinationCity}
            </div>
            <div className="text-slate-300 text-[11px] mt-0.5">
              Sector: <span className="text-amber-200 font-medium">{activeConnection.sector}</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
              <span>Pipeline Volume: <strong className="text-emerald-400">{activeConnection.volume}</strong></span>
              <span className="text-amber-400 font-mono-telemetry">{activeConnection.status}</span>
            </div>
          </div>
        )}

        {/* Bottom Left Legend */}
        <div className="absolute bottom-3 left-4 z-20 flex flex-wrap items-center gap-4 bg-[#05080E]/90 px-3.5 py-2 rounded-xl border border-slate-800 text-[11px] text-slate-300 font-mono-telemetry backdrop-blur-md">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
            <span>Active Core African Hubs (6)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span>Pan-African Expansion Nodes</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <span>Global Origin Nodes (6 Continents)</span>
          </div>
        </div>
      </div>

      {/* Selected Market Hub Deep-Dive Telemetry Panel */}
      {selectedHub && (
        <div className="relative z-10 mt-4 p-5 rounded-xl bg-gradient-to-r from-[#0C1322] via-[#090E1A] to-[#080C16] border border-amber-500/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Country Identity & Overview */}
            <div className="max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{selectedHub.flag}</span>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-lg font-serif font-bold text-white tracking-wide">
                      {selectedHub.name}
                    </h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                      selectedHub.status === 'Active Core' 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      {selectedHub.status}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    Commercial Epicenter: <strong className="text-slate-200">{selectedHub.commercialHub}</strong> | Capital: {selectedHub.capital}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                {selectedHub.overview}
              </p>

              {/* Priority Demand Sectors */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <span className="text-[11px] text-amber-400 font-mono-telemetry uppercase mr-1">
                  HIGH-DEMAND SECTORS:
                </span>
                {selectedHub.prioritySectors.map((sector, idx) => (
                  <span 
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Hub Metrics & Key Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:border-l lg:border-slate-800 lg:pl-6">
              <div className="grid grid-cols-2 gap-3 min-w-[200px]">
                <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800">
                  <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase">CONSUMER MARKET</div>
                  <div className="text-sm font-bold text-white mt-0.5">{selectedHub.population}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800">
                  <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase">PARTNER NETWORK</div>
                  <div className="text-sm font-bold text-amber-300 mt-0.5">{selectedHub.distributorNetworkCount.split(' ')[0]}</div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => onSelectMarket && onSelectMarket(selectedHub)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer whitespace-nowrap"
                >
                  <span>View Full Country Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {onExploreServices && (
                  <button
                    onClick={onExploreServices}
                    className="px-4 py-2 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-colors flex items-center justify-center space-x-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Match Services to {selectedHub.name}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
