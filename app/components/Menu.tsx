"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const menuData = [
  { id:"pagi",    icon:"🌅", label:"Pagi Siyang",    fullLabel:"Daharan Pagi Siyang",   color:"#B96A4A",
    items:[
      { name:"Soto Ayam", note:"hangatnya bikin lupa galau 🍲", price:"Rp 18.000" },
      { name:"Soto Sapi", note:"kaldu pekat dari daging sapi pilihan 🐄", price:"Rp 22.000" },
    ]},
  { id:"lokanusa",icon:"🍽", label:"Daharan",        fullLabel:"Daharan Lokanusa",      color:"#738C63",
    items:[
      { name:"Ayam Bacem",           note:"manis gurih meresap sampai tulang 🍯",  price:"Rp 20.000" },
      { name:"Ayam Areh",            note:"kuah areh yang bikin nagih",            price:"Rp 22.000" },
      { name:"Ayam Goreng Ketumbar", note:"renyah di luar, juicy di dalam ✨",     price:"Rp 20.000" },
      { name:"Telur Mawut",          note:"telur orak arik ala warung mbah",       price:"Rp 12.000" },
    ]},
  { id:"mie",    icon:"🍜", label:"Bakmian",         fullLabel:"Per-Bakmian Duniawi",   color:"#E37BB2",
    items:[
      { name:"Mie Lethek Godhok", note:"mie singkong asli Bantul, berkuah 🌾",         price:"Rp 18.000" },
      { name:"Mie Lethek Goreng", note:"digoreng kering, kriuk yang bikin balik lagi",  price:"Rp 18.000" },
      { name:"Mie Bihun Godhok",  note:"bihun lembut berkuah bening segar",            price:"Rp 16.000" },
      { name:"Mie Bihun Goreng",  note:"simple tapi bikin kangen 🔥",                  price:"Rp 16.000" },
    ]},
  { id:"sareng", icon:"👨‍👩‍👧", label:"Sareng",       fullLabel:"Daharan Sareng-Sareng", color:"#B96A4A",
    items:[
      { name:"Paket Ingkung Ayam", note:"ayam utuh ala bancakan Jawa, cocok buat kumpul 🏠", price:"Hubungi Kami" },
    ]},
  { id:"jajanan",icon:"🍟", label:"Jajanan",         fullLabel:"Jajanan",               color:"#7B5A46",
    items:[
      { name:"Pisang Semut",    note:"pisang goreng topping gula merah manis 🍌",   price:"Rp 12.000" },
      { name:"Singkong Goreng", note:"gurih renyah cocok buat ngobrol",             price:"Rp 10.000" },
      { name:"Tahu Cocol",      note:"tahu lembut + sambel kacang = duet sempurna", price:"Rp 10.000" },
      { name:"Tempe Cocol",     note:"tempe renyah + saus kacang ✨",               price:"Rp 10.000" },
    ]},
  { id:"jamu",   icon:"🌿", label:"Jejamuan",        fullLabel:"Jejamuan",              color:"#738C63",
    items:[
      { name:"Beer Jawa",    note:"bukan bir beneran! sehat dan segar 🫚",           price:"Rp 12.000" },
      { name:"Beras Kencur", note:"jamu klasik yang bikin badan hangat",             price:"Rp 12.000" },
      { name:"Kunir Asem",   note:"asam manis yang menyegarkan",                    price:"Rp 12.000" },
      { name:"Susu Rempah",  note:"susu hangat sentuhan rempah Nusantara 🥛",       price:"Rp 15.000" },
      { name:"Dawet",        note:"dawet asli, seger banget di siang hari",         price:"Rp 12.000" },
      { name:"Cincau",       note:"cincau hitam seger yang bikin adem",             price:"Rp 10.000" },
    ]},
  { id:"kopi",   icon:"☕", label:"Kopi",            fullLabel:"Kops-Kopsan",           color:"#F7F1E8",
    items:[
      { name:"Kops Meneer",  note:"kopi susu ala tuan Belanda, tapi tetep Jawa 😄", price:"Rp 18.000" },
      { name:"Kops Dhemang", note:"kopi untuk kamu yang hidupnya berat",            price:"Rp 18.000" },
      { name:"Kops Klasik",  note:"klasik saja. tidak perlu ribet.",                price:"Rp 15.000" },
      { name:"Kops Noni",    note:"kopi manis dengan sentuhan susu noni ✨",        price:"Rp 18.000" },
      { name:"Kopi Tubruk",  note:"dengan ampas kehidupan ☕",                      price:"Rp 12.000" },
      { name:"Kopi Rempah",  note:"kopi + cengkeh + kayu manis = mood booster",    price:"Rp 15.000" },
    ]},
  { id:"teh",    icon:"🍵", label:"Teh",             fullLabel:"Pa Teh an",             color:"#E37BB2",
    items:[
      { name:"Teh Poci Mount-Tea",     note:"segar bak mendaki gunung 🏔",               price:"Rp 12.000" },
      { name:"Teh Poci Rosellawati",   note:"rosella cantik, warnanya pink bikin happy",  price:"Rp 15.000" },
      { name:"Teh Poci Aromawati",     note:"wangi melati bikin sore jadi puisi 🌸",     price:"Rp 12.000" },
      { name:"Teh Poci Tapi Aku Suka", note:"teh rahasia yang bikin penasaran 🤫",       price:"Rp 13.000" },
      { name:"Teh Poci Telang",        note:"biru cantik dari bunga telang 💙",           price:"Rp 15.000" },
      { name:"Teh Rempah",             note:"teh + rempah = pelukan dalam gelas 🤗",     price:"Rp 15.000" },
      { name:"Teh Tarik",              note:"ditarik dengan cinta, disajikan hangat",    price:"Rp 14.000" },
    ]},
];

export default function Menu() {
  const [active, setActive] = useState("pagi");
  const ref     = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once: true, margin: "-80px" });
  const cat     = menuData.find(m => m.id === active)!;

  // Auto-scroll active tab into view when it changes
  useEffect(() => {
    if (!tabsRef.current) return;
    const btn = tabsRef.current.querySelector(`[data-id="${active}"]`) as HTMLElement | null;
    btn?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  return (
    <section id="menu" ref={ref} style={{ backgroundColor: "#4A332D", padding: "80px 0" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>

        {/* ── Header ── */}
        <motion.div initial={{ opacity:0, y:30 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }} style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ display:"inline-block", background:"rgba(227,123,178,0.18)",
            borderRadius:999, padding:"4px 16px", marginBottom:12 }}>
            <span style={{ fontFamily:"Nunito,sans-serif", fontWeight:700, fontSize:13, color:"#E37BB2" }}>📋 Buku Menu</span>
          </div>
          <h2 style={{ fontFamily:"'Baloo 2',cursive", fontWeight:800,
            fontSize:"clamp(2rem,5vw,3rem)", color:"#F7F1E8", marginBottom:8 }}>
            Menu Lokanusa
          </h2>
          <p style={{ fontFamily:"Nunito,sans-serif", fontSize:14, color:"rgba(247,241,232,0.55)" }}>
            Semua dibuat dengan cinta. Dan sedikit rempah. Oke, banyak rempah. 🌶
          </p>
        </motion.div>

        {/* ── Tab strip ──
            flexWrap:"wrap" → tabs go to a second row on desktop before overflowing
            overflowX:"auto" → scroll on very small screens as last resort            */}
        <motion.div initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}} transition={{ delay:0.2 }}>
          <div
            ref={tabsRef}
            style={{
              display: "flex",
              flexWrap: "wrap",        /* ← key fix: wrap to next line on desktop */
              gap: 8,
              overflowX: "auto",      /* scroll only when truly needed (very narrow) */
              paddingBottom: 4,
              marginBottom: 28,
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {menuData.map(m => {
              const on = active === m.id;
              return (
                <button
                  key={m.id}
                  data-id={m.id}
                  onClick={() => setActive(m.id)}
                  style={{
                    flexShrink: 0,
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontFamily: "Nunito,sans-serif", fontWeight: 700, fontSize: 13,
                    whiteSpace: "nowrap",
                    padding: "7px 15px", borderRadius: 999, cursor: "pointer",
                    transition: "all 0.2s",
                    backgroundColor: on ? "#E37BB2" : "transparent",
                    color: on ? "#fff" : "rgba(247,241,232,0.65)",
                    border: on ? "2px solid #E37BB2" : "2px solid rgba(247,241,232,0.2)",
                    boxShadow: on ? "0 2px 10px rgba(227,123,178,0.35)" : "none",
                    transform: on ? "scale(1.04)" : "scale(1)",
                  }}
                >
                  <span style={{ fontSize: 15 }}>{m.icon}</span>
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Active category items ── */}
        <motion.div key={active} initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.28 }}>

          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
            <span style={{ fontSize:26 }}>{cat.icon}</span>
            <h3 style={{ fontFamily:"'Baloo 2',cursive", fontWeight:700, fontSize:20, color:"#F7F1E8" }}>
              {cat.fullLabel}
            </h3>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
            gap: 10,
          }}>
            {cat.items.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                transition={{ delay: i * 0.055 }}
                style={{
                  background: "rgba(247,241,232,0.07)",
                  border: "1px solid rgba(247,241,232,0.13)",
                  borderRadius: 16, padding: "14px 15px",
                  display: "flex", justifyContent: "space-between",
                  alignItems: "flex-start", gap: 12,
                  minWidth: 0, cursor: "default", transition: "all 0.18s",
                }}
                whileHover={{ backgroundColor:"rgba(247,241,232,0.13)", borderColor:"rgba(227,123,178,0.45)" }}>
                <div style={{ minWidth:0, flex:1 }}>
                  <p style={{ fontFamily:"'Baloo 2',cursive", fontWeight:700, fontSize:14,
                    color:"#F7F1E8", marginBottom:3 }}>
                    {item.name}
                  </p>
                  <p style={{ fontFamily:"Nunito,sans-serif", fontSize:12,
                    color:"rgba(247,241,232,0.45)", fontStyle:"italic", lineHeight:1.4 }}>
                    {item.note}
                  </p>
                </div>
                <span style={{
                  fontFamily:"Nunito,sans-serif", fontWeight:700, fontSize:11,
                  color:"#E37BB2", background:"rgba(227,123,178,0.15)",
                  borderRadius:999, padding:"3px 9px",
                  flexShrink:0, whiteSpace:"nowrap", marginTop:2,
                }}>
                  {item.price}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div style={{ textAlign:"center", marginTop:40 }}>
          <p style={{ fontFamily:"Nunito,sans-serif", fontSize:12,
            color:"rgba(247,241,232,0.38)", marginBottom:14 }}>
            Menu dapat berubah sewaktu-waktu · harga belum termasuk pajak
          </p>
          <a href="https://wa.me/6285190078856" target="_blank" rel="noopener noreferrer"
            style={{
              display:"inline-flex", alignItems:"center", gap:8,
              fontFamily:"'Baloo 2',cursive", fontWeight:700, fontSize:15,
              color:"#fff", backgroundColor:"#E37BB2", borderRadius:999,
              textDecoration:"none", padding:"12px 28px",
              boxShadow:"0 4px 16px rgba(227,123,178,0.3)", transition:"transform 0.15s",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform="scale(1.05)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform="scale(1)")}>
            📱 Pesan via WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
