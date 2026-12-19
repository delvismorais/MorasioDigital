import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const resend = new Resend(process.env.RESEND_API_KEY);

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Email API endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Nome, email e mensagem são obrigatórios" });
      }

      // Send email to company
      const { data, error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || "contato@morasio.online",
        to: [process.env.TO_EMAIL || "morasiodigital@gmail.com"],
        subject: subject || `Novo contato: ${name}`,
        replyTo: email,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0A0E27;">Novo contato do site Morásio Digital</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Nome:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Telefone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${phone || "Não informado"}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Assunto:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${subject || "Não informado"}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Mensagem:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">${message}</td>
              </tr>
            </table>
            <hr style="margin: 20px 0;">
            <p style="color: #666; font-size: 12px;">Enviado via formulário de contato do site morasio.online</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend error:", error);
        return res.status(500).json({ error: "Erro ao enviar email" });
      }

      // Send confirmation email to user
      await resend.emails.send({
        from: process.env.FROM_EMAIL || "contato@morasio.online",
        to: [email],
        subject: "Recebemos sua mensagem - Morásio Digital",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0A0E27;">Obrigado por entrar em contato, ${name}!</h2>
            <p>Recebemos sua mensagem e nossa equipe entrará em contato em breve.</p>
            <div style="background: #f5f7fb; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0;"><strong>Seu resumo:</strong></p>
              <p style="margin: 10px 0 0 0; color: #666;">${message}</p>
            </div>
            <hr style="margin: 20px 0;">
            <p style="color: #666; font-size: 12px;">Morásio Digital - Tecnologia que conecta soluções<br>
            <a href="https://morasio.online" style="color: #00D9FF;">https://morasio.online</a></p>
          </div>
        `,
      });

      res.json({ success: true, message: "Mensagem enviada com sucesso!" });
    } catch (err) {
      console.error("Contact form error:", err);
      res.status(500).json({ error: "Erro interno do servidor" });
    }
  });

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);