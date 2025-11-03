"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.latencyHistogramMiddleware = void 0;
const prom_client_1 = __importDefault(require("prom-client"));
const latency = new prom_client_1.default.Histogram({
    name: "http_request_duration_ms",
    help: "Duration of HTTP request in ms",
    labelNames: ["method", "route", "status_code"],
    buckets: [0.1, 5, 10, 20, 50, 100, 300, 500, 1000, 3000, 5000]
});
const latencyHistogramMiddleware = (req, res, next) => {
    const startTime = Date.now();
    res.on('finish', () => {
        var _a;
        const endTime = Date.now();
        latency.observe({
            method: req.method,
            route: ((_a = req.route) === null || _a === void 0 ? void 0 : _a.path) || req.path,
            status_code: req.statusCode,
        }, endTime - startTime);
    });
    next();
};
exports.latencyHistogramMiddleware = latencyHistogramMiddleware;
