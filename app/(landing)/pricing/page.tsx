import type { Metadata } from "next";
import Pricing from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Produk & Integrasi",
  description: "Lihat integrasi dan channel pembayaran yang didukung UONE PAY. Virtual Account, Credit Card, E-Wallet, dan QRIS untuk bisnis Anda.",
  keywords: [
    "produk UONE PAY",
    "integrasi pembayaran",
    "channel pembayaran",
    "virtual account",
    "credit card payment",
    "e-wallet integration",
    "QRIS payment",
    "payment methods",
    "bank integration",
    "payment gateway features"
  ],
  openGraph: {
    title: "Produk & Integrasi | UONE PAY",
    description: "Lihat integrasi dan channel pembayaran yang didukung UONE PAY. Virtual Account, Credit Card, E-Wallet, dan QRIS untuk bisnis Anda.",
    url: "https://uonepay.id/pricing",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "Produk UONE PAY",
      },
    ],
  },
  twitter: {
    title: "Produk & Integrasi | UONE PAY",
    description: "Lihat integrasi dan channel pembayaran yang didukung UONE PAY. Virtual Account, Credit Card, E-Wallet, dan QRIS untuk bisnis Anda.",
  },
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <main>
      <Pricing />
    </main>
  );
}
