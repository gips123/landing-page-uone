"use client";

import Image from "next/image";
import DiagonalStripes from "@/components/particles/DiagonalStripes";
import { Container } from "@/components/ui/Container";
import LinkButton from "@/components/ui/LinkButton";

export default function Hero() {
  return (
    <section className="pt-24 min-h-screen relative overflow-hidden bg-cream flex items-center">
      <DiagonalStripes opacity={0.1} />
      <Container className="relative z-10 flex flex-col md:flex-row items-center">
        <div className="flex-1 mb-8 md:mb-0 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Solusi Pembayaran Digital yang Cepat & Aman
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            UONE PAY menyediakan layanan payment gateway terpercaya untuk membantu bisnis Anda
            bertransaksi dengan mudah, cepat, dan aman di seluruh dunia.
          </p>
          <div className="mt-6">
            <LinkButton href="/pricing">Pelajari Lebih Lanjut</LinkButton>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <Image src="/images/hero.png" alt="Payment" width={560} height={380} className="rounded-lg h-auto w-auto" />
        </div>
      </Container>
    </section>
  );
}
