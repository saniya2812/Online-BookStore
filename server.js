const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "*", credentials: true }));

const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "pw4dummy",
  database: "online_bookstore"
});

con.connect((error) => {
  if (error) throw error;
  console.log("Connected to the MySQL database.");
});

app.get("/", (req, res) => {
  res.send("Welcome to the Online Bookstore API!");
});


app.get("/books", (req, res) => {
  const query = "SELECT * FROM books";
  con.query(query, (err, results) => {
    if (err) {
      res.status(500).send("Error retrieving books.");
    } else {
      res.json(results);
    }
  });
});

app.get("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const query = "SELECT * FROM books WHERE id = ?";
  con.query(query, [bookId], (err, results) => {
    if (err) {
      res.status(500).send("Error retrieving book details.");
    } else if (results.length === 0) {
      res.status(404).send("Book not found.");
    } else {
      res.json(results[0]);
    }
  });
});

app.post("/books", express.json(), (req, res) => {
  const { title, author, genre, price } = req.body;
  const query = "INSERT INTO books (title, author, genre, price) VALUES (?, ?, ?, ?)";
  con.query(query, [title, author, genre, price], (err, result) => {
    if (err) {
      res.status(500).send("Error adding book.");
    } else {
      res.status(201).send("Book added successfully.");
    }
  });
});

app.put("/books/:id", express.json(), (req, res) => {
  const bookId = req.params.id;
  const { title, author, genre, price } = req.body;
  const query = "UPDATE books SET title = ?, author = ?, genre = ?, price = ? WHERE id = ?";
  con.query(query, [title, author, genre, price, bookId], (err, result) => {
    if (err) {
      res.status(500).send("Error updating book.");
    } else if (result.affectedRows === 0) {
      res.status(404).send("Book not found.");
    } else {
      res.send("Book updated successfully.");
    }
  });
});

app.delete("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const query = "DELETE FROM books WHERE id = ?";
  con.query(query, [bookId], (err, result) => {
    if (err) {
      res.status(500).send("Error deleting book.");
    } else if (result.affectedRows === 0) {
      res.status(404).send("Book not found.");
    } else {
      res.send("Book deleted successfully.");
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
