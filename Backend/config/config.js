import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env from the project root, even when the server is started
// from the client folder (nodemon ../server.js).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", ".env"), quiet: true });

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  mongoUri: process.env.MONGODB_URI,
};

if (!config.mongoUri) {
  throw new Error("MONGODB_URI is missing. Add it to the .env file in the project root.");
}
if (!config.jwtSecret) {
  throw new Error("JWT_SECRET is missing. Add it to the .env file in the project root.");
}

export default config;
