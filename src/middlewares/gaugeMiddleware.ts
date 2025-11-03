import client from "prom-client";
import { Request, Response, NextFunction } from "express";

const activeConnectionsGauge = new client.Gauge({
  name: "active_users",
  help: "Total number of users whose request hasn't yet resoved",
  labelNames: ["method", "route", "status_code"],
});

export const activeConnectionsGaugeMiddleware = (req: Request, res: Response, next: NextFunction) => {
  activeConnectionsGauge.inc({
    method: req.method,
    route: req.route?.path || req.path,
    status_code: req.statusCode,
  });

  res.on("finish", () => {
    activeConnectionsGauge.dec({
      method: req.method,
      route: req.route?.path || req.path,
      status_code: req.statusCode,
    });
  });

  next();
};