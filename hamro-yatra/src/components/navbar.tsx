"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  Search,
  Loader2,
  Car,
  Mountain,
  Compass,
  Zap,
  Award,
  BookOpen,
  ChevronDown
} from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  description?: string;
  category: "vehicle" | "tour" | "trek" | "adventure";
  url: string;
  image?: string;
}

const vehicleItems = [
  {
    href: "/vehicles/scorpio-rent-in-pokhara",
    title: "Scorpio | Jeep Rent in Pokhara",
    desc: "4WD off-road with expert driver",
    icon: Car,
  },
];

const moreItems = [
  {
    href: "/about",
    title: "About Us",
    desc: "26+ Years of Experience in Nepal",
    icon: Award,
  },
  {
    href: "/blog",
    title: "Travel & Trek Blog",
    desc: "Guides, weather & trek updates",
    icon: BookOpen,
  },
  {
    href: "/contact",
    title: "Contact Us",
    desc: "Lakeside Pokhara office & support",
    icon: Mail,
  },
];

export function Navbar({ overlay }: { overlay?: boolean } = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [mobileVehicleExpanded, setMobileVehicleExpanded] = useState(false);
  const [mobileMoreExpanded, setMobileMoreExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Search State
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const isOverlay = overlay ?? (pathname === "/");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close search on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    if (searchOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchOpen]);

  // Live search debounce
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        setSearching(false);
        return;
      }
      setSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setSearchResults(data.results || []);
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[110] w-full font-sans transition-all duration-300">
        {/* Top Bar with Email, Phone, & License */}
        <div
          className={`w-full text-white/80 text-[11px] sm:text-xs transition-colors duration-300 ${
            isOverlay && !scrolled
              ? "bg-transparent border-b border-white/10"
              : "bg-[#0d1e16]/85 border-b border-white/10 backdrop-blur-md"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 py-1.5 sm:py-2 flex flex-wrap justify-between items-center gap-2">
            <div className="flex items-center gap-4 sm:gap-6">
              <a
                href="tel:+9779856006671"
                className="flex items-center gap-1.5 text-white/90 hover:text-emerald-400 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>+977 9856006671</span>
              </a>
              <a
                href="mailto:hamroyatraadventure@gmail.com"
                className="flex items-center gap-1.5 text-white/90 hover:text-emerald-400 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">hamroyatraadventure@gmail.com</span>
                <span className="sm:hidden">Email Us</span>
              </a>
            </div>
            <div className="text-white/60 hidden md:block font-medium text-[11px]">
              Regd. No: 88333/068/069 | Tourism License: 1408
            </div>
          </div>
        </div>

        {/* Main Nav Bar with Dark Emerald Glassmorphism */}
        <nav
          className={`
            w-full transition-all duration-300
            ${
              isOverlay && !scrolled
                ? "bg-transparent border-b border-white/10 shadow-none"
                : "bg-[#1A2B23]/80 backdrop-blur-xl border-b border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
            }
            ${scrolled ? "py-2 sm:py-2.5" : "py-2.5 sm:py-3.5"}
          `}
        >
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between gap-4">
          {/* Logo Section */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink min-w-0 group cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-white/20 shrink-0 shadow-md">
              <Image
                src="/hamro yatra.jpeg"
                alt="Hamro Yatra Adventure Logo"
                width={44}
                height={44}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="text-xs sm:text-base lg:text-lg font-serif font-black text-white tracking-[0.02em] uppercase leading-none drop-shadow-sm truncate">
                Hamro Yatra Adventure
              </span>
              <span className="text-[7px] sm:text-[8px] text-emerald-300/90 font-bold tracking-[0.15em] uppercase mt-0.5 sm:mt-1 truncate">
                26+ Years of Experience
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links in Requested Order:
              Home -> Vehicles Rental -> Tour -> Trek -> More (About, Blog, Contact) -> Search Icon */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-white">
            {/* 1. Home */}
            <Link
              href="/"
              className={`
                px-3.5 py-1.5 rounded-full transition-all duration-200
                text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap
                ${
                  pathname === "/"
                    ? "bg-white text-[#1D7447] shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }
              `}
            >
              Home
            </Link>

            {/* 2. Vehicles Rental (Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => setVehicleDropdownOpen(true)}
              onMouseLeave={() => setVehicleDropdownOpen(false)}
            >
              <button
                onClick={() => router.push("/vehicles/scorpio-rent-in-pokhara")}
                className={`
                  flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-all duration-200
                  text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap cursor-pointer
                  ${
                    pathname.startsWith("/vehicles") || vehicleDropdownOpen
                      ? "bg-white text-[#1D7447] shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                <span>Vehicle Rental</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    vehicleDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {vehicleDropdownOpen && (
                <div className="absolute top-full left-0 pt-3 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 min-w-[220px]">
                    {vehicleItems.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setVehicleDropdownOpen(false)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-50/60 transition-colors group/item"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#1D7447] shrink-0 group-hover/item:bg-[#1D7447] group-hover/item:text-white transition-colors">
                          <item.icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-gray-800 group-hover/item:text-[#1D7447] transition-colors">
                          {item.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Tour Packages */}
            <Link
              href="/tours"
              className={`
                px-3.5 py-1.5 rounded-full transition-all duration-200
                text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap
                ${
                  pathname.startsWith("/tours")
                    ? "bg-white text-[#1D7447] shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }
              `}
            >
              Tour Packages
            </Link>

            {/* 4. Trek Packages */}
            <Link
              href="/trek-packages"
              className={`
                px-3.5 py-1.5 rounded-full transition-all duration-200
                text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap
                ${
                  pathname.startsWith("/trek-packages")
                    ? "bg-white text-[#1D7447] shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }
              `}
            >
              Trek Packages
            </Link>

            {/* 5. Adventures */}
            <Link
              href="/adventures"
              className={`
                px-3.5 py-1.5 rounded-full transition-all duration-200
                text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap
                ${
                  pathname.startsWith("/adventures")
                    ? "bg-white text-[#1D7447] shadow-sm"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }
              `}
            >
              Adventures
            </Link>

            {/* 6. More (Dropdown with About Us, Blog, Contact) */}
            <div
              className="relative"
              onMouseEnter={() => setMoreDropdownOpen(true)}
              onMouseLeave={() => setMoreDropdownOpen(false)}
            >
              <button
                className={`
                  flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-all duration-200
                  text-[11px] xl:text-xs font-bold tracking-wider uppercase whitespace-nowrap cursor-pointer
                  ${
                    pathname === "/about" ||
                    pathname.startsWith("/blog") ||
                    pathname === "/contact" ||
                    moreDropdownOpen
                      ? "bg-white text-[#1D7447] shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreDropdownOpen && (
                <div className="absolute top-full left-0 pt-3 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 min-w-[220px]">
                    {moreItems.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setMoreDropdownOpen(false)}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-50/60 transition-colors group/item"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#1D7447] shrink-0 group-hover/item:bg-[#1D7447] group-hover/item:text-white transition-colors">
                          <item.icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-gray-800 group-hover/item:text-[#1D7447] transition-colors">
                          {item.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Actions: Search Icon + Clean Hamburger Menu for Mobile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Icon */}
            <div className="relative" ref={searchRef}>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </button>

              {/* Search Flyout Modal */}
              {searchOpen && (
                <div className="absolute right-0 top-full mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <form onSubmit={handleSearchSubmit} className="p-3 border-b flex gap-2">
                    <input
                      type="text"
                      placeholder="Search treks, tours, scorpio..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                      className="flex-1 px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1D7447]"
                    />
                    <button
                      type="submit"
                      className="bg-[#1D7447] hover:bg-[#165a36] text-white px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider"
                    >
                      Search
                    </button>
                  </form>
                  {searching && (
                    <div className="p-4 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#1D7447]" /> Searching...
                    </div>
                  )}
                  {searchResults.length > 0 && (
                    <div className="max-h-60 overflow-y-auto p-2">
                      {searchResults.map((r) => (
                        <Link
                          key={r.id}
                          href={r.url}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 text-left text-xs"
                        >
                          <span className="font-semibold text-gray-800 flex-1 truncate">
                            {r.title}
                          </span>
                          <span className="text-[10px] text-gray-400 uppercase font-medium">
                            {r.category}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-white hover:text-emerald-400 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm lg:hidden pointer-events-auto"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 h-full w-[300px] bg-white shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                    <Image
                      src="/hamro yatra.jpeg"
                      alt="Hamro Yatra Adventure"
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-serif font-black text-gray-900 uppercase">
                      Hamro Yatra Adventure
                    </span>
                    <span className="text-[7px] text-gray-500 font-bold uppercase tracking-wider">
                      Pokhara, Nepal
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links in exact order */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
                {/* 1. Home */}
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                    pathname === "/"
                      ? "bg-emerald-50 text-[#1D7447]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Home</span>
                  {pathname === "/" && <div className="w-1.5 h-1.5 rounded-full bg-[#1D7447]" />}
                </Link>

                {/* 2. Vehicle Rental */}
                <div>
                  <button
                    onClick={() => setMobileVehicleExpanded(!mobileVehicleExpanded)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>Vehicle Rental</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileVehicleExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileVehicleExpanded && (
                    <div className="pl-4 pr-1 py-1 space-y-1">
                      {vehicleItems.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-[11px] font-medium text-gray-600 hover:text-[#1D7447] rounded-lg hover:bg-emerald-50/50"
                        >
                          <item.icon className="w-3.5 h-3.5 text-[#1D7447]" />
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Tour Packages */}
                <Link
                  href="/tours"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                    pathname.startsWith("/tours")
                      ? "bg-emerald-50 text-[#1D7447]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Tour Packages</span>
                  {pathname.startsWith("/tours") && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1D7447]" />
                  )}
                </Link>

                {/* 4. Trek Packages */}
                <Link
                  href="/trek-packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                    pathname.startsWith("/trek-packages")
                      ? "bg-emerald-50 text-[#1D7447]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Trek Packages</span>
                  {pathname.startsWith("/trek-packages") && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1D7447]" />
                  )}
                </Link>

                {/* 5. Adventures */}
                <Link
                  href="/adventures"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors ${
                    pathname.startsWith("/adventures")
                      ? "bg-emerald-50 text-[#1D7447]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Adventures</span>
                  {pathname.startsWith("/adventures") && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1D7447]" />
                  )}
                </Link>

                {/* 6. More (About, Blog, Contact) */}
                <div>
                  <button
                    onClick={() => setMobileMoreExpanded(!mobileMoreExpanded)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>More</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileMoreExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileMoreExpanded && (
                    <div className="pl-4 pr-1 py-1 space-y-1">
                      {moreItems.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-[11px] font-medium text-gray-600 hover:text-[#1D7447] rounded-lg hover:bg-emerald-50/50"
                        >
                          <item.icon className="w-3.5 h-3.5 text-[#1D7447]" />
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer Footer with Contact Information */}
              <div className="p-4 border-t border-gray-100 space-y-2.5 bg-gray-50/50">
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Contact & Support
                </div>
                <div className="space-y-2 text-xs text-gray-600">
                  <a
                    href="tel:+9779856006671"
                    className="flex items-center gap-2 hover:text-[#1D7447] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1D7447] shrink-0" />
                    <span>+977 9856006671</span>
                  </a>
                  <a
                    href="mailto:hamroyatraadventure@gmail.com"
                    className="flex items-center gap-2 hover:text-[#1D7447] transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#1D7447] shrink-0" />
                    <span className="truncate">hamroyatraadventure@gmail.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    {!isOverlay && (
      <div className="h-[92px] sm:h-[105px] w-full shrink-0" aria-hidden="true" />
    )}
  </>
);
}

export default Navbar;
