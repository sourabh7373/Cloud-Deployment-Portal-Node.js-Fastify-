let deployments = [];

export default async function (app) {
  app.post("/", async (req) => {
    const { serviceName, version } = req.body;
    const id = deployments.length + 1;
    const deployment = { id, serviceName, version, status: "deployed" };
    deployments.push(deployment);
    return deployment;
  });

  app.get("/:id", async (req) => {
    const id = parseInt(req.params.id);
    return deployments.find((d) => d.id === id) || { error: "Not found" };
  });
}
