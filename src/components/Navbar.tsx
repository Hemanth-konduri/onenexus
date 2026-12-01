import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesCatalog } from "@/data/servicesCatalog";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 20);

      if (servicesDropdownOpen || mobileMenuOpen) {
        setIsVisible(true);
      } else if (currentScrollY <= 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 4) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 4) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, servicesDropdownOpen, mobileMenuOpen]);

  useEffect(() => {
    const closeMenus = () => {
      setServicesDropdownOpen(false);
      setMobileMenuOpen(false);
    };

    router.events.on("routeChangeStart", closeMenus);
    return () => {
      router.events.off("routeChangeStart", closeMenus);
    };
  }, [router.events]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "SERVICES", href: "/services", hasDropdown: true },
    { name: "FAQ", href: "/faq" },
    { name: "CONTACT", href: "/contact" },
  ];

  const isServicesActive =
    router.pathname === "/services" || router.pathname.startsWith("/services/");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isScrolled
            ? "bg-[#EFECE6]/95 backdrop-blur-md border-b border-[#151412]/12 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Pixel-Framed Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative p-1 bg-white border border-[#151412]/15 group-hover:border-[#2554E8] transition-colors">
              {/* Crisp 2px pixel corner dot */}
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#2554E8]"
              />
              <img
                src="/onenexus-logo-bckgr.png"
                alt="OneNexus"
                className="h-7 sm:h-8 w-auto object-contain block"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-black tracking-tight text-xl sm:text-2xl text-[#151412] group-hover:text-[#2554E8] transition-colors">
                  OneNexus
                </span>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 bg-[#2554E8] mt-1"
                />
              </div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#282D3B]/70 uppercase font-bold hidden sm:block -mt-1">
                Digital Growth Partner
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Pixel Active Markers */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9 font-mono text-xs tracking-[0.18em] uppercase font-bold text-[#151412]">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                const active = isServicesActive || servicesDropdownOpen;
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1.5 transition-colors py-1.5 border-b-2 uppercase tracking-[0.18em] cursor-pointer ${
                        active
                          ? "text-[#2554E8] border-[#2554E8]"
                          : "border-transparent hover:text-[#2554E8]"
                      }`}
                    >
                      {active && (
                        <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#2554E8]" />
                      )}
                      <span>{link.name}</span>
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180 text-[#2554E8]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          onMouseEnter={openDropdown}
                          onMouseLeave={scheduleCloseDropdown}
                          className="absolute left-0 top-full pt-3 w-64 z-50"
                        >
                          <div className="relative bg-[#EFECE6] border border-[#151412] shadow-[6px_6px_0px_rgba(21,20,18,0.12)] rounded-none py-1.5 normal-case tracking-normal">
                            <span
                              aria-hidden="true"
                              className="absolute -top-1 -left-1 w-2 h-2 bg-[#2554E8]"
                            />
                            {servicesCatalog.map((cat) => {
                              const isCurrentCategory =
                                router.asPath === `/services/${cat.slug}` ||
                                router.asPath.startsWith(`/services/${cat.slug}/`);

                              return (
                                <Link
                                  key={cat.id}
                                  href={`/services/${cat.slug}`}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className={`block px-4 py-2.5 font-sans font-semibold text-sm transition-colors ${
                                    isCurrentCategory
                                      ? "bg-[#2554E8] text-white"
                                      : "text-[#151412] hover:bg-[#151412]/5 hover:text-[#2554E8]"
                                  }`}
                                >
                                  {cat.name}
                                </Link>
                              );
                            })}
                            <div className="border-t border-[#151412]/12 mt-1 pt-1">
                              <Link
                                href="/services"
                                onClick={() => setServicesDropdownOpen(false)}
                                className="flex items-center justify-between px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2554E8] hover:bg-[#2554E8]/10 transition-colors"
                              >
                                <span>All Services</span>
                                <ArrowUpRight size={13} />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = router.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 transition-colors py-1.5 border-b-2 ${
                    isActive
                      ? "text-[#2554E8] border-[#2554E8]"
                      : "border-transparent hover:text-[#2554E8]"
                  }`}
                >
                  {isActive && (
                    <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#2554E8]" />
                  )}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Pixel-Notched CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs tracking-widest uppercase font-bold rounded-none transition-colors duration-200 group"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 bg-[#2554E8] group-hover:bg-white transition-colors"
              />
              <span>GET IN TOUCH</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 bg-white border border-[#151412]/15 text-[#151412] hover:border-[#2554E8] hover:text-[#2554E8] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 bg-[#EFECE6] border border-[#151412] shadow-[8px_8px_0px_rgba(21,20,18,0.14)] rounded-none p-6 md:hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-3 font-mono text-xs uppercase tracking-widest">
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div key={link.name} className="border-b border-[#151412]/12 pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`w-full py-3 font-bold flex items-center justify-between transition-colors ${
                          isServicesActive
                            ? "text-[#2554E8]"
                            : "text-[#151412] hover:text-[#2554E8]"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-200 text-[#2554E8] ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3 py-1 space-y-1"
                          >
                            {servicesCatalog.map((cat) => (
                              <Link
                                key={cat.id}
                                href={`/services/${cat.slug}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-2 text-sm font-sans font-semibold text-[#151412] hover:text-[#2554E8] normal-case tracking-normal transition-colors"
                              >
                                {cat.name}
                              </Link>
                            ))}
                            <Link
                              href="/services"
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#2554E8]"
                            >
                              <span>All Services</span>
                              <ArrowUpRight size={13} />
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const isActive = router.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3 border-b border-[#151412]/12 font-bold flex items-center justify-between transition-colors ${
                      isActive ? "text-[#2554E8]" : "text-[#151412] hover:text-[#2554E8]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={14} className="text-[#2554E8]" />
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 w-full py-4 bg-[#2554E8] hover:bg-[#151412] text-white font-mono text-xs uppercase tracking-widest font-bold text-center rounded-none transition-colors block"
              >
                START YOUR GROWTH JOURNEY ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
