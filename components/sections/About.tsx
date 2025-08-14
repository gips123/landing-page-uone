import Image from "next/image";
import { Container } from "@/components/ui/Container";

export default function About() {
  return (
    <section className="py-16 bg-gray-50">
      <Container className="flex flex-col md:flex-row items-center">
        <div className="flex-1 mb-8 md:mb-0">
          <Image src="/images/Logo.png" alt="Tentang Kami" width={480} height={320} className="rounded-lg w-full h-auto" />
        </div>
        <div className="flex-1 md:pl-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Tentang UONE PAY</h2>
          <p className="text-gray-700 mb-6">
            UONE PAY adalah solusi pembayaran digital yang dirancang untuk memudahkan setiap transaksi Anda, baik
            lokal maupun internasional. Dengan teknologi modern dan sistem keamanan berlapis, kami memastikan proses
            transfer uang menjadi lebih cepat, aman, dan efisien untuk mendukung kebutuhan personal maupun bisnis Anda.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Nikmati Transfer Uang Dengan Sangat Mudah dan Lebih Hemat Biaya</h3>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-400 flex-shrink-0 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Efisiensi waktu lebih maksimal
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-400 flex-shrink-0 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-2m0-4h.01" />
              </svg>
              Biaya transfer lebih hemat
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-400 flex-shrink-0 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Tingkat keberhasilan tinggi
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
