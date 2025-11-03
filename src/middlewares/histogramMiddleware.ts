import { Request, Response, NextFunction } from "express";
import client from "prom-client";

const latency = new client.Histogram({
    name: "http_request_duration_ms",
    help: "Duration of HTTP request in ms",
    labelNames: ["method", "route", "status_code"],
    buckets: [0.1, 5, 10, 20, 50, 100, 300, 500, 1000, 3000, 5000]
})

export const latencyHistogramMiddleware = (req: Request, res: Response, next: NextFunction) =>{
    const startTime = Date.now()

    res.on('finish', ()=>{
        const endTime = Date.now();

        latency.observe({
            method: req.method,
            route: req.route?.path || req.path,
            status_code: req.statusCode,
        }, endTime - startTime)

    })

    next();
}