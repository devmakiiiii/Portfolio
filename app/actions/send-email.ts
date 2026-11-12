"use server"

import nodemailer from "nodemailer"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

const REQUIRED_ENV_VARS = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"] as const
type RequiredEnvVar = (typeof REQUIRED_ENV_VARS)[number]

function getRequiredEnvVar(name: RequiredEnvVar): string {
  const value = process.env[name]
  if (!value) {
    // Log the specific problem for the developer (visible in server/Vercel logs),
    // but never expose configuration details to site visitors.
    console.error(
      `Missing required environment variable: ${name}. ` +
        `Add it to .env.local (see .env.local.example).`,
    )
    throw new Error(
      "The contact form is temporarily unavailable. Please email me directly at dev.palomares@gmail.com.",
    )
  }
  return value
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

  // Validate SMTP environment variables before creating the transporter
  const smtpHost = getRequiredEnvVar("SMTP_HOST")
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10)
  const smtpUser = getRequiredEnvVar("SMTP_USER")
  const smtpPass = getRequiredEnvVar("SMTP_PASS")

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: false, // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  // Email options
  const mailOptions = {
    from: smtpUser,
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
    // Keep full details in server logs; show visitors a safe, actionable message.
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("Email send error:", errorMessage)
    throw new Error(
      "Failed to send your message. Please email me directly at dev.palomares@gmail.com.",
    )
  }
}