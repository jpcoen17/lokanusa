import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lokanusa Kotagede — Satu Nusa, Ragam Rasa",
  description: "Tempat makan, ngeteh, dan bercengkrama di sudut Kotagede. Tea house & resto dengan suasana rumah Jawa yang hangat dan nyaman.",
  keywords: "Lokanusa Kotagede, Cafe Kotagede, Tea House Jogja, Tempat Nongkrong Kotagede, Kuliner Kotagede",
  openGraph: {
    title: "Lokanusa Kotagede — Satu Nusa, Ragam Rasa",
    description: "Tempat makan, ngeteh, dan bercengkrama di sudut Kotagede.",
    url: "https://lokanusakotagede.com",
    siteName: "Lokanusa Kotagede",
    images: [{ url: "/images/logo.jpg" }],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
