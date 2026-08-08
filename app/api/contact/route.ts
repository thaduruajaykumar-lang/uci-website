import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 2000;

type ContactPayload = {
  name?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  productService?: string;
  message?: string;
};

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_FIELD_LENGTH);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = sanitize(body.name);
  const companyName = sanitize(body.companyName);
  const phone = sanitize(body.phone);
  const email = sanitize(body.email);
  const productService = sanitize(body.productService);
  const message = sanitize(body.message);

  // Server-side validation — never trust client-side checks alone.
  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { error: "Name, phone, email, and message are required." },
      { status: 400 }
    );
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.error("EMAIL_USER or EMAIL_PASS is not configured.");
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Universal Cooling Industries Website" <${emailUser}>`,
      to: "unictowers@gmail.com",
      replyTo: email,
      subject: "New Website Enquiry — Universal Cooling Industries",
      text: [
        `Name: ${name}`,
        `Company: ${companyName || "-"}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Product/Service: ${productService || "-"}`,
        `Message: ${message}`,
        "",
        "Submitted from: Universal Cooling Industries Website",
      ].join("\n"),
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Failed to send enquiry email:", err);
    return NextResponse.json(
      { error: "Failed to send enquiry. Please try again later." },
      { status: 500 }
    );
  }
}
