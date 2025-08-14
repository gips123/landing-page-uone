import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi tim UONE PAY untuk informasi lebih lanjut tentang layanan payment gateway kami. Dapatkan solusi pembayaran digital yang sesuai dengan kebutuhan bisnis Anda.",
  keywords: [
    "kontak UONE PAY",
    "hubungi UONE PAY",
    "customer service UONE PAY",
    "support UONE PAY",
    "informasi payment gateway",
    "demo payment gateway",
    "konsultasi pembayaran digital",
    "bantuan UONE PAY"
  ],
  openGraph: {
    title: "Kontak | UONE PAY",
    description: "Hubungi tim UONE PAY untuk informasi lebih lanjut tentang layanan payment gateway kami.",
    url: "https://uonepay.id/contact",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "Kontak UONE PAY",
      },
    ],
  },
  twitter: {
    title: "Kontak | UONE PAY",
    description: "Hubungi tim UONE PAY untuk informasi lebih lanjut tentang layanan payment gateway kami.",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
