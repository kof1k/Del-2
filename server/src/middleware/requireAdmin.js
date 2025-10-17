const crypto = require('crypto');

function verify(token, secret) {
	if (!token || !token.includes('.')) return null;
	const [data, sig] = token.split('.');
	const expected = crypto.createHmac('sha256', secret).update(data).digest('base64url');
	if (sig !== expected) return null;
	try {
		return JSON.parse(Buffer.from(data, 'base64url').toString());
	} catch (e) { return null; }
}

function requireAdmin(req, res, next) {
	const header = req.headers.authorization || '';
	const token = header.startsWith('Bearer ') ? header.slice(7) : null;
	const payload = verify(token, process.env.ADMIN_SECRET || 'secret');
	if (!payload || payload.role !== 'admin') return res.status(401).json({ error: 'unauthorized' });
	next();
}

module.exports = { requireAdmin };

