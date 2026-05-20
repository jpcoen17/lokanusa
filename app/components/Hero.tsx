"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" style={{
      position: "relative", minHeight: "100vh", display: "flex",
      alignItems: "center", justifyContent: "center",
      backgroundColor: "#F7F1E8", overflow: "hidden",
    }}>
      {/* BG blobs */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -60, left: -60, width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(227,123,178,0.18), transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -80, right: -80, width: 360, height: 360, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(115,140,99,0.14), transparent 70%)" }} />
        <div style={{ position: "absolute", top: "40%", right: "20%", width: 260, height: 260, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(185,106,74,0.10), transparent 70%)" }} />
      </div>

      {/* Doodle rings */}
      <svg aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.05, pointerEvents: "none" }}>
        <circle cx="8%" cy="14%" r="65" fill="none" stroke="#4A332D" strokeWidth="2" strokeDasharray="8 5"/>
        <circle cx="92%" cy="76%" r="105" fill="none" stroke="#4A332D" strokeWidth="1.5" strokeDasharray="6 6"/>
        <circle cx="18%" cy="82%" r="38" fill="none" stroke="#738C63" strokeWidth="1.5" strokeDasharray="4 5"/>
      </svg>

      {/* Floating leaves */}
      <span aria-hidden className="leaf-float-1" style={{ position: "absolute", top: "14%", left: "12%", fontSize: 28, opacity: 0.5 }}>🌿</span>
      <span aria-hidden className="leaf-float-2" style={{ position: "absolute", top: "30%", right: "10%", fontSize: 22, opacity: 0.4 }}>🍃</span>
      <span aria-hidden className="leaf-float-3" style={{ position: "absolute", bottom: "22%", left: "30%", fontSize: 20, opacity: 0.35 }}>🌱</span>

      {/* Floating badges — desktop only */}
      {[
        { icon: "☕", label: "teh poci",        top: "18%",  right: "8%",  cls: "badge-float" },
        { icon: "🌿", label: "rempah asli",     top: "34%",  left: "5%",   cls: "badge-float-2" },
        { icon: "🏠", label: "rumah rasa",      bottom: "30%",right: "7%", cls: "badge-float-3" },
        { icon: "✨", label: "nongkrong santai",bottom: "20%",left: "6%",  cls: "badge-float-4" },
      ].map((b, i) => (
        <div key={i} aria-hidden className={`${b.cls} hidden lg:flex`}
          style={{ position: "absolute", top: b.top, bottom: (b as any).bottom, left: (b as any).left, right: (b as any).right,
            alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.82)", backdropFilter: "blur(8px)",
            border: "1px solid rgba(74,51,45,0.13)", borderRadius: 16,
            padding: "6px 12px", boxShadow: "0 2px 10px rgba(74,51,45,0.07)", zIndex: 10 }}>
          <span style={{ fontSize: 16 }}>{b.icon}</span>
          <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 12, color: "#4A332D", whiteSpace: "nowrap" }}>{b.label}</span>
        </div>
      ))}

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column",
        alignItems: "center", textAlign: "center", padding: "100px 24px 60px", maxWidth: 700, width: "100%", margin: "0 auto" }}>

        {/* Logo circle */}
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ width: 112, height: 112, borderRadius: "50%", overflow: "hidden",
            border: "4px solid #fff", boxShadow: "0 8px 32px rgba(74,51,45,0.18)", marginBottom: 12 }}>
          <Image src="/images/logo.jpg" alt="Lokanusa" width={112} height={112}
            style={{ width: "100%", height: "100%", objectFit: "cover" }} priority />
        </motion.div>

        {/* Steam */}
        <div aria-hidden style={{ height: 32, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 5, marginBottom: 8 }}>
          {[{ cls: "steam-1", w: 4, h: 22 }, { cls: "steam-2", w: 5, h: 28 }, { cls: "steam-3", w: 4, h: 18 }].map((s, i) => (
            <div key={i} className={s.cls}
              style={{ width: s.w, height: s.h, borderRadius: 99,
                background: "linear-gradient(to top, rgba(185,106,74,0.5), transparent)" }} />
          ))}
        </div>

        {/* Pill */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 18,
            background: "rgba(227,123,178,0.12)", border: "1px solid rgba(227,123,178,0.28)",
            borderRadius: 999, padding: "6px 18px" }}>
          <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#B96A4A" }}>
            🍵 Tea House &amp; Resto · Kotagede, Yogyakarta
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.55 }}
          style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#4A332D", lineHeight: 1.15,
            fontSize: "clamp(2.4rem, 7vw, 4.5rem)", marginBottom: 16 }}>
          Satu Nusa,{" "}
          <span style={{ color: "#E37BB2", position: "relative", display: "inline-block" }}>
            Ragam Rasa
            <svg style={{ position: "absolute", bottom: -4, left: 0, width: "100%" }} height="6" viewBox="0 0 220 6" fill="none" aria-hidden>
              <path d="M2 4 Q55 1 110 4 Q165 7 218 3" stroke="#E37BB2" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            </svg>
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}
          style={{ fontFamily: "Nunito, sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
            color: "#7B5A46", lineHeight: 1.65, marginBottom: 32, maxWidth: 500 }}>
          Tempat makan, ngeteh, dan bercengkrama di sudut Kotagede. Masuk dulu, duduk dulu, sambil teh panas mengepul. 🏠
        </motion.p>

        {/* Buttons */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => go("#menu")}
            style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15,
              color: "#fff", backgroundColor: "#4A332D", border: "none", cursor: "pointer",
              padding: "13px 32px", borderRadius: 999, boxShadow: "0 4px 16px rgba(74,51,45,0.22)",
              transition: "transform 0.15s", display: "inline-flex", alignItems: "center", gap: 6 }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
            Lihat Menu 🍜
          </button>
          <a href="https://wa.me/6285190078856" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15,
              color: "#fff", backgroundColor: "#E37BB2", border: "none", cursor: "pointer",
              padding: "13px 32px", borderRadius: 999, boxShadow: "0 4px 16px rgba(227,123,178,0.35)",
              transition: "transform 0.15s", display: "inline-flex", alignItems: "center", gap: 6,
              textDecoration: "none" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}>
            Reservasi Yuk ✨
          </a>
        </motion.div>

        {/* Rating */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
          style={{ marginTop: 24, fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 13, color: "#7B5A46" }}>
          ⭐⭐⭐⭐⭐ &nbsp;4.9/5 di Google Review
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}
        style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)" }}>
        <div style={{ width: 24, height: 40, border: "2px solid rgba(74,51,45,0.22)", borderRadius: 12,
          display: "flex", justifyContent: "center", paddingTop: 6 }}>
          <div style={{ width: 5, height: 10, borderRadius: 5, backgroundColor: "rgba(185,106,74,0.4)" }} />
        </div>
      </motion.div>
    </section>
  );
}
