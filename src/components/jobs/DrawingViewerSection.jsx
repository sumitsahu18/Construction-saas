import React, { useState, useRef, useEffect } from 'react';
import { 
    ZoomIn, ZoomOut, RotateCcw, MapPin, Pencil, 
    ArrowUpRight, Type, ChevronDown, Check, Layers, AlertCircle, Info, Maximize2
} from 'lucide-react';

const DRAWING_OPTIONS = [
    { id: 'A2.1', name: 'A2.1 – Partition Plan', rev: 'Rev 3', type: 'Architectural' },
    { id: 'A1.0', name: 'A1.0 – Architectural Floor Plan', rev: 'Rev 2', type: 'Architectural' },
    { id: 'M1.0', name: 'M1.0 – Mechanical & Plumbing Plan', rev: 'Rev 1', type: 'Engineering' },
    { id: 'E1.0', name: 'E1.0 – Electrical & Lighting Plan', rev: 'Rev 2', type: 'Engineering' },
];

const DrawingViewerSection = ({
    selectedDrawing = 'A2.1',
    onSelectDrawing,
    selectedPin = 12,
    onSelectPin,
    highlightArea = true
}) => {
    const [zoom, setZoom] = useState(100);
    const [activeTool, setActiveTool] = useState('pin'); // 'pin', 'pen', 'arrow', 'text'
    const [penLines, setPenLines] = useState([]);
    const [isDrawingPen, setIsDrawingPen] = useState(false);
    const [customAnnotations, setCustomAnnotations] = useState([]);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const [isPanning, setIsPanning] = useState(false);
    const panStartRef = useRef({ x: 0, y: 0 });
    const containerRef = useRef(null);

    const activeDrawingObj = DRAWING_OPTIONS.find(d => d.id === selectedDrawing) || DRAWING_OPTIONS[0];

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 20, 220));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 20, 60));
    const handleZoomReset = () => {
        setZoom(100);
        setPanOffset({ x: 0, y: 0 });
    };

    // Pin definitions for A2.1 Partition Plan
    const pinsA21 = [
        { 
            id: 12, 
            x: 520, 
            y: 280, 
            label: '12', 
            status: 'blocked', 
            title: 'Shampoo Wall Conflict',
            area: { x: 450, y: 230, width: 140, height: 110, label: 'Shampoo Wall - 3" Shift Zone' }
        },
        { 
            id: 8, 
            x: 260, 
            y: 190, 
            label: '8', 
            status: 'ready', 
            title: 'Mirror Backing Required',
            area: { x: 210, y: 150, width: 100, height: 80, label: 'Styling Bay 1-4 Backing' }
        },
        { 
            id: 5, 
            x: 710, 
            y: 160, 
            label: '5', 
            status: 'inspection', 
            title: 'Main Plumbing Riser',
            area: { x: 670, y: 120, width: 90, height: 80, label: 'Plumbing Stack Chase' }
        },
        { 
            id: 15, 
            x: 350, 
            y: 340, 
            label: '15', 
            status: 'progress', 
            title: 'Island Electrical Drop',
            area: { x: 300, y: 310, width: 110, height: 70, label: 'Central Styling Island' }
        }
    ];

    // Pins for other drawings
    const pinsOther = {
        'A1.0': [
            { id: 2, x: 180, y: 440, label: '2', status: 'ready', title: 'Main Storefront Entryway Threshold' },
            { id: 8, x: 260, y: 190, label: '8', status: 'ready', title: 'Mirror Backing Wall' }
        ],
        'M1.0': [
            { id: 5, x: 710, y: 160, label: '5', status: 'inspection', title: 'Wastewater Main Riser 4"' },
            { id: 12, x: 520, y: 280, label: '12', status: 'blocked', title: 'Shampoo Basin Rough-In Conflict' }
        ],
        'E1.0': [
            { id: 15, x: 350, y: 340, label: '15', status: 'progress', title: 'Floor Box Circuit Feed' },
            { id: 18, x: 540, y: 150, label: '18', status: 'ready', title: 'Recessed LED Downlight Array' }
        ]
    };

    const currentPins = selectedDrawing === 'A2.1' ? pinsA21 : (pinsOther[selectedDrawing] || []);
    const activePinObj = currentPins.find(p => p.id === selectedPin);

    // Pan interaction
    const handleMouseDown = (e) => {
        if (activeTool === 'pen') {
            setIsDrawingPen(true);
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = (e.clientX - rect.left - panOffset.x) / (zoom / 100);
                const y = (e.clientY - rect.top - panOffset.y) / (zoom / 100);
                setPenLines(prev => [...prev, [{ x, y }]]);
            }
            return;
        }

        if (e.button === 0 && (zoom > 100 || e.shiftKey)) {
            setIsPanning(true);
            panStartRef.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
        }
    };

    const handleMouseMove = (e) => {
        if (isDrawingPen && activeTool === 'pen') {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = (e.clientX - rect.left - panOffset.x) / (zoom / 100);
                const y = (e.clientY - rect.top - panOffset.y) / (zoom / 100);
                setPenLines(prev => {
                    const next = [...prev];
                    const currentLine = next[next.length - 1];
                    if (currentLine) {
                        currentLine.push({ x, y });
                    }
                    return next;
                });
            }
            return;
        }

        if (isPanning) {
            setPanOffset({
                x: e.clientX - panStartRef.current.x,
                y: e.clientY - panStartRef.current.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsPanning(false);
        setIsDrawingPen(false);
    };

    const handleCanvasClick = (e) => {
        if (activeTool === 'pin') {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const clickX = (e.clientX - rect.left - panOffset.x) / (zoom / 100);
                const clickY = (e.clientY - rect.top - panOffset.y) / (zoom / 100);
                // If clicked near an existing pin, select it
                const clickedExisting = currentPins.find(p => Math.hypot(p.x - clickX, p.y - clickY) < 25);
                if (clickedExisting) {
                    onSelectPin(clickedExisting.id);
                }
            }
        }
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
            {/* Top Toolbar */}
            <div className="p-3.5 md:p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-white">
                {/* Drawing Selector Dropdown & Rev */}
                <div className="flex items-center gap-2.5 flex-wrap">
                    <div className="relative">
                        <select
                            value={selectedDrawing}
                            onChange={(e) => onSelectDrawing(e.target.value)}
                            className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 font-black text-xs md:text-sm text-slate-800 py-2 pl-3.5 pr-8 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#064e3b] transition-all shadow-2xs"
                        >
                            {DRAWING_OPTIONS.map((drawing) => (
                                <option key={drawing.id} value={drawing.id}>
                                    {drawing.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>

                    {/* Revision Indicator */}
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {activeDrawingObj.rev}
                    </span>

                    <span className="hidden sm:inline-block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        {activeDrawingObj.type}
                    </span>
                </div>

                {/* Drawing Annotation Tools & Zoom Controls */}
                <div className="flex items-center gap-2 flex-wrap">
                    {/* Tool Buttons */}
                    <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200/80 gap-1">
                        <button
                            onClick={() => setActiveTool('pin')}
                            title="Place Pin"
                            className={`p-1.5 md:px-2.5 md:py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTool === 'pin'
                                    ? 'bg-[#064e3b] text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                            }`}
                        >
                            <MapPin size={14} />
                            <span className="hidden md:inline">Pin</span>
                        </button>
                        <button
                            onClick={() => setActiveTool('pen')}
                            title="Pen Annotation"
                            className={`p-1.5 md:px-2.5 md:py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTool === 'pen'
                                    ? 'bg-[#064e3b] text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                            }`}
                        >
                            <Pencil size={14} />
                            <span className="hidden md:inline">Pen</span>
                        </button>
                        <button
                            onClick={() => setActiveTool('arrow')}
                            title="Arrow Callout"
                            className={`p-1.5 md:px-2.5 md:py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTool === 'arrow'
                                    ? 'bg-[#064e3b] text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                            }`}
                        >
                            <ArrowUpRight size={14} />
                            <span className="hidden md:inline">Arrow</span>
                        </button>
                        <button
                            onClick={() => setActiveTool('text')}
                            title="Text Note"
                            className={`p-1.5 md:px-2.5 md:py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTool === 'text'
                                    ? 'bg-[#064e3b] text-white shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                            }`}
                        >
                            <Type size={14} />
                            <span className="hidden md:inline">Text</span>
                        </button>
                    </div>

                    {/* Zoom / Pan Controls */}
                    <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200/80 gap-1">
                        <button
                            onClick={handleZoomOut}
                            title="Zoom Out"
                            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
                        >
                            <ZoomOut size={14} />
                        </button>
                        <span className="text-[11px] font-mono font-bold text-slate-700 px-1.5 min-w-[3rem] text-center">
                            {zoom}%
                        </span>
                        <button
                            onClick={handleZoomIn}
                            title="Zoom In"
                            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
                        >
                            <ZoomIn size={14} />
                        </button>
                        <button
                            onClick={handleZoomReset}
                            title="Reset Zoom & Center"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-all"
                        >
                            <RotateCcw size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Drawing Canvas Container */}
            <div 
                ref={containerRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onClick={handleCanvasClick}
                className="relative flex-1 min-h-[460px] md:min-h-[520px] bg-slate-100/70 overflow-hidden cursor-crosshair select-none flex items-center justify-center p-2"
            >
                {/* CAD Grid Background pattern */}
                <div 
                    className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                        backgroundSize: '24px 24px'
                    }}
                />

                {/* Drawing Paper Sheet with SVG CAD Blueprint */}
                <div 
                    className="relative bg-white shadow-md border border-slate-300 rounded-sm transition-transform duration-100 ease-out origin-center"
                    style={{
                        width: '840px',
                        height: '520px',
                        transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom / 100})`,
                    }}
                >
                    {/* SVG Blueprint Content */}
                    <svg 
                        viewBox="0 0 840 520" 
                        className="w-full h-full"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Title Block Header / Drawing border */}
                        <rect x="15" y="15" width="810" height="490" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                        <rect x="25" y="25" width="790" height="470" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

                        {/* Coordinate Grid Labels */}
                        <g className="text-[10px] font-mono fill-slate-400 font-bold">
                            <text x="35" y="45">GRID A</text>
                            <text x="35" y="260">GRID B</text>
                            <text x="35" y="475">GRID C</text>
                            <text x="180" y="40">LINE 1</text>
                            <text x="480" y="40">LINE 2</text>
                            <text x="740" y="40">LINE 3</text>
                        </g>

                        {/* Outer Building Structural Shell */}
                        <rect x="80" y="60" width="700" height="410" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
                        
                        {/* Storefront Glazing & Entrance Door */}
                        <line x1="80" y1="470" x2="260" y2="470" stroke="#0284c7" strokeWidth="4" />
                        <text x="110" y="462" className="text-[9px] font-bold fill-sky-600">STOREFRONT GLAZING</text>
                        <path d="M 260 470 A 50 50 0 0 1 310 470" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
                        <line x1="260" y1="470" x2="260" y2="425" stroke="#0f172a" strokeWidth="2.5" />
                        <text x="270" y="455" className="text-[8px] font-bold fill-slate-500">MAIN ENTRY</text>

                        {/* Room Layout & Partitions */}
                        {/* Reception / Waiting Area */}
                        <rect x="100" y="320" width="180" height="130" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4" />
                        <text x="130" y="375" className="text-[11px] font-black fill-slate-700 tracking-wider">RECEPTION / LOUNGE</text>
                        <rect x="120" y="335" width="100" height="25" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
                        <text x="135" y="352" className="text-[9px] font-bold fill-slate-600">FRONT DESK</text>

                        {/* Styling Station Bay 1-6 */}
                        <g>
                            <rect x="100" y="80" width="340" height="200" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                            <text x="160" y="105" className="text-[11px] font-black fill-slate-700 tracking-wider">STYLING STATIONS (1 - 6)</text>
                            
                            {/* Styling Mirrors & Chairs on North Wall */}
                            {[130, 200, 270, 340].map((mx, idx) => (
                                <g key={idx}>
                                    <rect x={mx} y="82" width="45" height="6" fill="#0284c7" />
                                    <circle cx={mx + 22} cy="115" r="14" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
                                    <text x={mx + 17} y="119" className="text-[8px] font-bold fill-slate-600">{idx + 1}</text>
                                </g>
                            ))}

                            {/* Backing Wall Line for Pin 8 */}
                            <line x1="120" y1="88" x2="390" y2="88" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,2" />
                            <text x="210" y="145" className="text-[9px] font-bold fill-blue-600">3/4" PLYWOOD MIRROR BACKING</text>
                        </g>

                        {/* CENTRAL SHAMPOO AREA & PARTITION WALL (Focus of Pin 12) */}
                        <g id="shampoo-area">
                            {/* Shampoo Room Zone */}
                            <rect x="460" y="190" width="180" height="180" fill="#fefce8" stroke="#facc15" strokeWidth="1.5" strokeDasharray="4,4" />
                            <text x="495" y="215" className="text-[11px] font-black fill-amber-900 tracking-wider">SHAMPOO AREA</text>

                            {/* Shampoo Basin Bowls */}
                            <ellipse cx="500" cy="310" rx="18" ry="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
                            <ellipse cx="550" cy="310" rx="18" ry="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
                            <ellipse cx="600" cy="310" rx="18" ry="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />

                            {/* THE SHAMPOO PARTITION WALL (Grid B2-B3) */}
                            {/* Main partition wall stud line */}
                            <rect x="460" y="270" width="170" height="12" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
                            <text x="485" y="262" className="text-[9px] font-black fill-slate-800 tracking-tight">3-5/8" STUD PARTITION</text>

                            {/* Plumbing stack chase / clash pipe */}
                            <circle cx="530" cy="276" r="6" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
                            <line x1="530" y1="260" x2="530" y2="295" stroke="#dc2626" strokeWidth="2" strokeDasharray="2,2" />
                            <text x="540" y="270" className="text-[8px] font-bold fill-red-600">4" WASTE STACK</text>

                            {/* HIGHLIGHTED CONFLICT AREA FOR PIN #12 */}
                            {(selectedPin === 12 || highlightArea) && (
                                <g className="transition-all animate-pulse duration-700">
                                    <rect 
                                        x="455" 
                                        y="235" 
                                        width="165" 
                                        height="90" 
                                        fill="rgba(249, 115, 22, 0.12)" 
                                        stroke="#ea580c" 
                                        strokeWidth="2.5" 
                                        strokeDasharray="6,4" 
                                        rx="8" 
                                    />
                                    {/* Dimension Arrow 3" Shift */}
                                    <line x1="470" y1="248" x2="470" y2="268" stroke="#ea580c" strokeWidth="2" markerEnd="url(#arrow-orange)" />
                                    <text x="480" y="252" className="text-[9px] font-black fill-orange-700">
                                        CONFLICT ZONE: 3" SHIFT REQUIRED
                                    </text>
                                </g>
                            )}
                        </g>

                        {/* Restroom & Mechanical Utility Space */}
                        <g>
                            <rect x="660" y="80" width="120" height="200" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
                            <text x="680" y="105" className="text-[10px] font-black fill-slate-700">RESTROOM</text>
                            
                            {/* Toilet / ADA fixture */}
                            <circle cx="720" cy="140" r="12" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
                            <rect x="712" y="120" width="16" height="10" fill="#cbd5e1" stroke="#64748b" />
                            
                            {/* Mechanical Room */}
                            <line x1="660" y1="180" x2="780" y2="180" stroke="#64748b" strokeWidth="2" />
                            <text x="675" y="210" className="text-[9px] font-black fill-slate-700">MECH / ELEC</text>
                            <rect x="735" y="195" width="35" height="50" fill="#e2e8f0" stroke="#475569" strokeWidth="1" />
                            <text x="742" y="225" className="text-[8px] font-bold fill-slate-600">PANEL</text>
                        </g>

                        {/* Custom Pen Strokes */}
                        {penLines.map((line, idx) => {
                            if (line.length < 2) return null;
                            const d = line.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '');
                            return <path key={idx} d={d} fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />;
                        })}

                        {/* DRAWING PINS ON THE CANVAS */}
                        {currentPins.map((pin) => {
                            const isSelected = selectedPin === pin.id;
                            const isBlocked = pin.status === 'blocked';

                            return (
                                <g 
                                    key={pin.id} 
                                    transform={`translate(${pin.x}, ${pin.y})`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectPin(pin.id);
                                    }}
                                    className="cursor-pointer group"
                                >
                                    {/* Selection Glow Ring */}
                                    {isSelected && (
                                        <circle 
                                            cx="0" 
                                            cy="-16" 
                                            r="24" 
                                            fill={isBlocked ? "rgba(249, 115, 22, 0.25)" : "rgba(34, 197, 94, 0.25)"} 
                                            stroke={isBlocked ? "#ea580c" : "#16a34a"}
                                            strokeWidth="2"
                                            strokeDasharray="4,2"
                                            className="animate-spin"
                                            style={{ animationDuration: '6s' }}
                                        />
                                    )}

                                    {/* Pin Needle Anchor */}
                                    <line x1="0" y1="0" x2="0" y2="-12" stroke="#0f172a" strokeWidth="2" />
                                    <circle cx="0" cy="0" r="3" fill="#0f172a" />

                                    {/* Pin Head Badge */}
                                    <g transform="translate(0, -18)">
                                        <rect 
                                            x="-16" 
                                            y="-14" 
                                            width="32" 
                                            height="22" 
                                            rx="11" 
                                            fill={isBlocked ? "#ea580c" : isSelected ? "#064e3b" : "#1e293b"} 
                                            stroke="#ffffff" 
                                            strokeWidth="2" 
                                            className="transition-transform group-hover:scale-110 shadow-lg"
                                        />
                                        <text 
                                            x="0" 
                                            y="1" 
                                            textAnchor="middle" 
                                            dominantBaseline="middle" 
                                            className="text-[10px] font-black fill-white pointer-events-none select-none tracking-tight"
                                        >
                                            {pin.label}
                                        </text>
                                    </g>

                                    {/* Hover / Selected Label Tooltip */}
                                    {isSelected && (
                                        <g transform="translate(0, -42)" className="pointer-events-none select-none">
                                            <rect 
                                                x="-75" 
                                                y="-10" 
                                                width="150" 
                                                height="20" 
                                                rx="6" 
                                                fill="#0f172a" 
                                                opacity="0.92" 
                                            />
                                            <text 
                                                x="0" 
                                                y="3" 
                                                textAnchor="middle" 
                                                className="text-[9px] font-black fill-white tracking-wide"
                                            >
                                                {isBlocked ? `⚠️ BLOCKED #${pin.id}: Shampoo Wall` : `PIN #${pin.id}: ${pin.title}`}
                                            </text>
                                        </g>
                                    )}
                                </g>
                            );
                        })}

                        {/* Title block at bottom right */}
                        <g transform="translate(560, 435)">
                            <rect x="0" y="0" width="220" height="45" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
                            <text x="10" y="16" className="text-[10px] font-black fill-slate-900">SOUL HAIR SALON – INTERIOR FIT-OUT</text>
                            <text x="10" y="28" className="text-[8px] font-bold fill-slate-500">PLAN: {activeDrawingObj.name}</text>
                            <text x="10" y="38" className="text-[8px] font-mono font-bold fill-emerald-800">{activeDrawingObj.rev} • SCALE: 1/4" = 1'-0"</text>
                        </g>
                    </svg>
                </div>

                {/* Floating Quick Navigation Pills on Canvas */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm text-xs flex items-center gap-2">
                    <span className="font-bold text-slate-500 text-[11px]">Active Focus:</span>
                    <button
                        onClick={() => onSelectPin(12)}
                        className={`px-2 py-0.5 rounded-lg text-xs font-black transition-all ${
                            selectedPin === 12
                                ? 'bg-orange-500 text-white shadow-xs'
                                : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
                        }`}
                    >
                        Blocked #12 (Shampoo Wall)
                    </button>
                    <button
                        onClick={() => onSelectPin(8)}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all ${
                            selectedPin === 8
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                        Pin #8 (Mirrors)
                    </button>
                </div>
            </div>

            {/* Bottom Info Status bar */}
            <div className="px-4 py-2.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                    <Info size={13} className="text-slate-400" />
                    <span>Click any pin to inspect discussion • Drag with mouse to pan when zoomed</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400 font-semibold">
                    Drawing ID: {selectedDrawing}-2026
                </div>
            </div>
        </div>
    );
};

export default DrawingViewerSection;
