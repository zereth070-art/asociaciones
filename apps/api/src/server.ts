import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDb } from "./db.js";

const server = app.listen(env.PORT, () => {
  console.log(`API escuchando en http://localhost:${env.PORT}`);
});

server.on("error", (err) => {
  console.error("No se pudo iniciar el servidor HTTP:", err);
  process.exit(1);
});

// La API arranca aunque MongoDB aun no este disponible; connectDb reintenta
// la conexion en segundo plano hasta conseguirlo.
connectDb().catch((err) => {
  console.error("Error conectando a MongoDB:", err);
  process.exit(1);
});
