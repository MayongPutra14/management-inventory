// SERVER ENTRY POINT
import app from "./app.js";
import { env } from "./config/env.config.js";
import { testDatabaseConnection } from "./config/database.config.js";

async function startServer() {
  try {
    await testDatabaseConnection();

    app.listen(env.port, () => {
      console.log(`Server is running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("MySQL connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
