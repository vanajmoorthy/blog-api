const express = require("express");
const db = require("./database.js");
var cors = require("cors");

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Server port
const HTTP_PORT = 8000;

// Start server
app.listen(HTTP_PORT, () => {
	console.log(`Server running on port ${HTTP_PORT}`);
});

// Root endpoint
app.get("/", (req, res, next) => {
	var sql = "select * from posts";
	let rows;
	try {
		rows = db.prepare(sql).all().map((row) => ({ ...row }));
	} catch (err) {
		res.status(400).json({ error: err.message });
		return;
	}
	console.log(rows);
	res.json({
		message: "success",
		data: rows,
	});
});

app.post("/", (req, res, next) => {
	let errors = [];

	console.log(req.body);
	if (!req.body.title) {
		errors.push("Please specify a title");
	}

	if (!req.body.description) {
		errors.push(" Please specify a body");
	}

	if (errors.length) {
		res.status(400).json({ error: errors.join(",") });
		return;
	}

	var data = {
		title: req.body.title,
		description: req.body.description,
		author: req.body.author,
	};

	var sql = "INSERT INTO posts (title, description, author) VALUES (?,?,?)";
	// node:sqlite cannot bind undefined, so a missing author is stored as NULL (as before)
	var params = [data.title, data.description, data.author ?? null];

	let result;
	try {
		result = db.prepare(sql).run(...params);
	} catch (err) {
		res.status(400).json({ error: err.message });
		return;
	}
	res.json({
		message: "success",
		data: data,
		id: Number(result.lastInsertRowid),
	});
});

// Default response for any other request
app.use(function (req, res) {
	res.status(404);
});
