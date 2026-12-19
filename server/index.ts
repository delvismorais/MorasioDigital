import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTACT_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_MAX_REQUESTS = 5;
const contactRequests = new Map<string, { count: number; resetAt: number }>();

function escapeHtml(value: string): string {
  const characters: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => characters[character] ?? character);
}

function readText(value: unknown, maxLength: number): string | null {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return null;

  const normalized = value.trim();
  if (normalized.length > maxLength) return null;
  return normalized;
}

function allowContactRequest(ip: string, now = Date.now()): boolean {
  const current = contactRequests.get(ip);

  if (!current || now >= current.resetAt) {
    contactRequests.set(ip, { count: 1, resetAt: now + CONTACT_WINDOW_MS });
    return true;
  }

  if (current.count >= CONTACT_MAX_REQUESTS) return false;

  current.count += 1;
  return true;
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // The application is deployed behind a single trusted hosting proxy.
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "20kb" }));
  app.use(express.urlencoded({ extended: true, limit: "20kb" }));

  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  app.post("/api/contact", async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!allowContactRequest(clientIp)) {
      return res.status(429).json({
        error: "Foram enviados demasiados pedidos. Tente novamente mais tarde.",
      });
    }

    const name = readText(req.body?.name, 100);
    const email = readText(req.body?.email, 254);
    const phone = readText(req.body?.phone, 40);
    const subject = readText(req.body?.subject, 100);
    const message = readText(req.body?.message, 5000);

    if (name === null || email === null || phone === null || subject === null || message === null) {
      return res.status(400).json({ error: "Verifique os campos e os respetivos limites de caracteres." });
    }

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Nome, email e mensagem são obrigatórios." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({ error: "Introduza um endereço de email válido." });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return res.status(503).json({ error: "O envio de mensagens está temporariamente indisponível." });
    }

    const safeName = escapeHtml(name.replace(/\s+/g, " "));
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Não informado");
    const safeSubject = escapeHtml((subject || "Informações gerais").replace(/[\r\n]/g, " "));
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || "contato@morasio.online",
        to: [process.env.TO_EMAIL || "morasiodigital@gmail.com"],
        subject: `Novo contacto pelo site: ${name.replace(/[\r\n]/g, " ")}`,
        replyTo: email,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0A0E27;">Novo contacto pelo website Morásio Digital</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Nome:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${safeEmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Telefone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Assunto:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${safeSubject}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Mensagem:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${safeMessage}</td>
              </tr>
            </table>
            <hr style="margin: 20px 0;">
            <p style="color: #666; font-size: 12px;">Enviado através do formulário de contacto de https://morasio.online</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend error:", error);
        return res.status(502).json({ error: "Não foi possível enviar a mensagem neste momento." });
      }

      // Confirmation is best-effort: a temporary confirmation failure must not
      // make the visitor retry a message that has already reached the company.
      try {
        const confirmation = await resend.emails.send({
          from: process.env.FROM_EMAIL || "contato@morasio.online",
          to: [email],
          subject: "Recebemos a sua mensagem - Morásio Digital",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #0A0E27;">Obrigado pelo contacto, ${safeName}.</h2>
              <p>Recebemos a sua mensagem. A equipa da Morásio Digital irá analisá-la e responder assim que possível.</p>
              <div style="background: #f5f7fb; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0;"><strong>Resumo da mensagem:</strong></p>
                <p style="margin: 10px 0 0 0; color: #666;">${safeMessage}</p>
              </div>
              <hr style="margin: 20px 0;">
              <p style="color: #666; font-size: 12px;">
                Morásio Digital - Tecnologia que conecta soluções<br>
                <a href="https://morasio.online" style="color: #00D9FF;">https://morasio.online</a>
              </p>
            </div>
          `,
        });

        if (confirmation.error) {
          console.error("Confirmation email error:", confirmation.error);
        }
      } catch (confirmationError) {
        console.error("Confirmation email error:", confirmationError);
      }

      return res.json({ success: true, message: "Mensagem enviada com sucesso." });
    } catch (error) {
      console.error("Contact form error:", error);
      return res.status(500).json({ error: "Erro interno ao processar a mensagem." });
    }
  });

  app.get("*", (req, res) => {
    const indexPath = path.join(staticPath, "index.html");

    if (req.path === "/") {
      return res.sendFile(indexPath);
    }

    // Keep the SPA NotFound screen, but return a real HTTP 404 for unknown URLs.
    return res.status(404).sendFile(indexPath);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exitCode = 1;
});
