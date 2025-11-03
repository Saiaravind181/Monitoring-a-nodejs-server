import client from 'prom-client';
import { Request, Response, NextFunction } from 'express';

// Create a counter metric for tracking requests
const requestCounter = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status_code"], // Labels for method, route, and status code
});

export const countMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Increment the counter after the response is sent
  // Since we want status code we get it only when a res is finished
  res.on("finish", () => {
    requestCounter.inc({
      method: req.method, // HTTP method (GET, POST, etc.)
      route: req.route?.path || req.path, // Route path
      status_code: res.statusCode, // Response status code
    });
  });

  next();
};