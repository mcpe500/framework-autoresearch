"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GLMProvider = exports.CodexProvider = exports.QwenProvider = exports.AIProvider = void 0;
exports.createProvider = createProvider;
var base_1 = require("./base");
Object.defineProperty(exports, "AIProvider", { enumerable: true, get: function () { return base_1.AIProvider; } });
var qwen_1 = require("./qwen");
Object.defineProperty(exports, "QwenProvider", { enumerable: true, get: function () { return qwen_1.QwenProvider; } });
var codex_1 = require("./codex");
Object.defineProperty(exports, "CodexProvider", { enumerable: true, get: function () { return codex_1.CodexProvider; } });
var glm_1 = require("./glm");
Object.defineProperty(exports, "GLMProvider", { enumerable: true, get: function () { return glm_1.GLMProvider; } });
const qwen_2 = require("./qwen");
const codex_2 = require("./codex");
const glm_2 = require("./glm");
function createProvider(name, options) {
    switch (name.toLowerCase()) {
        case 'qwen':
            return new qwen_2.QwenProvider(options);
        case 'codex':
            return new codex_2.CodexProvider(options);
        case 'glm':
            return new glm_2.GLMProvider(options);
        default:
            throw new Error(`Provider ${name} is not supported.`);
    }
}
