const express = require("express");
const router = express.Router();
const Message = require("../models/Message");


// GET all messages
router.get("/", async (req, res) => {
  const messages = await Message.find().sort({ createdAt: 1 });
  res.json(messages);
});


// POST message
router.post("/", async (req, res) => {
  try {

    console.log("BODY RECEIVED:", req.body); // debug line

    const { text, sender } = req.body;

    if (!text || !sender) {
      return res.status(400).json({
        msg: "text and sender required"
      });
    }

    const msg = await Message.create({
      text,
      sender
    });

    res.json(msg);

  } catch (err) {
    console.error("SAVE ERROR:", err.message);
    res.status(400).json({ msg: "save failed" });
  }
});

module.exports = router;
