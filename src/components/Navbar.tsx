import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { KopiLinkLogo } from "./KopiLinkLogo";

interface NavbarProps {
  logoUrl?: string;
  onOpenManager: (tab?: string) => void;
}

const NAV_ITEMS = [
  { label: "Profil", href: "#profil" },
  { label: "Empathize", href: "#empathize" },
  { label: "Define", href: "#define" },
  { label: "Ideate", href: "#ideate" },
  { label: "Prototype", href: "#prototype" },
  { label: "Test", href: "#test" },
  { label: "Refleksi", href: "#refleksi" },
];

export function Navbar({ logoUrl, onOpenManager }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F5F2]/90 py-3 shadow-[0_8px_30px_rgba(58,35,22,0.08)] backdrop-blur-md border-b border-[#E9E4DF]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#hero" className="focus:outline-none">
          <KopiLinkLogo variant={scrolled ? "dark" : "light"} logoUrl={logoUrl} />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-[Poppins] text-sm font-semibold transition-colors ${
                scrolled
                  ? "text-[#4A433E] hover:text-[#6F452B]"
                  : "text-[#F6EEE7]/90 hover:text-[#FDE7B3]"
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenManager("meta")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-[Poppins] text-xs font-bold transition-all cursor-pointer ${
              scrolled
                ? "bg-[#6F452B] text-white hover:bg-[#543320]"
                : "bg-[#E6A520] text-[#22130C] hover:bg-[#F2BC48]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Kelola Resource
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onOpenManager("meta")}
            aria-label="Kelola Resource"
            className={`rounded-full p-2 ${
              scrolled ? "bg-[#6F452B] text-white" : "bg-[#E6A520] text-[#22130C]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className={`rounded-xl p-2 ${
              scrolled ? "text-[#3A2316]" : "text-white"
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-[#E9E4DF] bg-[#F8F5F2]/98 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 font-[Poppins] text-base font-bold text-[#3A2316] hover:bg-[#F6EEE7]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
