import express, { Request, Response } from "express";
import { collectDefaultMetrics, register } from "prom-client";
import { countMiddleware } from "./middlewares/counterMiddleware";
import { activeConnectionsGaugeMiddleware } from "./middlewares/gaugeMiddleware";
import { latencyHistogramMiddleware } from "./middlewares/histogramMiddleware";

const app = express();

// Collect default metrics (CPU, memory, etc.)
collectDefaultMetrics();

// Middlewares
app.use(countMiddleware);
app.use(activeConnectionsGaugeMiddleware);
app.use(latencyHistogramMiddleware);

// Route to expose metrics
app.get("/metrics", async (req: Request, res: Response) => {
  try {
    res.set("Content-Type", register.contentType);
    const metrics = await register.metrics();
    res.end(metrics);
  } catch (error) {
    res.status(500).end(error);
  }
});

app.get("/", (req: Request, res: Response): any => {
  return res.json({"msg": "Hello World"});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});