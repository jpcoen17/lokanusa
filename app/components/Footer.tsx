"use client";

const links = ["Tentang", "Menu", "Suasana", "Acara", "Lokasi"];

export default function Footer() {
  const go = (id: string) => document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ backgroundColor: "#4A332D", color: "#F7F1E8", padding: "56px 24px 32px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>

        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, marginBottom: 40 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <img src="/images/logo.jpg" alt="Lokanusa" style={{ width: 44, height: 44, borderRadius: "50%",
                border: "2.5px solid #E37BB2", objectFit: "cover" }} />
              <div>
                <p style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 18, color: "#F7F1E8", lineHeight: 1.2 }}>Lokanusa</p>
                <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 11, color: "rgba(247,241,232,0.5)" }}>Kotagede, Yogyakarta</p>
              </div>
            </div>
            <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 13, color: "rgba(247,241,232,0.65)", lineHeight: 1.7, maxWidth: 240 }}>
              Satu Nusa, Ragam Rasa. Tea house dan resto hangat di sudut Kotagede. Tempat pulang untuk semua.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {[
                { href:"https://www.instagram.com/lokanusakotagede/", icon:"📸", hover:"#E37BB2" },
                { href:"https://wa.me/6285190078856",                  icon:"💬", hover:"#738C63" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width: 36, height: 36, borderRadius: "50%",
                    background: "rgba(247,241,232,0.1)", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 16, textDecoration: "none", transition: "background 0.2s" }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = s.hover)}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "rgba(247,241,232,0.1)")}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#F7F1E8", marginBottom: 14 }}>Info Tempat</h4>
            {["📍 Kotagede, Yogyakarta 55171","⏰ Buka Setiap Hari · 09.00–23.00","⭐ 4.9/5 di Google Review","📱 +62 851-9007-8856"].map((t, i) => (
              <p key={i} style={{ fontFamily: "Nunito, sans-serif", fontSize: 13, color: "rgba(247,241,232,0.6)", marginBottom: 6 }}>{t}</p>
            ))}
          </div>

          {/* Nav */}
          <div>
            <h4 style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#F7F1E8", marginBottom: 14 }}>Jelajahi</h4>
            {links.map(l => (
              <button key={l} onClick={() => go(l)}
                style={{ display: "block", background: "none", border: "none", cursor: "pointer",
                  fontFamily: "Nunito, sans-serif", fontSize: 13, color: "rgba(247,241,232,0.6)",
                  padding: "3px 0", marginBottom: 4, textAlign: "left", transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#E37BB2")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(247,241,232,0.6)")}>
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(247,241,232,0.1)", paddingTop: 22,
          display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 15, color: "#E37BB2" }}>
            "Pulangnya nanti, teh dulu sekarang ☕"
          </p>
          <p style={{ fontFamily: "Nunito, sans-serif", fontSize: 12, color: "rgba(247,241,232,0.35)" }}>
            © 2024 Lokanusa Kotagede · Dibuat dengan ❤ di Jogja
          </p>
        </div>
      </div>
    </footer>
  );
}
