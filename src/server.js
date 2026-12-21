// SERVER ENTRY POINT
import app from "./app.js";
import { env } from "./config/env.config.js";

app.listen(env.port, () => {
  console.log(`Server is running on http://localhost:${env.port}`);
});
