import GridBackground from "@/components/particles/GridBackground";
import { Container } from "@/components/ui/Container";
import { Table, THead, TR, TH, TD } from "@/components/ui/Table";

export default function Pricing() {
  return (
    <section className="py-20 relative bg-white overflow-hidden">
      <GridBackground opacity={0.05} size={40} />

      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Integrasi dan Channel Pembayaran
          </h2>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Saluran pembayaran yang kami dukung.
          </p>
        </div>

        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          <Table>
            <THead>
              <TR style={{ backgroundImage: "linear-gradient(90deg,#F18F01,#E4572E)" }}>
                <TH>Metode Pembayaran</TH>
                <TH>Partner / Channel</TH>
              </TR>
            </THead>
            <tbody>
              <TR className="border-b hover:bg-gray-50">
                <TD className="font-medium">Virtual Account</TD>
                <TD>BCA, Mandiri, BNI, BRI, Bank Permata, +7 Bank Lainnya</TD>
              </TR>
              <TR className="border-b hover:bg-gray-50">
                <TD className="font-medium">Credit Card</TD>
                <TD>Visa, MasterCard</TD>
              </TR>
              <TR className="hover:bg-gray-50">
                <TD className="font-medium">E-Wallet</TD>
                <TD>GoPay, OVO, QRIS</TD>
              </TR>
            </tbody>
          </Table>
        </div>
      </Container>
    </section>
  );
}
