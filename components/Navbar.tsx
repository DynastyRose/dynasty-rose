"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">

        {/* Logo */}
<a href="#home" className="cursor-pointer">
  <Image
    src="/logo-white.png"
    alt="Dynasty Rose International"
    width={160}
    height={50}
    priority
  />
</a>
        {/* Desktop Navigation */}
        <div className="hidden gap-8 text-sm font-medium text-white lg:flex">
          <a href="#home" className="transition hover:text-yellow-300">
            Home
          </a>

          <a href="#about" className="transition hover:text-yellow-300">
            About
          </a>

          <a href="#services" className="transition hover:text-yellow-300">
            Services
          </a>

          <a href="#industries" className="transition hover:text-yellow-300">
            Industries
          </a>

          <a href="#projects" className="transition hover:text-yellow-300">
            Projects
          </a>

          <a href="#contact" className="transition hover:text-yellow-300">
            Contact
          </a>
        </div>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0B1F3A] lg:block"
        >
          Discuss Your Project
        </a>

        {/* Mobile Hamburger */}
{/* Mobile Hamburger */}
<button
  type="button"
  onClick={() => setMenuOpen((open) => !open)}
  className="relative z-[100] text-3xl text-white lg:hidden"
  aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
>
  {menuOpen ? "✕" : "☰"}
</button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-[#0B1F3A]/95 px-8 py-6 text-white lg:hidden">
          <div className="flex flex-col gap-6">

           <a href="#home" onClick={() => setMenuOpen(false)}>
  Home
</a>

<a href="#about" onClick={() => setMenuOpen(false)}>
  About
</a>

<a href="#services" onClick={() => setMenuOpen(false)}>
  Services
</a>

<a href="#industries" onClick={() => setMenuOpen(false)}>
  Industries
</a>

<a href="#projects" onClick={() => setMenuOpen(false)}>
  Projects
</a>

<a href="#contact" onClick={() => setMenuOpen(false)}>
  Contact
</a>

          </div>
        </div>
      )}
    </nav>
  );
}