const { DatabaseSync } = require("node:sqlite");

const DBSOURCE = "db.sqlite";

let db;
try {
	db = new DatabaseSync(DBSOURCE);
} catch (err) {
	// Cannot open database
	console.error(err.message);
	throw err;
}

console.log("Connected to the SQLite database.");
db.exec(
	`CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, title text, description text, author text)`
);

module.exports = db;
