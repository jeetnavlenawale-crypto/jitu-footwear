import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(__dirname, { extensions: ['html'] }));
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body || {};
  if (!name || !phone || !message) return res.status(400).json({ ok: false, error: 'name, phone and message are required' });
  console.log('New enquiry:', req.body); // connect email/WhatsApp/DB here
  res.json({ ok: true });
});
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.listen(PORT, '0.0.0.0', () => console.log(`Laxmi Footwear running on http://localhost:${PORT}`));
