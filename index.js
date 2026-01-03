const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to read JSON from request body
app.use(express.json());

// Dummy data (acts like a database)
let users = [
  { id: 1, name: "Ritik", email: "ritik@gmail.com" },
  { id: 2, name: "krish", email: "krish@gmail.com" }
];


// ================= GET =================
// Get all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});


// ================= POST =================
// Add new user
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});


// ================= PUT =================
// Update user by id
app.put("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email } = req.body;

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name;
  user.email = email;

  res.status(200).json(user);
});


// ================= DELETE =================
// Delete user by id
app.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  users = users.filter(u => u.id !== userId);

  res.status(200).json({ message: "User deleted successfully" });
});


// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
