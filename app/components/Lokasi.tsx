"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const info = [
  { icon:"📍", label:"Alamat",     value:"Kotagede, Yogyakarta 55171" },
  { icon:"⏰", label:"Jam Buka",  value:"Setiap Hari · 09.00 – 23.00 WIB" },
  { icon:"⭐", label:"Rating",    value:"4.9 / 5 di Google Review" },
];

export default function Lokasi() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="lokasi" ref={ref} style={{ backgroundColor: "#F7F1E8", padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ display: "inline-block", background: "rgba(185,106,74,0.13)", borderRadius: 999,
            padding: "4px 16px", marginBottom: 12 }}>
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#B96A4A" }}>📍 Lokasi</span>
          </div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#4A332D", marginBottom: 10 }}>Kita di Kotagede 🏘</h2>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.6 }}>
            Di sudut Kotagede yang tenang. Mudah dicari, susah dilupakan.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "stretch" }}>

          {/* Info card */}
          <motion.div initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="paper-card"
            style={{ borderRadius: 24, padding: "28px 26px", display: "flex", flexDirection: "column", gap: 20 }}>

            {info.map((row, i) => (
              <div key={i}>
                <p style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 16, color: "#4A332D", marginBottom: 2 }}>
                  {row.icon} {row.label}
                </p>
                <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 14, color: "#7B5A46" }}>{row.value}</p>
              </div>
            ))}

            {/* Contacts */}
            <div>
              <p style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 16, color: "#4A332D", marginBottom: 8 }}>📱 Kontak</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <a href="https://wa.me/6285190078856" target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 14, color: "#738C63",
                    textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "opacity 0.15s" }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = "0.75")}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = "1")}>
                  💬 +62 851-9007-8856
                </a>
                <a href="https://www.instagram.com/lokanusakotagede/" target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 14, color: "#E37BB2",
                    textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "opacity 0.15s" }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = "0.75")}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = "1")}>
                  📸 @lokanusakotagede
                </a>
              </div>
            </div>

            {/* CTA */}
            <a href="https://www.google.com/maps/place/Lokanusa+Kotagede/@-7.8339409,110.399244,240m"
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: "auto",
                fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#fff",
                backgroundColor: "#4A332D", borderRadius: 999, textDecoration: "none",
                padding: "12px 24px", boxShadow: "0 4px 14px rgba(74,51,45,0.2)",
                transition: "transform 0.15s" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.04)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}>
              🗺 Gas ke Lokanusa
            </a>
          </motion.div>

          {/* Map */}
          <motion.div initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ borderRadius: 24, overflow: "hidden", minHeight: 320,
              boxShadow: "0 4px 24px rgba(74,51,45,0.1)", border: "1.5px solid rgba(74,51,45,0.1)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d481.46!2d110.399244!3d-7.833941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57eb06698ca9%3A0x50536ff0cf22c612!2sLokanusa%20Kotagede!5e0!3m2!1sid!2sid!4v1716000000000"
              width="100%" height="100%" style={{ border: 0, minHeight: 320, display: "block" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Lokanusa Kotagede Map" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
