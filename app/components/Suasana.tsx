"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const photos = [
  { src:"/images/photo3.jpg", label:"Vibes Ghibli",    caption:"Masuk ke Lokanusa kayak masuk ke film Ghibli 🌿", tall: true },
  { src:"/images/photo4.jpg", label:"Space Semi Outdoor", caption:"Duduk lesehan atau di meja, sama-sama bikin betah 🏠", tall: false },
  { src:"/images/photo6.jpg", label:"Tea House Bar",   caption:"Tea bar dengan rempah pilihan dari seluruh Nusantara ☕", tall: false },
  { src:"/images/photo2.jpg", label:"Tea Gathering",   caption:"Tea gathering yang bikin sore jadi istimewa 🌸", tall: true },
  { src:"/images/photo5.jpg", label:"Sudut Nyaman",    caption:"Sudut-sudut nyaman yang tersembunyi 🌱", tall: false },
  { src:"/images/photo1.jpg", label:"Kebaya & Budaya", caption:"Tempat yang menghargai budaya Nusantara ✨", tall: false },
];

export default function Suasana() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="suasana" ref={ref} style={{ backgroundColor: "#F7F1E8", padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ display: "inline-block", background: "rgba(115,140,99,0.13)", borderRadius: 999,
            padding: "4px 16px", marginBottom: 12 }}>
            <span style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 13, color: "#738C63" }}>📸 Suasana</span>
          </div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#4A332D", marginBottom: 10 }}>Kayak di Film Ghibli 🌿</h2>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 15, color: "#7B5A46", lineHeight: 1.6, maxWidth: 420, margin: "0 auto" }}>
            Pas masuk ke sini, bakal langsung ngerasa adem. Banyak tanaman hijau yang rimbun.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div style={{ columns: "2 280px", gap: 12 }}>
          {photos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.09, duration: 0.45 }}
              style={{ position: "relative", overflow: "hidden", borderRadius: 22, marginBottom: 12,
                breakInside: "avoid", cursor: "pointer" }}>
              <div style={{ position: "relative", width: "100%", paddingBottom: p.tall ? "140%" : "80%" }}>
                <Image src={p.src} alt={p.label} fill
                  style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                  sizes="(max-width:640px) 50vw, 33vw"
                  className="hover-zoom-img" />
                {/* Overlay */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(74,51,45,0.75) 0%, transparent 55%)",
                  display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 14 }}>
                  <p style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 2 }}>{p.label}</p>
                  <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.8)", lineHeight: 1.4 }}>{p.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* IG CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }} style={{ textAlign: "center", marginTop: 32 }}>
          <a href="https://www.instagram.com/lokanusakotagede/" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#fff",
              background: "linear-gradient(135deg, #E37BB2, #B96A4A)", borderRadius: 999,
              textDecoration: "none", padding: "12px 28px",
              boxShadow: "0 4px 16px rgba(227,123,178,0.3)", transition: "transform 0.15s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}>
            📸 Lihat lebih di @lokanusakotagede
          </a>
        </motion.div>
      </div>
    </section>
  );
}
