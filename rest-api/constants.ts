import { User } from './types';

export const INITIAL_USERS: User[] = [
  { _id: '65f1a2b3c4d5e6f7a8b9c0d1', name: 'John Doe', email: 'john@example.com', age: 30 },
  { _id: '65f1a2b3c4d5e6f7a8b9c0d2', name: 'Jane Smith', email: 'jane@test.com', age: 25 },
  { _id: '65f1a2b3c4d5e6f7a8b9c0d3', name: 'Alice Johnson', email: 'alice@wonderland.com', age: 28 },
];

export const SERVER_JS_CODE = `const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// Import Model
const User = require("./models/User");

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Database connection error:", err));

// Routes

// GET: RETURN ALL USERS
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: ADD A NEW USER TO THE DATABASE
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: EDIT A USER BY ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE: REMOVE A USER BY ID
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(\`Server is running on port \${PORT}\`);
});`;

export const USER_MODEL_CODE = `const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number
  }
});

module.exports = mongoose.model("User", UserSchema);`;

export const ENV_CODE = `PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/myFirstDatabase?retryWrites=true&w=majority`;

export const PACKAGE_JSON_CODE = `{
  "name": "rest-api-checkpoint",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "dotenv": "^16.0.0",
    "express": "^4.18.0",
    "mongoose": "^7.0.0"
  }
}`;
