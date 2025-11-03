"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const prom_client_1 = require("prom-client");
const counterMiddleware_1 = require("./middlewares/counterMiddleware");
const gaugeMiddleware_1 = require("./middlewares/gaugeMiddleware");
const histogramMiddleware_1 = require("./middlewares/histogramMiddleware");
const app = (0, express_1.default)();
// Collect default metrics (CPU, memory, etc.)
(0, prom_client_1.collectDefaultMetrics)();
// Middlewares
app.use(counterMiddleware_1.countMiddleware);
app.use(gaugeMiddleware_1.activeConnectionsGaugeMiddleware);
app.use(histogramMiddleware_1.latencyHistogramMiddleware);
// Route to expose metrics
app.get("/metrics", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.set("Content-Type", prom_client_1.register.contentType);
        const metrics = yield prom_client_1.register.metrics();
        res.end(metrics);
    }
    catch (error) {
        res.status(500).end(error);
    }
}));
app.get("/", (req, res) => {
    return res.json({ "msg": "Hello World" });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
