import { createApp } from "./app.js";
import { loadConfig } from "./lib/config.js";
import { createStore } from "./lib/store.js";

const die = (e) => {
  console.error(`exam-content-server: ${e.message}`);
  process.exit(1);
};

let config;
try {
  config = loadConfig();
  await createStore(config.dataDir).check();
} catch (e) {
  die(e);
}

const server = createApp(config).listen(config.port, config.host, () =>
  console.log(`exam-content-server on ${config.host}:${config.port}; origins: ${config.origins.join(", ") || "none"}`)
);
server.on("error", die);

// finish in-flight requests, then exit; containers send SIGTERM on every deploy
for (const signal of ["SIGTERM", "SIGINT"])
  process.once(signal, () => {
    server.close(() => process.exit(0));
    server.closeIdleConnections();
    setTimeout(() => process.exit(1), 10_000).unref();
  });
