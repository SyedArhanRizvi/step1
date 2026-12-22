import nodemailer from "nodemailer";

let transporter;
function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP_HOST, SMTP_USER and SMTP_PASS must be set to send OTP emails");
  }
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT || 587) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export async function sendOtpEmail(to, name, otp) {
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  await getTransporter().sendMail({
    from: `Marketing Potter Admin <${from}>`,
    to,
    subject: `${otp} is your Marketing Potter admin login code`,
    text: `Hi ${name},\n\nYour one-time login code for the Marketing Potter admin panel is: ${otp}\n\nIt expires in 10 minutes. If you did not try to log in, ignore this email and change your password.`,
    html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto">
      <h2 style="color:#0a211f">Marketing Potter Admin</h2>
      <p>Hi ${name},</p>
      <p>Your one-time login code is:</p>
      <p style="font-size:32px;font-weight:bold;letter-spacing:6px;color:#ad459e">${otp}</p>
      <p>It expires in <strong>10 minutes</strong>. If you did not try to log in, ignore this email and change your password.</p>
    </div>`,
  });
}
