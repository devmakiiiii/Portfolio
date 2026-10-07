"use server"

import nodemailer from "nodemailer"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    throw new Error("All fields are required")
  }

  const trimmedName = name.trim().slice(0, 100)
  const trimmedEmail = email.trim()
  const trimmedMessage = message.trim().slice(0, 5000)

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    throw new Error("All fields are required")
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    throw new Error("Please enter a valid email address")
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  // Email options
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: "dev.palomares@gmail.com", // Your email
    replyTo: trimmedEmail,
    subject: `New Contact Form Message from ${trimmedName}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(trimmedMessage).replace(/\n/g, "<br>")}</p>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    return { success: true }
  } catch (error) {
    console.error("Email send error:", error)
    throw new Error("Failed to send email")
  }
}