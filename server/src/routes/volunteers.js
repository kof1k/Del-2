const express = require('express');
const { volunteers } = require('../db');
const { requireAdmin } = require('../middleware/requireAdmin');

const router = express.Router();

router.post('/', async (req, res) => {
	const { name, email, role, message } = req.body || {};
	if (!name || !email) return res.status(400).json({ error: 'name, email required' });
	const doc = await volunteers.insert({ name, email, role: role || '', message: message || '', status: 'new' });
	res.status(201).json({ id: doc._id });
});

router.get('/', requireAdmin, async (req, res) => {
	const items = await volunteers.find({}).sort({ createdAt: -1 });
	res.json(items);
});

module.exports = { router };

