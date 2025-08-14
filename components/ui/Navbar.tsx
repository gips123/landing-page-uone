"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "./Button";
import { Logo } from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Logo />

        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link href="/" className="hover:text-burnt">Beranda</Link>
          <Link href="/about" className="hover:text-burnt">Tentang Kami</Link>
          <Link href="/pricing" className="hover:text-burnt">Produk</Link>
          <Link href="/contact" className="hover:text-burnt">Kontak</Link>
          <Button onClick={() => document.getElementById("register-trigger")?.click()}>
            Registrasi
          </Button>
        </nav>

        <button
          aria-label="Buka menu"
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between h-16 px-4 border-b">
            <span className="text-lg font-bold text-gray-900">Menu</span>
            <button
              className="text-2xl text-gray-600 hover:text-gray-900"
              aria-label="Tutup menu"
              onClick={() => setOpen(false)}
            >
              &times;
            </button>
          </div>
          <nav className="flex flex-col">
            <Link href="/" className="px-4 py-3 border-b hover:bg-gray-50">Beranda</Link>
            <Link href="/about" className="px-4 py-3 border-b hover:bg-gray-50">Tentang Kami</Link>
            <Link href="/pricing" className="px-4 py-3 border-b hover:bg-gray-50">Produk</Link>
            <Link href="/contact" className="px-4 py-3 border-b hover:bg-gray-50">Kontak</Link>
            <button
              onClick={() => {
                setOpen(false);
                document.getElementById("register-trigger")?.click();
              }}
              className="px-4 py-3 text-left hover:bg-gray-50"
            >
              Registrasi
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
