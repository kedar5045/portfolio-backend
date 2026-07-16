import dotenv from "dotenv";
dotenv.config();

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ name, email, subject, message }) => {
  const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: process.env.EMAIL_USER,
    subject: `New Portfolio Contact: ${subject}`,
    html: `
      <h2>Message from the Portfolio</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Message:</b> ${message}</p>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    throw new Error("Failed to send email");
  }

  console.log("Mail sent:", data);
};

export default sendEmail;