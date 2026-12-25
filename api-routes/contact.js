// Vercel Serverless Function: emails a contact-form message to the site owner.
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { escapeHtml, owner } from "../lib/mail.js";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASSWORD },
});

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "Name, email, subject and message are required." });
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: owner.email,
      replyTo: String(email),
      subject: `Portfolio message: ${String(subject).slice(0, 150)}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return res.status(201).json({ message: "Message sent" });
  } catch (error) {
    console.error("Contact email failed:", error);
    return res.status(502).json({ message: "The message could not be sent." });
  }
}
