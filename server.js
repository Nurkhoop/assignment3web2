require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Message = require("./models/Message");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));


app.get("/", (req, res) => {
  res.send("Server is running. Use Postman to test API routes.");
});

/* users routes */

app.post("/users", async (req, res) => {
  const { username, email } = req.body;

  if (!username || !email) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const user = await User.create({ username, email });
  res.status(201).json(user);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.get("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.put("/users/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true } // вернуть обновлённого юзера
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.delete("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // soft delete
  user.isDeleted = true;
  user.username = "Deleted user";
  user.status = "offline";

  await user.save();

  res.json({ message: "User soft-deleted successfully" });
});


/* messages routes */

app.post("/messages", async (req, res) => {
  const { sender, receiver, text, chatId } = req.body;

  if (!sender || !receiver || !text || !chatId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const message = await Message.create({ sender, receiver, text, chatId });
  res.status(201).json(message);
});

app.get("/messages", async (req, res) => {
  const messages = await Message.find()
    .populate("sender", "username email status isDeleted")
    .populate("receiver", "username email status isDeleted");

  res.json(messages);
});

app.get("/messages/:id", async (req, res) => {
  const message = await Message.findById(req.params.id)
    .populate("sender", "username email status")
    .populate("receiver", "username email status");

  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }

  res.json(message);
});

app.put("/messages/:id", async (req, res) => {
  const message = await Message.findByIdAndUpdate(
    req.params.id,
    { ...req.body, edited: true },
    { new: true }
  );

  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }

  res.json(message);
});

app.delete("/messages/:id", async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id);

  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }

  res.json({ message: "Message deleted" });
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);