require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const todosRouter = require('./routes/todos');
const { router: authRouter } = require('./routes/adminAuth');
const { router: volunteersRouter } = require('./routes/volunteers');
const { router: contentRouter } = require('./routes/content');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
	res.json({ status: 'ok' });
});

app.use('/api/todos', todosRouter);
app.use('/api/auth', authRouter);
app.use('/api/volunteers', volunteersRouter);
app.use('/api/content', contentRouter);

// Static
const staticDir = path.join(__dirname, '..', '..', 'src');
app.use(express.static(staticDir));
const photosDir = path.join(__dirname, '..', '..', 'photos');
app.use('/photos', express.static(photosDir));
app.get('/', (req, res) => { res.sendFile(path.join(staticDir, 'index.html')); });

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
	console.log(`API listening on http://localhost:${port}`);
});

