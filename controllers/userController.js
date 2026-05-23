const db = require("../config/db");
const { generateSalt, hashPassword, verifyPassword } = require("../utils/hash");

/**
 * CREATE USER
 * Registers a new user with hashed password and salt
 */
exports.createUser = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  // Generate salt and hash the password
  const salt = generateSalt();
  const hashedPassword = hashPassword(password, salt);

  const sql = "INSERT INTO users (name, email, password, salt) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, hashedPassword, salt], (err, result) => {
    if (err) {
      console.error("Error creating user:", err);
      return res.status(500).json({ message: "Error creating user" });
    }

    res.status(201).json({
      message: "User created successfully",
      userId: result.insertId
    });
  });
};

/**
 * GET ALL USERS
 */
exports.getUsers = (req, res) => {
  const sql = "SELECT id_user, name, email FROM users";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).json({ message: "Error fetching users" });
    }

    res.json(results);
  });
};

/**
 * GET USER BY ID
 */
exports.getUserById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT id_user, name, email FROM users WHERE id_user = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res.status(500).json({ message: "Error fetching user" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(results[0]);
  });
};

/**
 * UPDATE USER
 */
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const sql = "UPDATE users SET name = ?, email = ? WHERE id_user = ?";

  db.query(sql, [name, email, id], (err, result) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ message: "Error updating user" });
    }

    res.json({ message: "User updated successfully" });
  });
};

/**
 * DELETE USER
 */
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM users WHERE id_user = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ message: "Error deleting user" });
    }

    res.json({ message: "User deleted successfully" });
  });
};

/**
 * LOGIN
 * Verifies credentials using custom hashing
 */
exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const sql = "SELECT id_user, name, email, password, salt FROM users WHERE email = ?";

  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error("Error during login:", err);
      return res.status(500).json({ message: "Error during login" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = results[0];
    const isMatch = verifyPassword(password, user.salt, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user.id_user,
        name: user.name,
        email: user.email
      }
    });
  });
};