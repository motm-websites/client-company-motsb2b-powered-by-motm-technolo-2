import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled ? "bg-[#050B16]/90 backdrop-blur-md border-[#142E47]/50 py-3" : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center z-50 h-10 hover:opacity-90 transition-opacity" aria-label="MOTSB2B home">
          <div className="h-10 w-auto flex items-center">
            <img
              src="/logo.png"
              alt="MOTSB2B"
              className="h-10 w-auto object-contain"
              style={{ maxHeight: "40px" }}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-medium transition-colors relative ${
                location === link.href ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
              {location === link.href && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#0B7C86] rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-[#050B16] z-40 pt-24 px-6 flex flex-col gap-6 md:hidden h-[100dvh]">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-2xl font-display font-medium ${
                  location === link.href ? "text-white" : "text-white/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-8 pt-8 border-t border-[#142E47]">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">Get a B2B Pipeline Plan</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
