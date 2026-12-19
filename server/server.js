const dns = require("node:dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.get('/', (req, res) => res.json({ message: 'XBlog API running' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/upload', require('./routes/upload'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: err.message });
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File too large' });
  return res.status(err.status || 500).json({ message: err.status ? err.message : 'Internal server error' });
});

// async function start() {
//   if (!process.env.JWT_SECRET || !process.env.MONGO_URI) throw Error('Set JWT_SECRET and MONGO_URI in .env');
//   await mongoose.connect(process.env.MONGO_URI);
//   const port = Number(process.env.PORT) || 5000;
//   app.listen(port, () => console.log(`Backend running at http://localhost:${port}`));
// }
async function start() {
  if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
    throw Error('Set JWT_SECRET and MONGO_URI');
  }

  // Connect to MongoDB Atlas
  await mongoose.connect(process.env.MONGO_URI);

  console.log('MongoDB connected successfully');

  // Use Render's PORT or default to 5000 locally
  const PORT = Number(process.env.PORT) || 5000;

  // Listen on all network interfaces
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
  });
}
if (require.main === module) start().catch(err => { console.error('Startup failed:', err.message); process.exit(1); });
module.exports = app;
