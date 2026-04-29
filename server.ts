import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cron from "node-cron";
import nodemailer from "nodemailer";
import * as XLSX from "xlsx";
import admin from "firebase-admin";
import { UAParser } from "ua-parser-js";
import firebaseConfig from "./firebase-applet-config.json" with { type: "json" };

// Initialize Firebase Admin
if (admin.apps.length === 0) {
  admin.initializeApp({
    projectId: firebaseConfig.projectId
  });
}

const db = admin.firestore();

async function generateReport() {
  console.log("Generating daily report...");
  
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Fetch Analytics
  const analyticsSnap = await db.collection("analytics")
    .where("timestamp", ">=", admin.firestore.Timestamp.fromDate(startOfDay))
    .get();
    
  const events = analyticsSnap.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    timestamp: (doc.data().timestamp as admin.firestore.Timestamp)?.toDate().toISOString()
  }));

  // Fetch Contacts
  const contactsSnap = await db.collection("contacts")
    .where("createdAt", ">=", admin.firestore.Timestamp.fromDate(startOfDay))
    .get();
    
  const contacts = contactsSnap.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: (doc.data().createdAt as admin.firestore.Timestamp)?.toDate().toISOString()
  }));

  // Process data for analysis
  const parser = new UAParser();
  const analyzedEvents = events.map((e: any) => {
    parser.setUA(e.userAgent || "");
    const browser = parser.getBrowser();
    const device = parser.getDevice();
    const os = parser.getOS();
    
    return {
      Heure: e.timestamp,
      Type: e.type,
      Page: e.path,
      Session: e.sessionId,
      Navigateur: `${browser.name} ${browser.version}`,
      Appareil: device.type || "desktop",
      OS: os.name,
      Referent: e.referrer || "Direct"
    };
  });

  // Create Workbook
  const wb = XLSX.utils.book_new();
  
  const wsEvents = XLSX.utils.json_to_sheet(analyzedEvents);
  XLSX.utils.book_append_sheet(wb, wsEvents, "Comportement");
  
  const wsContacts = XLSX.utils.json_to_sheet(contacts);
  XLSX.utils.book_append_sheet(wb, wsContacts, "Demandes de Contact");

  // Summary Sheet
  const summary = [
    ["SRM - Rapport Analytique Quotidien", now.toLocaleDateString()],
    [],
    ["Visiteurs uniques (sessions)", new Set(events.map(e => (e as any).sessionId)).size],
    ["Pages vues totales", events.filter(e => (e as any).type === "page_view").length],
    ["Demandes de contact reçues", contacts.length],
    ["Besoins les plus fréquents", ""], 
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summary);
  XLSX.utils.book_append_sheet(wb, wsSummary, "Resume");

  const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
  return buffer;
}

async function sendEmail(buffer: Buffer) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.REPORT_RECIPIENT || "reporting@srm-senegal.com";

  if (!host || !user || !pass) {
    console.error("SMTP credentials missing. Skipping email.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false,
    auth: { user, pass }
  });

  await transporter.sendMail({
    from: `"SRM Analytics" <${user}>`,
    to,
    subject: `Rapport d'activité quotidien SRM - ${new Date().toLocaleDateString()}`,
    text: "Veuillez trouver ci-joint le rapport d'activité quotidien de SRM (Sénégal Roto-Maintenance).",
    attachments: [
      {
        filename: `Rapport_SRM_${new Date().toISOString().split('T')[0]}.xlsx`,
        content: buffer
      }
    ]
  });
  console.log("Report sent to", to);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get("/api/admin/download-backup", async (req, res) => {
    try {
      const archiverModule = await import('archiver');
      const archiver = archiverModule.default;
      const archive = archiver('zip', { zlib: { level: 9 } });

      res.attachment('srm-senegal-backup.zip');
      archive.pipe(res);

      archive.glob('**/*', {
        cwd: process.cwd(),
        ignore: ['node_modules/**', 'dist/**', '.git/**']
      });

      archive.finalize();
    } catch (err) {
      console.error(err);
      res.status(500).send("Erreur lors de la création de la sauvegarde");
    }
  });

  // Serve static files in production
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    // Vite middleware in development
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  // Schedule Reports (18:00 and 20:00)
  // Use '0 18,20 * * *' for 18h and 20h
  cron.schedule("0 18,20 * * *", async () => {
    try {
      const buffer = await generateReport();
      await sendEmail(buffer);
    } catch (error) {
      console.error("Failed to run scheduled report:", error);
    }
  });

  // For testing purposes: allow manual trigger via internal request if needed (security-wise better restricted)
  // app.get("/api/admin/trigger-report", ...);

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("Reporting schedule: 18:00 and 20:00");
  });
}

startServer();
