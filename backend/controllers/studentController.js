const db = require("../config/db");

// Get all students (with optional search)
exports.getStudents = (req, res) => {
  const search = (req.query.search || "").trim();

  if (search) {
    const pattern = `%${search}%`;
    const sql =
      "SELECT * FROM students WHERE name LIKE ? OR roll_no LIKE ? OR email LIKE ? OR course LIKE ? ORDER BY id DESC";
    db.query(sql, [pattern, pattern, pattern, pattern], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  } else {
    db.query("SELECT * FROM students ORDER BY id DESC", (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  }
};

// Add a student
exports.createStudent = (req, res) => {
  const { name, roll_no, email, course } = req.body;
  if (!name || !roll_no || !email || !course) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql =
    "INSERT INTO students (name, roll_no, email, course) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, roll_no, email, course], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({
      id: result.insertId,
      name,
      roll_no,
      email,
      course,
    });
  });
};

// Update a student
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, roll_no, email, course } = req.body;

  const sql =
    "UPDATE students SET name = ?, roll_no = ?, email = ?, course = ? WHERE id = ?";
  db.query(sql, [name, roll_no, email, course, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student updated successfully" });
  });
};

// Delete a student
exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  });
};