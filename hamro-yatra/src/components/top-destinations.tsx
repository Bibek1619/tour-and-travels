"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Destination {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
}

interface MapPin {
    name: string;
    destId: string | null;
    className: string;
    lineH: string;
    labelTop: string;
}

const DESTINATIONS: Destination[] = [
    {
        id: 'everest',
        name: 'EVEREST',
        category: 'Majestic',
        description: 'Trek to the highest peak on Earth.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnIpcKhf5CEZtt_K18oRRXWgQ72JvjAwJYVlFyEWgN687stDdHMNv2f2BcHzWrcKUgWkzU5hL6JVEWVdPTBJvlJbpEZlDxrFgwOUkEG6bSWyMvVhXv4Y3HFCwoqMg0nHcZB-b3omrBRPXmh_NNeh4-7-MX7i0GPHQ0vadZnE8DBaQeNYEETxQ5EVCX2Vp_D5sFxRHmeHePZbyvYOX5J8_EaGt213fgbwViBc8vhmtYW5C665hKwqotx1PT-ds-Q9Jx9ujg-iOtF3Q'
    },
    {
        id: 'pokhara',
        name: 'POKHARA',
        category: 'Lakes & Treks',
        description: 'Beautiful valley of calm lakes and mountains.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoLznwU32nDBXczUWpDiQZef0Yagzf_g9CrmFyifgIsDwsf6mAUik35mgV2D1jEdSJ685UmuR-g0iCUHlXTJ7YyHdNOssObm0jmE_4BIUsos3NgnH5zlj_8sub253eXokvwYboN6vt0lFv30O9ZMNgpCUS4NS1exhRrKJ3lJ_TnSOhU1g3Urq8dEvl8-Ac2kob--EKb6YEDK9iqcVy3aO2jXS4602uYKTMaINXAcFpYnWarl3frWpMW-cq8Yd8Wj1wqhF_wQF35to'
    },
    {
        id: 'chitwan',
        name: 'CHITWAN',
        category: 'Wilderness',
        description: 'Jungle safari and rich wildlife adventure.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGYhYaK6nvVKi37qTjkT4nGNuRlN4yzCgqRt8inQZlqEaYjrrYmYRn60RAr_gcv7ZIpPKEJx4tKtaFiAtvqt11RJ9lKm4bxg0AYMqB4pwCRq0x65mLVZSCwGhR96tkh8d7aP7VAPfv-1Yc_X0GiCq_1d240yKlszCFQ7D53XMthym5cyd2xw3Gsrg2XAHtHRNJw_LPEuJoRiPdOYRv0Ze5m2yt6AJsUdFClRielWKBuo6VpZchfVCYleXXF28vEMfFKCfMc8qfR4s'
    },
    {
        id: 'mustang',
        name: 'MUSTANG',
        category: 'Mystical',
        description: 'Ancient caves and mystical desert kingdom.',
        image: '/mustangimg.jpg'
    },
    {
        id: 'manang',
        name: 'MANANG',
        category: 'Alpine Valley',
        description: 'High mountain valley and sacred Tilicho lake.',
        image: '/manangimg.jpg'
    }
];

const MAP_PINS: MapPin[] = [
    { name: 'Everest', destId: 'everest', className: 'pin-everest', lineH: 'h-14 md:h-16', labelTop: '-top-6 md:-top-8' },
    { name: 'Ilam', destId: null, className: 'pin-ilam', lineH: 'h-12 md:h-16', labelTop: '-top-6 md:-top-8' },
    { name: 'Pathibhara Temple', destId: null, className: 'pin-pathibhara', lineH: 'h-10 md:h-12', labelTop: '-top-7 md:-top-9' },
    { name: 'Pokhara', destId: 'pokhara', className: 'pin-pokhara', lineH: 'h-10 md:h-16', labelTop: '-top-6 md:-top-8' },
    { name: 'Chitwan', destId: 'chitwan', className: 'pin-chitwan', lineH: 'h-10 md:h-12', labelTop: '-top-6 md:-top-8' },
    { name: 'Mustang', destId: 'mustang', className: 'pin-mustang', lineH: 'h-24 md:h-36', labelTop: '-top-7 md:-top-9' },
    { name: 'Manang', destId: 'manang', className: 'pin-manang', lineH: 'h-10 md:h-14', labelTop: '-top-6 md:-top-8' },
    { name: 'Khaptad NP', destId: null, className: 'pin-khaptad', lineH: 'h-10 md:h-12', labelTop: '-top-6 md:-top-8' },
    { name: 'Bardia NP', destId: null, className: 'pin-bardia', lineH: 'h-10 md:h-16', labelTop: '-top-6 md:-top-8' }
];

const TopDestinations = () => {
    const router = useRouter();
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);

    const navigate = (path: string) => {
        router.push(path);
    };

    return (
        <section id="top-destinations" className="bg-[#1D7447] pt-14 md:pt-32 pb-0 relative overflow-hidden text-white w-full max-w-full">
            <div className="max-w-7xl mx-auto px-0 md:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 md:mb-16 relative z-10 px-4">
                    <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-3 md:mb-4 block">
                        Regional Gems
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
                        Top Destinations
                    </h2>
                </div>

                {/* Map Section */}
                <div className="relative w-full max-w-full h-[230px] sm:h-[320px] md:h-[400px] lg:h-[500px] mb-6 md:mb-12 select-none overflow-hidden">
                    <img 
                        src="/Map-Nepal.png" 
                        alt="Map of Nepal" 
                        className="w-full h-full object-contain pointer-events-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.6)]" 
                    />

                    {/* Interactive Glowing Map Pins */}
                    {MAP_PINS.map((pin) => {
                        const isHighlighted = hoveredCard === pin.destId && pin.destId !== null;
                        return (
                            <div
                                key={pin.name}
                                className={`absolute ${pin.className} group cursor-pointer z-10`}
                                onMouseEnter={() => pin.destId && setHoveredCard(pin.destId)}
                                onMouseLeave={() => setHoveredCard(null)}
                                onClick={() => {
                                    if (pin.destId) setHoveredCard(pin.destId);
                                    navigate('/tours');
                                }}
                            >
                                <div className="relative">
                                    <div className={`
                                        w-3.5 h-3.5 md:w-6 md:h-6 bg-accent rounded-full map-pin-glow animate-pulse 
                                        transition-transform duration-300
                                        ${isHighlighted ? 'scale-125 ring-2 ring-white shadow-[0_0_20px_#f97316]' : 'group-hover:scale-125'}
                                    `} />
                                    <div className={`absolute top-full left-1/2 -translate-x-1/2 w-px ${pin.lineH} bg-gradient-to-b from-accent to-transparent`} />
                                </div>
                                <span className={`
                                    absolute ${pin.labelTop} left-1/2 -translate-x-1/2 
                                    text-accent text-[8px] md:text-[11px] font-bold uppercase tracking-ultra whitespace-nowrap drop-shadow-md
                                    transition-all duration-300
                                    ${isHighlighted ? 'scale-110 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'group-hover:scale-110 group-hover:text-white'}
                                `}>
                                    {pin.name}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Cards Section - Full width on mobile (2 cols), Expandable accordion on desktop */}
                <div className="relative z-20 grid grid-cols-2 gap-0 md:flex w-full h-auto md:h-[450px] overflow-hidden md:rounded-t-[3rem] shadow-2xl">
                    {DESTINATIONS.map((dest, index) => {
                        const isExpanded = hoveredCard === dest.id;
                        const isShrunk = hoveredCard !== null && hoveredCard !== dest.id;
                        const flexClass = isExpanded ? 'dest-card-expanded' : isShrunk ? 'dest-card-shrunk' : 'dest-card-default';

                        return (
                            <div
                                key={dest.id}
                                onMouseEnter={() => setHoveredCard(dest.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                onClick={() => {
                                    setHoveredCard(dest.id);
                                    navigate('/tours');
                                }}
                                className={`
                                    relative group cursor-pointer overflow-hidden
                                    dest-card-item
                                    ${flexClass}
                                    h-[220px] sm:h-[280px] md:h-full
                                    rounded-none md:rounded-none
                                    ${index > 0 ? 'md:border-l border-white/10' : ''}
                                    ${index === 4 ? 'col-span-2 md:col-span-1' : ''}
                                `}
                            >
                                {/* Background Image */}
                                <img 
                                    alt={dest.name} 
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" 
                                    src={dest.image}
                                />

                                {/* Backdrop Blur for inactive cards on desktop */}
                                <div className={`
                                    absolute inset-0 md:backdrop-blur-[3px]
                                    transition-opacity duration-500 ease-in-out
                                    ${hoveredCard === dest.id ? 'opacity-0 pointer-events-none' : 'opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto'}
                                `} />

                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90 pointer-events-none" />

                                {/* Hover/Active Card Content */}
                                <div className="absolute inset-0 p-4 sm:p-6 md:p-8 flex flex-col justify-between transition-all duration-500 ease-in-out">
                                    {/* Top Content: Accent Bar, Category, Title */}
                                    <div className={`
                                        transition-all duration-500 ease-in-out
                                        ${hoveredCard === dest.id ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0 md:opacity-0 md:-translate-y-4'}
                                    `}>
                                        <div className="w-8 md:w-12 h-0.5 bg-accent mb-3 md:mb-4 transition-all duration-500 ease-in-out group-hover:w-16 md:group-hover:w-20" />
                                        <span className="text-accent text-[9px] md:text-xs font-bold uppercase tracking-ultra block mb-2 md:mb-3">
                                            {dest.category}
                                        </span>
                                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight mb-3 md:mb-4">
                                            {dest.name}
                                        </h3>
                                    </div>

                                    {/* Bottom Content: Description & Explore Button */}
                                    <div className={`
                                        ${hoveredCard === dest.id 
                                            ? 'opacity-100 translate-y-0 transition-all duration-700 ease-in-out md:delay-200' 
                                            : 'opacity-100 translate-y-0 md:opacity-0 md:translate-y-8 transition-all duration-200 ease-in-out delay-0'}
                                    `}>
                                        <p className="text-white/90 text-[10px] sm:text-xs md:text-sm font-light leading-relaxed mb-3 md:mb-6 line-clamp-3 md:line-clamp-none">
                                            {dest.description}
                                        </p>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate('/tours');
                                            }}
                                            className="
                                                bg-white/10 backdrop-blur-md border border-white/20 text-white 
                                                px-4 sm:px-6 md:px-8 py-2 md:py-3 rounded-full 
                                                text-[9px] md:text-xs font-bold uppercase tracking-ultra 
                                                transition-all duration-500 ease-in-out
                                                hover:bg-accent hover:text-black hover:border-accent hover:scale-105 shadow-lg
                                            "
                                        >
                                            Explore Region
                                        </button>
                                    </div>
                                </div>

                                {/* Default Inactive State - Vertical Text on Desktop */}
                                <div className={`
                                    absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 
                                    rotate-0 md:-rotate-90 origin-left
                                    transition-all duration-500 ease-in-out
                                    ${hoveredCard === dest.id ? 'opacity-0 pointer-events-none scale-90' : 'opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto scale-100'}
                                `}>
                                    <p className="text-white/60 text-[8px] md:text-[10px] font-bold uppercase tracking-ultra mb-1 md:mb-2">
                                        {dest.category}
                                    </p>
                                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl text-white font-bold tracking-widest whitespace-nowrap">
                                        {dest.name}
                                    </h3>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TopDestinations;