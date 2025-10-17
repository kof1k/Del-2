const express = require('express');
const crypto = require('crypto');

const router = express.Router();

function sign(payload, secret) {
	const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
	const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
	return `${data}.${sig}`;
}

router.post('/login', (req, res) => {
	const { password } = req.body || {};
	const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234';
	if (!password || password !== adminPassword) return res.status(401).json({ error: 'invalid' });
	const token = sign({ role: 'admin', iat: Date.now() }, process.env.ADMIN_SECRET || 'secret');
	res.json({ token });
});

module.exports = { router };

