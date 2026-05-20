"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const cards = [
  { emoji: "🍵", title: "Ngeteh Dulu", desc: "Hidup terlalu cepat untuk tidak duduk sebentar. Sini, teh dulu.", accent: "#E37BB2", bg: "rgba(227,123,178,0.08)", border: "rgba(227,123,178,0.25)" },
  { emoji: "🌶", title: "Penuh Rempah", desc: "Masakan hangat yang dimasak dengan rasa, bukan sekadar isi perut.", accent: "#B96A4A", bg: "rgba(185,106,74,0.08)", border: "rgba(185,106,74,0.25)" },
  { emoji: "🏠", title: "Serasa Pulang", desc: "Datang sendiri atau rame-rame tetap nyaman. Ini bukan restoran, ini rumah.", accent: "#738C63", bg: "rgba(115,140,99,0.08)", border: "rgba(115,140,99,0.25)" },
];

const chips = ["📆 Buka Setiap Hari", "⏰ 09.00 – 23.00 WIB", "⭐ 4.9/5 Google", "📍 Kotagede, Yogyakarta"];

export default function Tentang() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tentang" ref={ref} style={{ backgroundColor: "#F7F1E8", padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ display: "inline-block", background: "rgba(74,51,45,0.07)", borderRadius: 999,
            padding: "4px 16px", marginBottom: 12 }}>
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#7B5A46" }}>🌿 Tentang Kami</span>
          </div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#4A332D", marginBottom: 12 }}>Kenapa Lokanusa?</h2>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 16, color: "#7B5A46", lineHeight: 1.65, maxWidth: 480, margin: "0 auto" }}>
            Karena kadang kamu butuh tempat yang bikin napas lega. Tempat yang terasa seperti pulang.
          </p>
        </motion.div>

        {/* Story block */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="paper-card"
          style={{ borderRadius: 28, padding: "28px 32px", marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
            <span style={{ fontSize: 52, lineHeight: 1 }}>🏡</span>
            <div style={{ flex: 1, minWidth: 240 }}>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 22, color: "#4A332D", marginBottom: 8 }}>
                Satu Loka, Ragam Nusa
              </h3>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.7, marginBottom: 10 }}>
                Lokanusa lahir dari keinginan sederhana: bikin tempat yang <em>nyaman banget</em>. Di sudut Kotagede yang penuh sejarah,
                kita hadir sebagai rumah singgah — dengan menu Nusantara yang hangat, teh rempah yang wangi,
                dan suasana yang bikin betah berlama-lama.
              </p>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.7 }}>
                Rating 4.9/5 di Google Review bukan karena kita fancy. Tapi karena orang-orang yang datang merasa{" "}
                <strong style={{ color: "#B96A4A" }}>dipulangkan</strong>.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
                {chips.map((c, i) => (
                  <span key={i} style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 12,
                    color: "#4A332D", background: "#F7F1E8", border: "1px solid rgba(74,51,45,0.13)",
                    borderRadius: 999, padding: "4px 12px" }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {cards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
              style={{ background: card.bg, border: `2px solid ${card.border}`, borderRadius: 24,
                padding: "24px 22px", cursor: "default", transition: "transform 0.2s" }}
              whileHover={{ y: -4 }}>
              <div style={{ fontSize: 38, marginBottom: 10 }}>{card.emoji}</div>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 19,
                color: card.accent, marginBottom: 6 }}>{card.title}</h3>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 14, color: "#7B5A46", lineHeight: 1.65 }}>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
