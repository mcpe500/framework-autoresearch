#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const dotenv = __importStar(require("dotenv"));
const providers_1 = require("./providers");
// Load environment variables from .env file if it exists
dotenv.config();
const program = new commander_1.Command();
program
    .name('autoresearch')
    .description('Auto-research CLI tool using multiple AI providers (Qwen, Codex, GLM)')
    .version('1.0.0');
program
    .command('ask')
    .description('Ask a question or generate code')
    .requiredOption('-p, --provider <type>', 'Provider to use: qwen, codex, or glm')
    .option('-m, --model <type>', 'Specific model to use')
    .option('-k, --api-key <key>', 'API key for the provider (overrides .env)')
    .argument('<prompt>', 'The prompt for the AI to process')
    .action(async (prompt, options) => {
    try {
        console.log(`\nInitializing ${options.provider.toUpperCase()} provider...`);
        const providerOptions = {};
        if (options.model)
            providerOptions.model = options.model;
        if (options.apiKey)
            providerOptions.apiKey = options.apiKey;
        const aiProvider = (0, providers_1.createProvider)(options.provider, providerOptions);
        console.log(`Using Model: ${aiProvider.getDefaultModel()} (or provided: ${options.model || 'default'})`);
        console.log(`Prompt: "${prompt}"\n`);
        console.log('Generating response...\n');
        const response = await aiProvider.generateCode(prompt);
        console.log('--- RESPONSE ---');
        console.log(response);
        console.log('----------------\n');
    }
    catch (error) {
        console.error(`\n[ERROR]: ${error.message}\n`);
        process.exit(1);
    }
});
program.parse(process.argv);
