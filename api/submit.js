export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, whatsapp, email, use, submittedAt } = req.body || {};

  if (!name || !whatsapp || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entry = {
    name,
    whatsapp,
    email,
    use: use || '',
    submittedAt: submittedAt || new Date().toISOString()
  };

  // For now, log the submission. Later we can connect Vercel Blob or KV for persistent storage.
  console.log('NEW_PARTNER_APPLICATION', JSON.stringify(entry));

  // TODO: Persist to Vercel Blob / KV / external sheet when ready
  // Example structure for future storage:
  // await blob.put(`applications/${Date.now()}.json`, JSON.stringify(entry));

  return res.status(200).json({ success: true, message: 'Application received' });
}
