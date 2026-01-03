import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Brands", href: "/brands" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
          isScrolled 
            ? "bg-background/90 backdrop-blur-md py-4 border-white/10 shadow-lg" 
            : "bg-transparent py-6"
        )}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="group relative z-50 flex items-center gap-4">
              <img src="/images/logo.png" alt="Blue Cilantro" className="h-10 md:h-12 w-auto transition-transform duration-300 group-hover:scale-110" />
              <div className="flex flex-col items-start">
                <span className="font-display text-xl md:text-2xl font-bold tracking-widest text-white group-hover:text-primary transition-colors duration-300">
                  BLUE CILANTRO
                </span>
                <span className="text-[9px] md:text-xs tracking-[0.3em] text-muted-foreground uppercase group-hover:text-white transition-colors duration-300">
                  Hospitality Group
                </span>
              </div>
            </a>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a
                  className={cn(
                    "text-sm font-medium tracking-widest uppercase hover:text-primary transition-all duration-300 relative group py-2",
                    location === link.href ? "text-primary" : "text-white/80"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full",
                    location === link.href ? "w-full" : ""
                  )} />
                </a>
              </Link>
            ))}
            <Button 
              variant="outline" 
              className="ml-4 border-primary text-primary hover:bg-primary hover:text-black transition-all duration-300 rounded-none px-6 tracking-widest uppercase text-xs font-bold"
              onClick={() => window.location.href = 'mailto:hello@bluecilantro.com'}
            >
              Get in Touch
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/95 z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <a
                className={cn(
                  "text-2xl font-display font-bold tracking-widest uppercase hover:text-primary transition-colors duration-300",
                  location === link.href ? "text-primary" : "text-white"
                )}
              >
                {link.name}
              </a>
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-grow pt-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"></div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-display text-2xl font-bold text-white mb-6 tracking-wider">BLUE CILANTRO</h3>
              <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
                Creating extraordinary dining experiences across diverse culinary traditions while maintaining the highest standards of excellence and hospitality.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg font-bold text-white mb-6 tracking-wider">CONTACT</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors duration-300">
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span>Grande Prairie, Alberta<br />Canada</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300">
                  <Phone size={18} className="shrink-0" />
                  <a href="tel:+17808828882">+1 (780) 882-8882</a>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300">
                  <Mail size={18} className="shrink-0" />
                  <a href="mailto:hello@bluecilantro.com">hello@bluecilantro.com</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-bold text-white mb-6 tracking-wider">NAVIGATION</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href}>
                      <a className="text-muted-foreground hover:text-primary transition-colors duration-300 uppercase text-sm tracking-wider">
                        {link.name}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground tracking-wider">
              © {new Date().getFullYear()} BLUE CILANTRO HOSPITALITY GROUP. ALL RIGHTS RESERVED.
            </p>
            <p className="text-xs text-muted-foreground tracking-wider">
              DESIGNED WITH EXCELLENCE IN ALBERTA.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
