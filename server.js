import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, 'public', 'img', 'people');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Create a clean filename from original name
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    const uniqueName = `${name}-${Date.now()}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Csak JPG, PNG vagy WebP képek tölthetők fel'));
    }
  }
});

const app = express();
app.use(express.json());

// Simple JWT-like token (for local dev only)
const JWT_SECRET = 'local-dev-secret';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin';

// Data file path
const dataFilePath = path.join(__dirname, 'src', 'data', 'people-db.json');

// Initialize data file if it doesn't exist
function initDataFile() {
  if (!fs.existsSync(dataFilePath)) {
    const staticData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'src', 'data', 'people.js'), 'utf-8')
        .replace('export const teamMembers = ', '')
        .replace(/;[\s]*$/, '')
    );
    // Add IDs to each member
    const dataWithIds = staticData.map((member, index) => ({
      ...member,
      id: index + 1
    }));
    fs.writeFileSync(dataFilePath, JSON.stringify(dataWithIds, null, 2));
  }
  return JSON.parse(fs.readFileSync(dataFilePath, 'utf-8'));
}

function saveData(data) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

function generateToken(username) {
  return Buffer.from(JSON.stringify({ username, exp: Date.now() + 86400000 })).toString('base64');
}

function verifyToken(token) {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    return decoded.exp > Date.now() ? decoded : null;
  } catch {
    return null;
  }
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Nincs bejelentkezve' });
  }
  const token = authHeader.slice(7);
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Érvénytelen token' });
  }
  req.user = decoded;
  next();
}

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = generateToken(username);
    return res.json({ token });
  }
  res.status(401).json({ error: 'Hibás felhasználónév vagy jelszó' });
});

// People endpoints
app.get('/api/people', (req, res) => {
  const data = initDataFile();
  res.json(data);
});

app.post('/api/people', authMiddleware, (req, res) => {
  const data = initDataFile();
  const newId = Math.max(...data.map(m => m.id), 0) + 1;
  const newMember = { ...req.body, id: newId };
  data.push(newMember);
  saveData(data);
  res.status(201).json(newMember);
});

app.get('/api/people/:id', (req, res) => {
  const data = initDataFile();
  const member = data.find(m => m.id === parseInt(req.params.id));
  if (!member) {
    return res.status(404).json({ error: 'Szakember nem található' });
  }
  res.json(member);
});

app.put('/api/people/:id', authMiddleware, (req, res) => {
  const data = initDataFile();
  const index = data.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Szakember nem található' });
  }
  data[index] = { ...req.body, id: parseInt(req.params.id) };
  saveData(data);
  res.json(data[index]);
});

app.delete('/api/people/:id', authMiddleware, (req, res) => {
  let data = initDataFile();
  const index = data.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Szakember nem található' });
  }
  data.splice(index, 1);
  saveData(data);
  res.json({ success: true });
});

// Image upload endpoint
app.post('/api/upload', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Nincs kép feltöltve' });
  }
  const imagePath = `/img/people/${req.file.filename}`;
  res.json({ path: imagePath, filename: req.file.filename });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  initDataFile();
});
