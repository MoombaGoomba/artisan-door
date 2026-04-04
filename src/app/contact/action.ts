"use server";

import nodemailer from "nodemailer";

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  doorSize: string;
  referral: string;
  message: string;
}

export async function submitQuoteRequest(data: FormData) {
  const contactEmail = process.env.CONTACT_EMAIL || "team@artisandoorco.com";

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const emailBody = `
New Quote Request from Artisan Door Co. Website

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Address: ${data.address}
Service Needed: ${data.service}
Door Size: ${data.doorSize}
How They Heard About Us: ${data.referral}
Message: ${data.message || "N/A"}
  `.trim();

  // Validate env vars are set
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("Missing SMTP env vars:", {
      host: !!process.env.SMTP_HOST,
      user: !!process.env.SMTP_USER,
      pass: !!process.env.SMTP_PASS,
    });
    return { success: false, error: "Email configuration error. Please call us at (513) 202-4719." };
  }

  try {
    // Verify connection first
    await transporter.verify();

    // Send notification to Artisan
    await transporter.sendMail({
      from: `"Artisan Door Co. Website" <${process.env.SMTP_USER}>`,
      to: contactEmail,
      subject: `New Quote Request: ${data.name} - ${data.service}`,
      text: emailBody,
    });

    // Send auto-reply to customer
    await transporter.sendMail({
      from: `"Jake with Artisan Door Co." <${process.env.SMTP_USER}>`,
      to: data.email,
      subject: "Got your quote request - Artisan Door Co.",
      text: `Hi ${data.name},

Jake with Artisan Door Co. here — I got your quote request and will call you within the hour. Talk soon.

(513) 202-4719`,
    });

    return { success: true };
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("Email send error:", errMsg);
    return { success: false, error: `Failed to send. Please call us at (513) 202-4719.` };
  }
}
