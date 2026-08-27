"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { User } from "@supabase/supabase-js";

type Props = {
  user: User | null;
};

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Packages",
    href: "/packages",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
];

export default function HeaderClient({ user }: Props) {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-blue-600"
          onClick={closeMenu}
        >
          TravelEase
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isActive(link.href)
                  ? "font-semibold text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden md:block">
                        <div className="flex items-center gap-3">
            {user ? (
                <Link
                href="/account"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                My Account
                </Link>
            ) : (
                <>
                <Link
                    href="/login"
                    className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
                >
                    Login
                </Link>

                <Link
                    href="/signup"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Sign Up
                </Link>
                </>
            )}
            </div>
        </div>

        {/* Mobile Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          className="rounded-md p-2 transition hover:bg-gray-100 md:hidden"
        >
          {mobileMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t bg-white md:hidden">
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`rounded-md px-2 py-3 transition-colors ${
                  isActive(link.href)
                    ? "bg-blue-50 font-semibold text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-4 border-t pt-4">

                <div className="flex items-center gap-3">
  {user ? (
    <Link
      href="/account"
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      My Account
    </Link>
  ) : (
    <>
      <Link
        href="/login"
        className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
      >
        Login
      </Link>

      <Link
        href="/signup"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Sign Up
      </Link>
    </>
  )}
</div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}