import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import User from "../models/user.model.js";
import config from "../../config/config.js";

// POST /auth/signin
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }
    const match = await user.authenticate(password || "");
    if (!match) {
      return res.status(401).json({ error: "Email and password don't match." });
    }

    const token = jwt.sign({ _id: user._id }, config.jwtSecret, { expiresIn: "1d" });
    res.cookie("t", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });

    return res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};

// GET /auth/signout
// Clears the token cookie. The JWT itself stays valid until it expires (1 day);
// the client must also discard any copy of the token it stored.
const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({ message: "signed out" });
};

// Checks the "Authorization: Bearer <token>" header and puts the
// decoded token in req.auth
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth",
});

// Only lets a signed-in user act on their own account
const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && req.profile._id.toString() === req.auth._id;
  if (!authorized) {
    return res.status(403).json({ error: "User is not authorized" });
  }
  return next();
};

// Role is read from the database, so it can't be faked by the client
const isAdmin = async (req, res, next) => {
  const user = await User.findById(req.auth._id);
  if (user?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  return next();
};

export default { signin, signout, requireSignin, hasAuthorization, isAdmin };
