import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function parseForm(body: URLSearchParams) {
  return {
    name: body.get("name") || "",
    email: body.get("email") || "",
    country: body.get("country") || "",
    type: body.get("type") || "",
    phone: body.get("phone") || "",
  };
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let data: { name: string; email: string; country: string; type: string; phone: string };

    if (contentType.includes("application/json")) {
      data = await req.json();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await req.text();
      data = parseForm(new URLSearchParams(form));
    } else {
      return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });
    }

    if (!data.name || !data.email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      subject: "[UONE PAY] Kontak Baru",
      text: `Nama: ${data.name}
Email: ${data.email}
Negara: ${data.country}
Tipe: ${data.type}
Phone: ${data.phone}`,
      html: `
        <h3>Kontak Baru</h3>
        <p><b>Nama:</b> ${data.name}</p>
        <p><b>Email:</b> ${data.email}</p>
        <p><b>Negara:</b> ${data.country}</p>
        <p><b>Tipe:</b> ${data.type}</p>
        <p><b>Phone:</b> ${data.phone}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
