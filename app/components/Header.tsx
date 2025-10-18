// ...existing code...
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiOutlineClose } from 'react-icons/ai'

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="py-6 px-4 flex items-center justify-between relative">
      <Link href="/" className="text-lg font-bold">
        DY.
      </Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex gap-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${
              path === item.href ? "font-semibold" : "text-neutral-500"
            } hover:text-neutral-900 transition`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
        aria-label="Toggle navigation"
        className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-300"
      >
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-white/95 backdrop-blur-sm p-6 pt-20">
          <div className="flex items-start justify-between mb-6">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="text-lg font-bold text-neutral-900"
            >
              DY.
            </Link>

            <button
              onClick={() => setOpen(false)}
              aria-label="Cancel"
              className="text-neutral-500 hover:text-neutral-900 px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-300"
            >
             <AiOutlineClose className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-lg ${
                  path === item.href
                    ? "font-semibold text-neutral-900"
                    : "text-neutral-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
// ...existing code...
