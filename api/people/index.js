import { getAllMembers, createMember, initializeDatabase } from '../lib/db.js';
import { withAuth, getTokenFromHeader, verifyToken } from '../lib/auth.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Initialize database if needed
    await initializeDatabase();

    if (req.method === 'GET') {
      // GET is public for the main site to fetch team members
      const members = await getAllMembers();
      return res.status(200).json(members);
    }

    if (req.method === 'POST') {
      // POST requires authentication
      const token = getTokenFromHeader(req.headers.authorization);
      if (!token || !verifyToken(token)) {
        return res.status(401).json({ error: 'Nincs bejelentkezve' });
      }

      const member = await createMember(req.body);
      return res.status(201).json(member);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('People API error:', error);
    return res.status(500).json({ error: 'Szerverhiba' });
  }
}
