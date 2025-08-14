import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  title: {
    default: "UONE PAY - Payment Gateway",
    template: "%s | UONE PAY",
  },
  description: "Solusi pembayaran digital cepat dan aman untuk bisnis Anda. Layanan payment gateway terpercaya dengan integrasi lengkap berbagai metode pembayaran.",
  keywords: [
    "payment gateway",
    "payment processor",
    "digital payment",
    "online payment",
    "e-commerce payment",
    "virtual account",
    "credit card payment",
    "e-wallet",
    "QRIS",
    "UONE PAY",
    "Indonesia payment",
    "business payment solution"
  ],
  authors: [{ name: "UONE PAY Team" }],
  creator: "UONE PAY",
  publisher: "UONE PAY",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://uonepay.id"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://uonepay.id",
    siteName: "UONE PAY",
    title: "UONE PAY - Payment Gateway Terpercaya",
    description: "Solusi pembayaran digital cepat dan aman untuk bisnis Anda. Integrasi lengkap berbagai metode pembayaran.",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "UONE PAY Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UONE PAY - Payment Gateway Terpercaya",
    description: "Solusi pembayaran digital cepat dan aman untuk bisnis Anda.",
    images: ["/images/Logo.png"],
    creator: "@uonepay",
    site: "@uonepay",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};
