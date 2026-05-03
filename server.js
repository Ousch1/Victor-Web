/**
 * VECTOR DJ Service - Express Server
 * Sirve la aplicación web estática y maneja la API de contacto.
 */

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Middleware ─────────────────────────────────────── */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

/* ── API: Formulario de contacto ────────────────────── */
app.post('/api/contact', (req, res) => {
  const { name, email, eventType, date, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Campos requeridos incompletos.' });
  }

  console.log('\n📩  NUEVA SOLICITUD DE BOOKING');
  console.log('─'.repeat(40));
  console.log(`   Nombre      : ${name}`);
  console.log(`   Email       : ${email}`);
  console.log(`   Tipo evento : ${eventType || '—'}`);
  console.log(`   Fecha       : ${date || '—'}`);
  console.log(`   Mensaje     : ${message}`);
  console.log('─'.repeat(40));

  // Aquí conectarías Nodemailer / SendGrid / etc.
  res.json({ success: true, message: '¡Mensaje recibido! Nos ponemos en contacto en menos de 24h.' });
});

/* ── API: Newsletter ────────────────────────────────── */
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false });
  console.log(`📧  Newsletter suscripción: ${email}`);
  res.json({ success: true });
});

/* ── SPA fallback ───────────────────────────────────── */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ── Start ──────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log('\n');
  console.log('  ██╗   ██╗███████╗ ██████╗████████╗ ██████╗ ██████╗ ');
  console.log('  ██║   ██║██╔════╝██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗');
  console.log('  ██║   ██║█████╗  ██║        ██║   ██║   ██║██████╔╝ ');
  console.log('  ╚██╗ ██╔╝██╔══╝  ██║        ██║   ██║   ██║██╔══██╗ ');
  console.log('   ╚████╔╝ ███████╗╚██████╗   ██║   ╚██████╔╝██║  ██║ ');
  console.log('    ╚═══╝  ╚══════╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝ ');
  console.log('\n');
  console.log(`  🎵  Servidor activo  →  http://localhost:${PORT}`);
  console.log(`  🚀  Entorno         →  ${process.env.NODE_ENV || 'development'}`);
  console.log('  📧  Email contacto  →  djplustalavera@gmail.com');
  console.log('  📞  WhatsApp        →  +34 664 425 988');
  console.log('  📱  Ctrl + C        →  Detener servidor\n');
});
