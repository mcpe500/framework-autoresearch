"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIProvider = void 0;
class AIProvider {
    apiKey;
    model;
    constructor(options = {}) {
        this.apiKey = options.apiKey;
        this.model = options.model || this.getDefaultModel();
    }
}
exports.AIProvider = AIProvider;
