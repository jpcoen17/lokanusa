"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  { icon:"🫖", title:"Tea Party",         tag:"Rutin",      color:"#E37BB2",
    desc:"Duduk bareng, nikmatin teh, sambil dengerin musik akustik yang bikin sore jadi hangat." },
  { icon:"🎨", title:"Workshop Kreatif",  tag:"Event",      color:"#738C63",
    desc:"Workshop batik, merangkai bunga, atau kerajinan tangan lainnya. Belajar sambil ngopi." },
  { icon:"☕", title:"Nongkrong Santai",  tag:"Setiap Hari",color:"#B96A4A",
    desc:"Nggak perlu acara. Datang aja, teh udah nunggu. Lokanusa selalu buka buat kamu." },
  { icon:"🤝", title:"Komunitas",         tag:"Komunitas",  color:"#7B5A46",
    desc:"Lokanusa jadi rumah untuk komunitas Jogja. Dari diskusi buku sampai meet-up kreatif." },
  { icon:"🎉", title:"Private Gathering", tag:"Reservasi",  color:"#E37BB2",
    desc:"Ulang tahun, arisan, reuni, atau sekedar kumpul dengan orang-orang tersayang." },
];

export default function Acara() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="acara" ref={ref} style={{ backgroundColor: "#F7F1E8", padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ display: "inline-block", background: "rgba(227,123,178,0.13)", borderRadius: 999,
            padding: "4px 16px", marginBottom: 12 }}>
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#E37BB2" }}>🎉 Acara & Kegiatan</span>
          </div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#4A332D", marginBottom: 10 }}>Selalu Ada yang Seru</h2>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.6, maxWidth: 440, margin: "0 auto" }}>
            Lokanusa bukan cuma tempat makan. Ini ruang komunal (creative space) buat semua kegiatan.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14, marginBottom: 28 }}>
          {events.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.45 }}
              className="paper-card"
              style={{ borderRadius: 22, padding: "22px 20px", cursor: "default", transition: "transform 0.2s" }}
              whileHover={{ y: -4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <span style={{ fontSize: 36 }}>{e.icon}</span>
                <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 11,
                  color: e.color, background: `${e.color}18`, borderRadius: 999, padding: "3px 10px" }}>{e.tag}</span>
              </div>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 19, color: "#4A332D", marginBottom: 6 }}>{e.title}</h3>
              <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 13, color: "#7B5A46", lineHeight: 1.65 }}>{e.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Sayembara banner */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55 }}
          style={{ background: "rgba(227,123,178,0.09)", border: "2px solid rgba(227,123,178,0.22)",
            borderRadius: 24, padding: "28px 24px", textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 22, color: "#4A332D", marginBottom: 8 }}>
            ✨ Sayembara Lokanusa
          </h3>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 14, color: "#7B5A46", marginBottom: 18, maxWidth: 380, margin: "0 auto 18px" }}>
            Ada sayembara menarik dari Lokanusa! Ikut dan menangkan hadiah spesial dari kami.
          </p>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfhxhoE3mfYUHJ52C3wNBYDBNd7_vLTdLyAPgCxEx4FsCP98g/viewform"
            target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#fff",
              backgroundColor: "#E37BB2", borderRadius: 999, textDecoration: "none",
              padding: "11px 26px", boxShadow: "0 4px 14px rgba(227,123,178,0.3)",
              transition: "transform 0.15s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}>
            Ikut Sayembara 🎁
          </a>
        </motion.div>
      </div>
    </section>
  );
}
