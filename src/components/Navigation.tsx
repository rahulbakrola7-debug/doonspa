"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { signOut } from "@/auth/auth";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<{ name?: string | null; email?: string; role?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session
    const checkSession = async () => {
      try {
        const res = await fetch("/api/auth/signin");
        const data = await res.json();
        if (data.authenticated) {
          setUser(data.user);
        }
      } catch (err) {
        console.error("Failed to check session:", err);
      } finally {
        setLoading(false);
      }
    };
    checkSession();

    // Handle scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut({ redirectTo: "/" });
  };

  if (loading) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-foreground">
              DoonSpa
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-background/95 backdrop-blur-md border-b border-muted/30 shadow-sm" : "bg-background/80 backdrop-blur-md"
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-foreground flex items-center gap-2">
            <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5" />
              <path d="M2 17l10 5 10-5" />
            </svg>
            <span className="hidden sm:block">DoonSpa</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Side - Auth/Profile */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/my-account" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  My Account
                </Link>
                <Link href="/my-bookings" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  My Bookings
                </Link>
                {user.role === "ADMIN" && (
                  <Link href="/admin" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleSignOut}
                  className="btn-spa-secondary px-4 py-2 text-sm"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  Sign In
                </Link>
                <Link href="/signup" className="btn-spa-primary px-4 py-2 text-sm">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-muted/30 animate-slide-down">
            <nav className="flex flex-col gap-4">
              <Link href="/services" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                Services
              </Link>
              <Link href="/about" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                About Us
              </Link>
              <Link href="/contact" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                Contact
              </Link>
              <hr className="border-muted/30 my-2" />
              {user ? (
                <>
                  <Link href="/my-account" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                    My Account
                  </Link>
                  <Link href="/my-bookings" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                    My Bookings
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link href="/admin" className="text-base font-medium text-primary hover:text-primary/80 transition-colors px-2 py-2">
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="btn-spa-secondary w-full text-left px-2 py-2"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-base font-medium text-foreground hover:text-primary transition-colors px-2 py-2">
                    Sign In
                  </Link>
                  <Link href="/signup" className="btn-spa-primary px-2 py-2 text-center">
                    Get Started
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}