import Fastify from "fastify";
import deploymentsRoute from "./routes/deployments.js";
import healthRoute from "./routes/health.js";

const app = Fastify({ logger: true });

app.register(healthRoute);
app.register(deploymentsRoute, { prefix: "/deployments" });

app.listen({ port: 8080, host: "0.0.0.0" }, (err) => {
  if (err) throw err;
  console.log("Cloud Deployment Portal running on http://localhost:8080");
});
