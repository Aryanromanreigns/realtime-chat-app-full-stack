const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ================= REGISTER =================
exports.register = async (req, res) => {

  try {

    console.log("REGISTER BODY:", req.body);

    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        msg: "Username and password required"
      });
    }

    if (password.length < 5) {
      return res.status(400).json({
        msg: "Password must be at least 5 chars"
      });
    }

    const exists = await User.findOne({ username });

    if (exists) {
      return res.status(400).json({
        msg: "Username already exists"
      });
    }

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hash
    });

    res.json({ msg: "Registered successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Register failed" });
  }
};


// ================= LOGIN =================
exports.login = async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.status(400).json({ msg: "User not found" });
  }

  const ok = await bcrypt.compare(password, user.password);

  if (!ok) {
    return res.status(400).json({ msg: "Wrong password" });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    token,
    username: user.username
  });
};
