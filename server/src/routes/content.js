const express = require('express');
const { pages, programs, gallery } = require('../db');
const { requireAdmin } = require('../middleware/requireAdmin');

const router = express.Router();

// PAGES (About)
router.get('/about', async (req, res) => {
	const doc = await pages.findOne({ key: 'about' });
	res.json({ content: (doc && doc.content) || '' });
});

router.put('/about', requireAdmin, async (req, res) => {
	const { content } = req.body || {};
	await pages.update({ key: 'about' }, { $set: { key: 'about', content: content || '' } }, { upsert: true });
	const saved = await pages.findOne({ key: 'about' });
	res.json(saved);
});

// PROGRAMS
router.get('/programs', async (req, res) => {
	const items = await programs.find({}).sort({ createdAt: -1 });
	res.json(items);
});

router.post('/programs', requireAdmin, async (req, res) => {
	const { title, description, image } = req.body || {};
	if (!title) return res.status(400).json({ error: 'title required' });
	const doc = await programs.insert({ title, description: description || '', image: image || '' });
	res.status(201).json(doc);
});

router.put('/programs/:id', requireAdmin, async (req, res) => {
	const id = req.params.id;
	const { title, description, image } = req.body || {};
	await programs.update({ _id: id }, { $set: { title, description, image } });
	const doc = await programs.findOne({ _id: id });
	res.json(doc);
});

router.delete('/programs/:id', requireAdmin, async (req, res) => {
	const id = req.params.id;
	await programs.remove({ _id: id }, {});
	res.status(204).end();
});

// GALLERY
router.get('/gallery', async (req, res) => {
	const items = await gallery.find({}).sort({ createdAt: -1 });
	res.json(items);
});

router.post('/gallery', requireAdmin, async (req, res) => {
	const { url, caption } = req.body || {};
	if (!url) return res.status(400).json({ error: 'url required' });
	const doc = await gallery.insert({ url, caption: caption || '' });
	res.status(201).json(doc);
});

router.delete('/gallery/:id', requireAdmin, async (req, res) => {
	const id = req.params.id;
	await gallery.remove({ _id: id }, {});
	res.status(204).end();
});

module.exports = { router };

