import "dotenv/config";
import app from './app.js';

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error("JWT_SECRET missing or too short");
}

app.listen(3000, () => {
  console.log('Server running on port 3000');
});