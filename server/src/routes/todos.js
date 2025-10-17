const express = require('express');
const { todos } = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
	const rows = await todos.find({}).sort({ updatedAt: -1, createdAt: -1 });
	res.json(rows);
});

router.post('/', async (req, res) => {
	const { title } = req.body;
	if (!title || typeof title !== 'string') {
		return res.status(400).json({ error: 'title is required' });
	}
	const doc = await todos.insert({ title: title.trim(), completed: false });
	res.status(201).json(doc);
});

router.patch('/:id', async (req, res) => {
	const id = req.params.id;
	const { title, completed } = req.body || {};
	const existing = await todos.findOne({ _id: id });
	if (!existing) return res.status(404).json({ error: 'not found' });

	if (title !== undefined && typeof title !== 'string') {
		return res.status(400).json({ error: 'title must be string' });
	}
	if (completed !== undefined && typeof completed !== 'boolean') {
		return res.status(400).json({ error: 'completed must be boolean' });
	}

	const update = {};
	if (title !== undefined) update.title = title.trim();
	if (completed !== undefined) update.completed = completed;
	await todos.update({ _id: id }, { $set: update });
	const row = await todos.findOne({ _id: id });
	res.json(row);
});

router.delete('/:id', async (req, res) => {
	const id = req.params.id;
	const numRemoved = await todos.remove({ _id: id }, {});
	if (numRemoved === 0) return res.status(404).json({ error: 'not found' });
	res.status(204).end();
});

module.exports = router;
