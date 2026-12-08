import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface RfqPayload {
  type: "rfq";
  honeypot?: string;
  companyName: string;
  contactName: string;
  businessEmail: string;
  phone: string;
  website?: string;
  productCategory: string;
  productName: string;
  quantity: string;
  unit: string;
  destinationCountry: string;
  destinationPort: string;
  incoterms: string;
  shipmentDate?: string;
  certificationRequirements?: string;
  packagingRequirements?: string;
  additionalComments?: string;
}

interface QuickInquiryPayload {
  type: "quick-inquiry";
  honeypot?: string;
  name: string;
  email: string;
  area?: string;
  message: string;
}

type InquiryPayload = RfqPayload | QuickInquiryPayload;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function clean(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function buildRowsHtml(rows: Array<[string, string]>): string {
  return rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #E2D9CE;color:#5E5751;font-weight:600;width:210px;vertical-align:top;">${escapeHtml(
            label
          )}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #E2D9CE;color:#1D1B1A;vertical-align:top;">${escapeHtml(
            val
          ).replaceAll("\n", "<br/>")}</td>
        </tr>`
    )
    .join("");
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently discard spam submissions that fill the hidden honeypot field
  if (clean(body.honeypot)) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  let subject = "";
  let replyTo = "";
  let textBody = "";
  let htmlTitle = "";
  let rows: Array<[string, string]> = [];

  if (body.type === "rfq") {
    const companyName = clean(body.companyName, 200);
    const contactName = clean(body.contactName, 200);
    const businessEmail = clean(body.businessEmail, 200);
    const phone = clean(body.phone, 80);
    const website = clean(body.website, 200) || "Not provided";
    const productCategory = clean(body.productCategory, 200);
    const productName = clean(body.productName, 200);
    const quantity = clean(body.quantity, 60);
    const unit = clean(body.unit, 100);
    const destinationCountry = clean(body.destinationCountry, 120);
    const destinationPort = clean(body.destinationPort, 120);
    const incoterms = clean(body.incoterms, 120);
    const shipmentDate = clean(body.shipmentDate, 60) || "Flexible";
    const certificationRequirements =
      clean(body.certificationRequirements, 400) || "None specified";
    const packagingRequirements =
      clean(body.packagingRequirements, 400) || "Standard export packaging";
    const additionalComments =
      clean(body.additionalComments, 2000) || "None";

    if (
      !companyName ||
      !contactName ||
      !EMAIL_REGEX.test(businessEmail) ||
      !phone ||
      !productCategory ||
      !productName ||
      !quantity ||
      !unit ||
      !destinationCountry ||
      !destinationPort ||
      !incoterms
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required RFQ fields." },
        { status: 400 }
      );
    }

    subject = `Trade RFQ — ${companyName} (${productName})`;
    replyTo = businessEmail;
    htmlTitle = "New International Trade RFQ";
    rows = [
      ["Company Name", companyName],
      ["Contact Name", contactName],
      ["Business Email", businessEmail],
      ["Phone / WhatsApp", phone],
      ["Website", website],
      ["Product Category", productCategory],
      ["Product Name", productName],
      ["Quantity", `${quantity} ${unit}`],
      ["Destination Country", destinationCountry],
      ["Destination Port", destinationPort],
      ["Incoterms", incoterms],
      ["Target Shipment Date", shipmentDate],
      ["Certifications", certificationRequirements],
      ["Packaging", packagingRequirements],
      ["Additional Comments", additionalComments],
    ];
    textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  } else if (body.type === "quick-inquiry") {
    const name = clean(body.name, 200);
    const email = clean(body.email, 200);
    const area = clean(body.area, 150) || "General Trade Inquiry";
    const message = clean(body.message, 2000);

    if (!name || !EMAIL_REGEX.test(email) || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, valid email, and message." },
        { status: 400 }
      );
    }

    subject = `Trade Inquiry — ${name} (${area})`;
    replyTo = email;
    htmlTitle = "New Website Trade Inquiry";
    rows = [
      ["Name & Company", name],
      ["Business Email", email],
      ["Area of Interest", area],
      ["Message", message],
    ];
    textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  } else {
    return NextResponse.json(
      { ok: false, error: "Unsupported inquiry type." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim() || gmailUser || smtpUser;

  const hasResend = Boolean(resendApiKey && toEmail);
  const hasGmail = Boolean(gmailUser && gmailPass && toEmail);
  const hasCustomSmtp = Boolean(smtpHost && smtpUser && smtpPass && toEmail);

  if (!hasResend && !hasGmail && !hasCustomSmtp) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email delivery is not configured on this server yet (set RESEND_API_KEY + INQUIRY_TO_EMAIL, or Gmail/SMTP credentials).",
      },
      { status: 503 }
    );
  }

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#FAF7F2;padding:24px;color:#1D1B1A;">
      <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E2D9CE;border-radius:12px;overflow:hidden;">
        <div style="background:#00391C;color:#FFFFFF;padding:20px 24px;">
          <p style="margin:0 0 4px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#F0C4A8;">Meral Exports &amp; Imports Pvt. Ltd.</p>
          <h1 style="margin:0;font-size:20px;font-weight:600;">${escapeHtml(
            htmlTitle
          )}</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${buildRowsHtml(rows)}
        </table>
        <div style="padding:14px 24px;background:#F5F0E8;font-size:12px;color:#5E5751;">
          Reply directly to this email to respond to <strong>${escapeHtml(
            replyTo
          )}</strong>.
        </div>
      </div>
    </div>
  `;

  try {
    if (hasResend && resendApiKey && toEmail) {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "Meral Exports Website <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: replyTo,
          subject,
          html,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text();
        throw new Error(`Resend API error (${resendRes.status}): ${detail}`);
      }

      return NextResponse.json({ ok: true, delivered: true });
    }

    const transporter = hasCustomSmtp
      ? nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        })
      : nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: gmailUser,
            pass: gmailPass,
          },
        });

    const senderAddress = hasCustomSmtp ? smtpUser : gmailUser;

    await transporter.sendMail({
      from: `"Meral Exports Website" <${senderAddress}>`,
      to: toEmail,
      replyTo,
      subject,
      text: textBody,
      html,
    });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("Failed to send inquiry email:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Unable to transmit email right now. Please dispatch via Email or WhatsApp below.",
      },
      { status: 502 }
    );
  }
}
