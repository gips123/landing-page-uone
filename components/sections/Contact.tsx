import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function Contact() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Hubungi Kami</h2>
        <form className="bg-white shadow-lg rounded-lg p-6 space-y-4" method="post" action="/api/contact">
          <div>
            <label className="block text-gray-700">Nama Lengkap</label>
            <Input name="name" type="text" placeholder="Nama Lengkap" required />
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <Input name="email" type="email" placeholder="Email" required />
          </div>
          <div>
            <label className="block text-gray-700">Negara</label>
            <Input name="country" type="text" placeholder="Negara" />
          </div>
          <div>
            <span className="block text-gray-700 mb-1">Tipe</span>
            <label className="mr-4"><input type="radio" name="type" value="Individual" className="mr-1 text-burnt" defaultChecked /> Individual</label>
            <label><input type="radio" name="type" value="Company" className="mr-1 text-burnt" /> Company</label>
          </div>
          <div>
            <label className="block text-gray-700">Phone</label>
            <Input name="phone" type="tel" placeholder="Nomor Telepon" />
          </div>
          <Button type="submit" fullWidth>
            Kirim Pesan
          </Button>
        </form>
      </div>
    </section>
  );
}
