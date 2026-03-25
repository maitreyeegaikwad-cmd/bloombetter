"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/mission", label: "Mission" },
  { href: "/games", label: "Games" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#E8E0F5]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo - Left */}
        <Link href="/" className="flex-shrink-0">
          <span className="text-2xl font-bold text-[#5B4B8A] lg:text-3xl">
            BloomBetter
          </span>
        </Link>

        {/* Desktop Navigation - Center */}
        <div className="hidden flex-1 items-center justify-center md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative py-2 text-base font-medium transition-colors duration-200 ${
                    isActiveLink(link.href)
                      ? "text-[#5B4B8A]"
                      : "text-[#6B5B8A] hover:text-[#5B4B8A]"
                  }`}
                >
                  {link.label}
                  {isActiveLink(link.href) && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#5B4B8A]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#5B4B8A] transition-colors hover:bg-[#F8F4FF] focus:outline-none focus:ring-2 focus:ring-[#5B4B8A] focus:ring-offset-2 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E8E0F5] bg-white md:hidden">
          <ul className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 ${
                    isActiveLink(link.href)
                      ? "bg-[#F8F4FF] text-[#5B4B8A]"
                      : "text-[#6B5B8A] hover:bg-[#F8F4FF] hover:text-[#5B4B8A]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
