import type { Metadata } from "next";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali UONE PAY lebih dekat. Solusi pembayaran digital terpercaya dengan teknologi modern dan sistem keamanan berlapis untuk transaksi yang cepat, aman, dan efisien.",
  keywords: [
    "tentang UONE PAY",
    "sejarah UONE PAY",
    "visi misi UONE PAY",
    "tim UONE PAY",
    "payment gateway Indonesia",
    "solusi pembayaran digital",
    "teknologi pembayaran",
    "keamanan transaksi digital"
  ],
  openGraph: {
    title: "Tentang Kami | UONE PAY",
    description: "Kenali UONE PAY lebih dekat. Solusi pembayaran digital terpercaya dengan teknologi modern dan sistem keamanan berlapis.",
    url: "https://uonepay.id/about",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "Tentang UONE PAY",
      },
    ],
  },
  twitter: {
    title: "Tentang Kami | UONE PAY",
    description: "Kenali UONE PAY lebih dekat. Solusi pembayaran digital terpercaya dengan teknologi modern dan sistem keamanan berlapis.",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
