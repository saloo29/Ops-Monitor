import "dotenv/config";
import app from './app.js';
import { getConfig } from './config.js';

const config = getConfig();

app.listen(config.port, '0.0.0.0', () => {
  console.log(`Server running on port ${config.port}`);
});
