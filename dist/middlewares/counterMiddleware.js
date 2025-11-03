"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.countMiddleware = void 0;
const prom_client_1 = __importDefault(require("prom-client"));
// Create a counter metric for tracking requests
const requestCounter = new prom_client_1.default.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "route", "status_code"], // Labels for method, route, and status code
});
const countMiddleware = (req, res, next) => {
    // Increment the counter after the response is sent
    // Since we want status code we get it only when a res is finished
    res.on("finish", () => {
        var _a;
        requestCounter.inc({
            method: req.method, // HTTP method (GET, POST, etc.)
            route: ((_a = req.route) === null || _a === void 0 ? void 0 : _a.path) || req.path, // Route path
            status_code: res.statusCode, // Response status code
        });
    });
    next();
};
exports.countMiddleware = countMiddleware;
