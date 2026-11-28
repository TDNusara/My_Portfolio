import app from './app';
import { ENV } from './config/env';

const PORT = parseInt(ENV.PORT, 10) || 5000;

app.listen(PORT, () => {
  console.log(`🚀 [NSR Portfolio API] Server running on http://localhost:${PORT}`);
  console.log(`🌐 [Environment]: ${ENV.NODE_ENV}`);
  console.log(`🔒 [CORS Whitelist]: ${ENV.CLIENT_URL}`);
});
