const path = require('path');
const fs = require('fs');
const Datastore = require('nedb-promises');

const dataRoot = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataRoot)) {
	fs.mkdirSync(dataRoot, { recursive: true });
}

function createStore(file) {
	return Datastore.create({ filename: path.join(dataRoot, file), autoload: true, timestampData: true });
}

const stores = {
	volunteers: createStore('volunteers.db'),
	programs: createStore('programs.db'),
	gallery: createStore('gallery.db'),
	pages: createStore('pages.db')
};

module.exports = stores;
