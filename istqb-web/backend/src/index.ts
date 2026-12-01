import app from "./app";
import { connectDB } from "./config/db";

const PORT = Number(process.env.PORT) || 5000;

async function bootstrap(): Promise<void> {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[API] ISTQB Backend listening on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("[SERVER] Failed to start:", err);
  process.exit(1);
});
