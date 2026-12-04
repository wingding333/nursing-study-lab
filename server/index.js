import { createApp } from "./app.js";
import { loadConfig } from "./lib/config.js";

const config = loadConfig();
createApp(config).listen(config.port, config.host, () =>
  console.log(`exam-content-server on ${config.host}:${config.port}; origins: ${config.origins.join(", ") || "none"}`)
);
