import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import cors from "cors";

// Prevent server crashes on missing process.env types during local dev if not strictly typed
const processEnv = process.env as any;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API endpoints
  app.post("/api/contact", async (req, res) => {
    try {
      const { fullName, email, phone, subject, message } = req.body;

      if (!fullName || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      // Check if SMTP credentials are provided, otherwise simulate success
      if (processEnv.SMTP_HOST && processEnv.SMTP_USER && processEnv.SMTP_PASS) {
        const transporter = nodemailer.createTransport({
          host: processEnv.SMTP_HOST,
          port: parseInt(processEnv.SMTP_PORT || "587"),
          secure: processEnv.SMTP_PORT === "465",
          auth: {
            user: processEnv.SMTP_USER,
            pass: processEnv.SMTP_PASS,
          },
        });

        const mailOptions = {
          from: processEnv.SMTP_USER,
          to: "elmuazdesignservices@gmail.com",
          replyTo: email,
          subject: `New Inquiry: ${subject || 'Website Contact Form'}`,
          text: `
Name: ${fullName}
Email: ${email}
Phone: ${phone || 'Not provided'}
Subject: ${subject || 'Not provided'}

Message:
${message}
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully!");
        res.json({ success: true, message: "Thank you. Your message has been sent successfully." });
      } else {
        console.warn("SMTP credentials not configured. Simulating successful email send.");
        res.json({ success: true, message: "Thank you. Your message has been sent successfully. (Simulated)" });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send message. Please try again later." });
    }
  });

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
