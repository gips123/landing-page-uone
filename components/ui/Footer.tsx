import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
        <div>
          <Image src="/images/Logo.png" alt="UONE PAY Logo" width={120} height={32} className="mb-4" />
          <p className="mb-2">📧 Email: <a href="mailto:info@uonepay.id" className="hover:text-white">info@uonepay.id</a></p>
          <p className="mb-2">📱 Phone: <a href="tel:+6281293971987" className="hover:text-white">+62812-9397-1987</a></p>
          <p className="mb-2">🏢 Alamat Operasional: <br />Ruko Harlin Nusukan Blok B12, Kota Surakarta, Jawa Tengah 57135</p>
        </div>
        <div className="md:text-right">
          <h4 className="text-lg font-semibold mb-4">Menu</h4>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Beranda</a></li>
            <li><a href="/about" className="hover:text-white">Tentang Kami</a></li>
            <li><a href="/pricing" className="hover:text-white">Produk</a></li>
            <li><a href="/contact" className="hover:text-white">Kontak</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} UONE PAY. All rights reserved.
      </div>
    </footer>
  );
}
