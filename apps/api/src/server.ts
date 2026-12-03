import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDb } from "./db.js";

async function main() {
  await connectDb();
  app.listen(env.PORT, () => {
    console.log(`API escuchando en http://localhost:${env.PORT}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});