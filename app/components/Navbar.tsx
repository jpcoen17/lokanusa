"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const links = [
  { label: "Home",    href: "#home" },
  { label: "Tentang", href: "#tentang" },
  { label: "Menu",    href: "#menu" },
  { label: "Suasana", href: "#suasana" },
  { label: "Acara",   href: "#acara" },
  { label: "Lokasi",  href: "#lokasi" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  return (
    <motion.nav
      initial={{ y: -70 }} animate={{ y: 0 }} transition={{ duration: 0.4 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: scrolled ? "rgba(247,241,232,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(74,51,45,0.09)" : "none",
        boxShadow: scrolled ? "0 2px 16px rgba(74,51,45,0.07)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>

        {/* Logo */}
        <button onClick={() => go("#home")}
          style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer" }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", overflow: "hidden",
            border: "2.5px solid #E37BB2", boxShadow: "0 2px 8px rgba(227,123,178,0.3)", flexShrink: 0 }}>
            <Image src="/images/logo.jpg" alt="Lokanusa" width={38} height={38} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <span style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 18, color: "#4A332D" }}
            className="hidden sm:inline">Lokanusa</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 2 }}>
          {links.map(l => (
            <button key={l.href} onClick={() => go(l.href)}
              style={{ fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 14,
                color: "#4A332D", background: "none", border: "none", cursor: "pointer",
                padding: "6px 14px", borderRadius: 999, transition: "background 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(227,123,178,0.13)")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <a href="https://wa.me/6285190078856" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 13,
              color: "#fff", backgroundColor: "#E37BB2", border: "none", cursor: "pointer",
              padding: "8px 18px", borderRadius: 999, display: "inline-flex", alignItems: "center",
              gap: 6, textDecoration: "none", boxShadow: "0 2px 10px rgba(227,123,178,0.35)",
              transition: "transform 0.15s, background 0.15s", whiteSpace: "nowrap" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
            Reservasi Yuk 🍵
          </a>

          {/* Hamburger */}
          <button onClick={() => setOpen(v => !v)} className="md:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 6,
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 5 }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ display: "block", height: 2, width: 22, backgroundColor: "#4A332D", borderRadius: 4,
                transition: "all 0.22s",
                transform: open ? (i===0 ? "rotate(45deg) translate(5px,5px)" : i===2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)") : "none",
                opacity: open && i===1 ? 0 : 1 }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}
            style={{ overflow: "hidden", backgroundColor: "rgba(247,241,232,0.98)",
              borderTop: "1px solid rgba(74,51,45,0.08)", padding: "8px 16px 12px" }}>
            {links.map(l => (
              <button key={l.href} onClick={() => go(l.href)}
                style={{ display: "block", width: "100%", textAlign: "left",
                  fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 15,
                  color: "#4A332D", background: "none", border: "none", cursor: "pointer",
                  padding: "10px 16px", borderRadius: 12, transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(227,123,178,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "none")}>
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
