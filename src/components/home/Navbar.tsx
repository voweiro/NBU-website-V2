"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import logo from "@/asserts/logo.png";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const subMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setIsSearchOpen(false);
    setOpenDropdown("");
    setActiveSubMenu(null);
  }, [pathname]);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      const isInsideNav =
        navRef.current && navRef.current.contains(event.target as Node);
      const isInsideMobile =
        mobileMenuRef.current &&
        mobileMenuRef.current.contains(event.target as Node);

      if (!isInsideNav && !isInsideMobile) {
        setIsMobileOpen(false);
        setIsSearchOpen(false);
        setOpenDropdown("");
        setActiveSubMenu(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileOpen]);

  const toggleMobileMenu = () => {
    setIsMobileOpen((prev) => !prev);
    setIsSearchOpen(false);
    setOpenDropdown("");
    setActiveSubMenu(null);
  };

  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
    setIsMobileOpen(false);
    setOpenDropdown("");
    setActiveSubMenu(null);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
    setIsSearchOpen(false);
    setOpenDropdown("");
    setActiveSubMenu(null);
  };

  // Desktop hover handlers with delay
  const handleMouseEnter = (menu: string): void => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown("");
      setActiveSubMenu(null);
    }, 150);
  };

  const handleSubMouseEnter = (item: string): void => {
    if (subMenuTimeoutRef.current) clearTimeout(subMenuTimeoutRef.current);
    setActiveSubMenu(item);
  };

  const handleSubMouseLeave = () => {
    subMenuTimeoutRef.current = setTimeout(() => {
      setActiveSubMenu(null);
    }, 100);
  };

  const navigationItems: Record<
    string,
    {
      href: string;
      label: string;
      subItems?: { href: string; label: string }[];
    }[]
  > = {
    about: [
      { href: "/about/principal-officers", label: "Principal Officers" },
      { href: "/about/staff", label: "Staff Directory" },
      { href: "/about/history", label: "History" },
      { href: "/about/structure", label: "Our Structure" },
    ],
    academics: [
      {
        href: "#",
        label: "Faculties",
        subItems: [
          {
            href: "/academics/faculties/management-social-sciences",
            label: "Management and Social Sciences",
          },
          {
            href: "/academics/faculties/it-computing",
            label: "IT & Computing",
          },
          { href: "/academics/faculties/engineering", label: "Engineering" },
          {
            href: "/academics/faculties/health-sciences",
            label: "College of Health Sciences",
          },
          { href: "/academics/faculties/law", label: "Law" },
        ],
      },
      { href: "#", label: "Programs" },
    ],
    admissions: [
      { href: "/admission/undergraduate", label: "Undergraduate" },
      { href: "#", label: "Postgraduate" },
      { href: "/admission/tuition-fee", label: "Tuition and Other charges" },
    ],
    resources: [
      { href: "https://vle.nbu.edu.ng/", label: "NBU-LMS" },
      { href: "/resources/academic-calendar", label: "Academic Calendar" },
      { href: "/news", label: "News & Updates" },
      { href: "/resources/nbulletin", label: "N-Bulletin" },
      { href: "/resources/faq", label: "FAQ" },
      { href: "/resources/nbu-statistics", label: "NBU Statistics" },
      { href: "https://bs.nbu.edu.ng/", label: "NBU Business School" },
      { href: "#", label: "Library" },
    ],
    "institutes & research centres": [
      {
        href: "/institutes/ccet",
        label: "Centre for Chinese Education & Technology (CCET)",
      },
      {
        href: "/institutes/sustainability-research-innovation",
        label: "Centre for Sustainability, Research & Innovation",
      },
    ],
  };

  const isActiveLink = (href: string): boolean => {
    return pathname === href || pathname.startsWith(href + "/");
  };

  const isActiveDropdown = (key: string): boolean => {
    return (
      key in navigationItems &&
      navigationItems[key].some(
        (item) =>
          isActiveLink(item.href) ||
          (item.subItems &&
            item.subItems.some((sub) => isActiveLink(sub.href))),
      )
    );
  };

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 lg:top-4 left-0 lg:left-1/2 lg:-translate-x-1/2 w-full lg:w-[98%] xl:w-full xl:top-0 xl:rounded-none xl:left-0 xl:translate-x-0 2xl:left-1/2 2xl:-translate-x-1/2 2xl:w-[90%] 2xl:top-4 2xl:rounded-[2rem] z-50 border-b lg:border border-slate-100 py-3 bg-white/95 backdrop-blur-md shadow-xl transition-all duration-500"
      >
        <div className="max-w-screen-2xl mx-auto px-2 lg:px-4 xl:px-2">
          <div className="flex justify-between items-center relative">
            {/* Logo Section */}
            <Link
              href="/"
              className="flex items-center gap-3 group z-10 shrink-0"
            >
              <div className="relative scale-90 md:scale-100">
                <div className="absolute -inset-2 bg-red-600/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image
                  src={logo}
                  alt="NBU Logo"
                  width={70}
                  height={70}
                  className="h-10 w-auto lg:h-12 xl:h-14 2xl:h-22 relative"
                  priority
                />
              </div>
            </Link>

            {/* Centered Desktop Navigation */}
            <div className="hidden xl:flex flex-1 justify-center items-center px-4">
              <div className="flex items-center gap-1 xl:gap-2 p-1 rounded-2xl bg-slate-900/5 drop-shadow-sm">
                <Link
                  href="/"
                  className={`flex items-center px-3 xl:px-4 py-2 rounded-xl text-[14px] 2xl:text-[15px] font-bold transition-all duration-200 relative group truncate ${
                    isActiveLink("/")
                      ? "text-[#e62627]"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  Home
                  {isActiveLink("/") && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#e62627]"
                    />
                  )}
                </Link>

                {Object.entries(navigationItems).map(([key, items]) => (
                  <div
                    key={key}
                    className="relative group/nav"
                    onMouseEnter={() => handleMouseEnter(key)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className={`flex items-center px-3 xl:px-4 py-2 rounded-xl text-[14px] 2xl:text-[15px] font-bold transition-all duration-200 capitalize relative whitespace-nowrap ${
                        isActiveDropdown(key)
                          ? "text-[#e62627]"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                    >
                      {key}
                      <ChevronDownIcon className="h-3 w-3 ml-1.5 transition-transform duration-300 group-hover/nav:rotate-180" />
                      {isActiveDropdown(key) && (
                        <motion.span
                          layoutId="activeNav"
                          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#e62627]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {openDropdown === key && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute left-1/2 -translate-x-1/2 mt-3 w-72 p-2 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 backdrop-blur-sm z-50 overflow-visible"
                        >
                          {items.map((item, idx) => (
                            <div
                              key={idx}
                              className="relative"
                              onMouseEnter={() =>
                                item.subItems && handleSubMouseEnter(item.label)
                              }
                              onMouseLeave={handleSubMouseLeave}
                            >
                              <Link
                                href={item.href}
                                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                                  isActiveLink(item.href)
                                    ? "bg-red-50 text-[#e62627] shadow-sm"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                                }`}
                                onClick={() => {
                                  setOpenDropdown("");
                                  setActiveSubMenu(null);
                                }}
                              >
                                <div className="flex items-center">
                                  <span
                                    className={`w-1 h-1 rounded-full mr-3 transition-all ${isActiveLink(item.href) ? "bg-[#e62627] scale-150" : "bg-slate-300 group-hover:bg-slate-400"}`}
                                  />
                                  {item.label}
                                </div>
                                {item.subItems && (
                                  <ChevronRightIcon className="h-3 w-3 text-slate-400" />
                                )}
                              </Link>

                              <AnimatePresence>
                                {activeSubMenu === item.label &&
                                  item.subItems && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -10 }}
                                      className="absolute left-full top-0 ml-1 w-72 p-2 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100 backdrop-blur-sm z-50"
                                    >
                                      {/* Invisible bridge to prevent mouse-out when moving across the small gap */}
                                      <div className="absolute -left-4 top-0 bottom-0 w-4" />

                                      {item.subItems.map(
                                        (
                                          sub: { href: string; label: string },
                                          sIdx: number,
                                        ) => (
                                          <Link
                                            key={sIdx}
                                            href={sub.href}
                                            className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                                              isActiveLink(sub.href)
                                                ? "bg-red-50 text-[#e62627] shadow-sm"
                                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                                            }`}
                                            onClick={() => {
                                              setOpenDropdown("");
                                              setActiveSubMenu(null);
                                            }}
                                          >
                                            <span
                                              className={`w-1 h-1 rounded-full mr-3 transition-all ${isActiveLink(sub.href) ? "bg-[#e62627] scale-150" : "bg-slate-300 group-hover:bg-slate-400"}`}
                                            />
                                            {sub.label}
                                          </Link>
                                        ),
                                      )}
                                    </motion.div>
                                  )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* <Link
                  href="https://payment-portal.nbu.edu.ng/"
                  className={`flex items-center px-4 py-2 rounded-xl text-[14px] 2xl:text-[15px] font-bold transition-all duration-200 relative whitespace-nowrap ${
                    isActiveLink("https://payment-portal.nbu.edu.ng/")
                      ? "text-[#e62627]"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  Pay Fees
                  {isActiveLink("https://payment-portal.nbu.edu.ng/") && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#e62627]"
                    />
                  )}
                </Link> */}

                <Link
                  href="/campus-life"
                  className={`flex items-center px-4 py-2 rounded-xl text-[14px] 2xl:text-[15px] font-bold transition-all duration-200 relative whitespace-nowrap ${
                    isActiveLink("/campus-life")
                      ? "text-[#e62627]"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  Campus Life
                  {isActiveLink("/campus-life") && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#e62627]"
                    />
                  )}
                </Link>

                <Link
                  href="/contact"
                  className={`flex items-center px-4 py-2 rounded-xl text-[14px] 2xl:text-[15px] font-bold transition-all duration-200 relative whitespace-nowrap ${
                    isActiveLink("/contact")
                      ? "text-[#e62627]"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  Contact
                  {isActiveLink("/contact") && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#e62627]"
                    />
                  )}
                </Link>
              </div>
            </div>

            {/* Right Section: Search & CTA */}
            <div className="flex items-center gap-3 xl:gap-4 z-10 shrink-0">
              <button
                onClick={toggleSearch}
                className="hidden md:flex p-2.5 rounded-xl transition-all duration-300 hover:bg-slate-100 text-slate-600"
                aria-label="Search"
              >
                <MagnifyingGlassIcon className="h-5 w-5 stroke-[2.5px]" />
              </button>

              <Link
                href="https://application.nbu.edu.ng"
                className="px-6 py-3 bg-[#e62627] text-white rounded-xl text-sm font-black uppercase tracking-wider shadow-[0_10px_20px_-5px_rgba(230,38,39,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(230,38,39,0.4)] hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap hidden sm:block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply Now
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={toggleMobileMenu}
                className="p-2.5 rounded-xl xl:hidden transition-all duration-300 bg-slate-100 text-slate-900 shadow-sm"
                aria-expanded={isMobileOpen}
              >
                {isMobileOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6 stroke-2" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Modern Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full px-6 py-4 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-2xl"
            >
              <div className="max-w-3xl mx-auto flex items-center gap-4">
                <MagnifyingGlassIcon className="h-6 w-6 text-slate-400" />
                <input
                  type="text"
                  placeholder="Find courses, events, or resources..."
                  className="w-full bg-transparent border-none text-xl font-medium focus:ring-0 placeholder:text-slate-300"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-900"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu Overlay with Backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100] cursor-pointer"
            />

            {/* Sidebar */}
            <motion.div
              ref={mobileMenuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-[100dvh] w-[85%] max-w-[320px] bg-slate-900 z-[101] flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2"
                >
                  <Image
                    src={logo}
                    alt="NBU Logo"
                    width={40}
                    height={40}
                    className="w-10 h-auto"
                  />
                  <span className="text-white font-black text-sm tracking-tighter uppercase italic">
                    NBU
                  </span>
                </Link>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 text-white/50 hover:text-white transition-colors bg-white/5 rounded-xl"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar">
                <div className="space-y-1">
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className={`block p-4 rounded-xl text-base font-bold transition-all ${
                      isActiveLink("/") ? "text-[#e62627]" : "text-white"
                    }`}
                  >
                    Home
                  </Link>

                  {/* Navigation Groups */}
                  {Object.entries(navigationItems).map(([key, items]) => {
                    const isOpen = openDropdown === key;
                    const isActive = isActiveDropdown(key);

                    return (
                      <div key={key} className="space-y-1">
                        <button
                          onClick={() => setOpenDropdown(isOpen ? "" : key)}
                          className={`w-full flex items-center justify-between p-4 rounded-xl text-base font-bold transition-all capitalize ${
                            isOpen
                              ? "bg-[#e62627] text-white shadow-lg shadow-red-600/20"
                              : isActive
                                ? "text-[#e62627]"
                                : "text-white"
                          }`}
                        >
                          <span>{key}</span>
                          <div
                            className="flex items-center justify-center w-5 h-5 rounded-full border border-white/20 transition-transform duration-300"
                            style={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                            }}
                          >
                            <ChevronDownIcon className="w-3 h-3" />
                          </div>
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden bg-white/5 rounded-xl mt-1 border border-white/5"
                            >
                              {items.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="border-b border-white/5 last:border-none"
                                >
                                  <Link
                                    href={item.href}
                                    onClick={closeMobileMenu}
                                    className={`flex items-center justify-between p-4 text-sm font-semibold transition-all ${
                                      isActiveLink(item.href)
                                        ? "text-[#e62627]"
                                        : "text-white/70 hover:text-white hover:bg-white/5"
                                    }`}
                                  >
                                    <span>{item.label}</span>
                                  </Link>

                                  {item.subItems && (
                                    <div className="bg-black/20 py-2 space-y-1">
                                      {item.subItems.map(
                                        (
                                          sub: { href: string; label: string },
                                          sIdx: number,
                                        ) => (
                                          <Link
                                            key={sIdx}
                                            href={sub.href}
                                            onClick={closeMobileMenu}
                                            className={`block px-8 py-2 text-xs font-medium transition-all ${
                                              isActiveLink(sub.href)
                                                ? "text-[#e62627]"
                                                : "text-white/40 hover:text-white/60"
                                            }`}
                                          >
                                            {sub.label}
                                          </Link>
                                        ),
                                      )}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* <Link
                    href="https://payment-portal.nbu.edu.ng/"
                    onClick={closeMobileMenu}
                    className={`block p-4 rounded-xl text-base font-bold transition-all ${
                      isActiveLink("https://payment-portal.nbu.edu.ng/")
                        ? "text-[#e62627]"
                        : "text-white"
                    }`}
                  >
                    Pay Fees
                  </Link> */}

                  <Link
                    href="/campus-life"
                    onClick={closeMobileMenu}
                    className={`block p-4 rounded-xl text-base font-bold transition-all ${
                      isActiveLink("/campus-life")
                        ? "text-[#e62627]"
                        : "text-white"
                    }`}
                  >
                    Campus Life
                  </Link>

                  <Link
                    href="/contact"
                    onClick={closeMobileMenu}
                    className={`block p-4 rounded-xl text-base font-bold transition-all ${
                      isActiveLink("/contact") ? "text-[#e62627]" : "text-white"
                    }`}
                  >
                    Contact
                  </Link>
                </div>

                {/* CTA in Sidebar */}
                <div className="mt-8 pt-8 border-t border-white/10">
                  <Link
                    href="https://application.nbu.edu.ng"
                    target="_blank"
                    className="block w-full py-4 bg-[#e62627] text-white rounded-xl text-center text-xs font-black uppercase tracking-widest shadow-lg shadow-red-600/20 active:scale-95 transition-transform"
                    onClick={closeMobileMenu}
                  >
                    Apply Now
                  </Link>
                  <p className="text-[10px] text-white/30 text-center mt-4 font-bold uppercase tracking-widest">
                    Nigerian British University
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
