import { getMemberById, updateMember, deleteMember } from '../lib/db.js';
import { getTokenFromHeader, verifyToken } from '../lib/auth.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;

  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ error: 'Érvénytelen azonosító' });
  }

  // All methods except GET require authentication
  if (req.method !== 'GET') {
    const token = getTokenFromHeader(req.headers.authorization);
    if (!token || !verifyToken(token)) {
      return res.status(401).json({ error: 'Nincs bejelentkezve' });
    }
  }

  try {
    if (req.method === 'GET') {
      const member = await getMemberById(parseInt(id));
      if (!member) {
        return res.status(404).json({ error: 'Szakember nem található' });
      }
      return res.status(200).json(member);
    }

    if (req.method === 'PUT') {
      const member = await updateMember(parseInt(id), req.body);
      if (!member) {
        return res.status(404).json({ error: 'Szakember nem található' });
      }
      return res.status(200).json(member);
    }

    if (req.method === 'DELETE') {
      const success = await deleteMember(parseInt(id));
      if (!success) {
        return res.status(404).json({ error: 'Szakember nem található' });
      }
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('People API error:', error);
    return res.status(500).json({ error: 'Szerverhiba' });
  }
}
