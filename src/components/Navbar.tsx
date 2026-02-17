import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Mission 365", href: "#mission" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="font-display text-2xl font-bold text-primary">
            Dexaz
          </a>

          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Button
                key={link.label}
                variant="ghost"
                size="sm"
                onClick={() => scrollTo(link.href)}
                className="text-gray-700 hover:text-primary font-medium transition-colors"
              >
                {link.label}
              </Button>
            ))}
          </div>

          <div className="hidden md:flex gap-4 items-center">
            <Button asChild size="sm" variant="outline">
              <a
                href="https://chat.whatsapp.com/JeBgATNu18H0NqFwl46Zez"
                target="_blank"
                rel="noopener noreferrer"
              >
                Community
              </a>
            </Button>
            <Button asChild size="sm">
              <a
                href="https://www.dexaz.in/applications"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply to Mission 365"
              >
                Apply Now
              </a>
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass"
          >
            <div className="px-4 py-4">
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <Button
                    key={link.label}
                    variant="ghost"
                    size="sm"
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left"
                  >
                    {link.label}
                  </Button>
                ))}
                <Button asChild size="sm" className="w-full">
                  <a
                    href="https://www.dexaz.in/applications"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Apply to Mission 365"
                  >
                    Apply Now
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
