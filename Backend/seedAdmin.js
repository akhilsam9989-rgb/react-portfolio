// Creates (or resets) the single admin account in MongoDB: npm run seed:admin
import mongoose from "mongoose";
import config from "./config/config.js";
import User from "./server/models/user.model.js";

const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env");

await mongoose.connect(config.mongoUri);
const user = (await User.findOne({ email })) || new User({ email });
Object.assign(user, { name: "Admin", password, role: "admin" });
await user.save();
console.log(`Admin ready: ${email}`);
await mongoose.disconnect();
