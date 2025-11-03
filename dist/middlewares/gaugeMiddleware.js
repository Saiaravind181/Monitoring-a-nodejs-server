"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activeConnectionsGaugeMiddleware = void 0;
const prom_client_1 = __importDefault(require("prom-client"));
const activeConnectionsGauge = new prom_client_1.default.Gauge({
    name: "active_users",
    help: "Total number of users whose request hasn't yet resoved",
    labelNames: ["method", "route", "status_code"],
});
const activeConnectionsGaugeMiddleware = (req, res, next) => {
    var _a;
    activeConnectionsGauge.inc({
        method: req.method,
        route: ((_a = req.route) === null || _a === void 0 ? void 0 : _a.path) || req.path,
        status_code: req.statusCode,
    });
    res.on("finish", () => {
        var _a;
        activeConnectionsGauge.dec({
            method: req.method,
            route: ((_a = req.route) === null || _a === void 0 ? void 0 : _a.path) || req.path,
            status_code: req.statusCode,
        });
    });
    next();
};
exports.activeConnectionsGaugeMiddleware = activeConnectionsGaugeMiddleware;
