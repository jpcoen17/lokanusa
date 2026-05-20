"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  { name:"Dinda R.",    handle:"@dindaaa.r", emoji:"🍵",
    text:"Tempatnya beneran bikin betah! Pas masuk langsung kerasa adem, banyak tanaman hijau. Vibe-nya kayak di film Ghibli 🌿 Teh rempahnya enak banget, dan mie letheknya mantap!" },
  { name:"Mas Bram",    handle:"@bramm.id",  emoji:"☕",
    text:"Kopi tubruknya dengan 'ampas kehidupan' beneran bikin senyum sendiri waktu baca menunya 😂 Tempatnya asik buat ngobrol lama-lama tanpa dikejar-kejar." },
  { name:"Fika & Teman",handle:"@fikaaas",   emoji:"🎉",
    text:"Private gathering di sini top banget! Tim Lokanusa sangat welcoming. Suasananya homey, makanannya enak, harganya pun masuk akal. Bakal balik lagi!" },
  { name:"Yoga Pradana",handle:"@yogaprad",  emoji:"🏠",
    text:"Soto ayamnya nagih parah. Kuahnya bening tapi kaya rasa. Plus teh poci aromawatinya bikin sore makin damai ✨ Lokanusa emang beda." },
  { name:"Mbak Tari",   handle:"@tari.jogja",emoji:"🌿",
    text:"Welcome drink-nya gratis dan bisa direfill! Plus view-nya dari meja makan langsung ke taman yang hijau. Nuansa rumah Jawa yang otentik banget." },
  { name:"Rizal A.",    handle:"@rizal.aja", emoji:"🍗",
    text:"Ayam bacem di sini juara! Manis gurihnya meresap sampai ke tulang. Kalau ke Kotagede, wajib mampir Lokanusa. Nggak bakal nyesel." },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ backgroundColor: "rgba(74,51,45,0.04)", padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ display: "inline-block", background: "rgba(115,140,99,0.13)", borderRadius: 999,
            padding: "4px 16px", marginBottom: 12 }}>
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#738C63" }}>💬 Kata Mereka</span>
          </div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#4A332D", marginBottom: 10 }}>Bukan Kita yang Bilang ✨</h2>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.6, maxWidth: 440, margin: "0 auto" }}>
            Rating 4.9/5 di Google. Tapi yang paling berharga adalah cerita dari orang-orang yang udah ngerasain.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.45 }}
              className="paper-card"
              style={{ borderRadius: 20, padding: "20px 18px", cursor: "default", transition: "transform 0.2s" }}
              whileHover={{ y: -3 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>{r.emoji}</span>
                <span style={{ fontSize: 12 }}>⭐⭐⭐⭐⭐</span>
              </div>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 13, color: "#4A332D", lineHeight: 1.7,
                fontStyle: "italic", marginBottom: 14 }}>"{r.text}"</p>
              <div>
                <p style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#4A332D" }}>{r.name}</p>
                <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 12, color: "#7B5A46" }}>{r.handle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
