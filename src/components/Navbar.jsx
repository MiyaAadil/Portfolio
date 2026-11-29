import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cvButton = (
    <a
      href="src/assets/Aadil_Miya_CV_.pdf"
      download="Aadil-Miya-CV.pdf"
      className="inline-flex items-center gap-2 rounded-3xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-gray-100 focus:ring-offset-2"
    >
      <Download size={17} />
      <span>Download CV</span>
    </a>
  );

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-md backdrop-blur-lg" : "bg-white/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#hero" className="text-2xl font-bold tracking-wide text-blue-600">
          Aadil.
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium text-zinc-700 transition hover:text-blue-600"
            >
              {link.name}
            </a>
          ))}
          {cvButton}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {cvButton}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            className="rounded-lg p-2 text-zinc-700 transition hover:bg-zinc-100 hover:text-blue-600"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="absolute left-0 top-full flex w-full flex-col gap-2 border-t border-zinc-200 bg-white px-6 py-5 shadow-lg md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-3 font-medium text-zinc-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                {link.name}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
