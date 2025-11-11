export default async function (app) {
  app.get("/health", async () => ({ status: "ok" }));
}
