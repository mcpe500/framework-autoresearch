"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodexProvider = void 0;
const base_1 = require("./base");
const openai_1 = __importDefault(require("openai")); // Note: '@openai/codex-sdk' points to regular 'openai' typically or uses a similar interface
class CodexProvider extends base_1.AIProvider {
    client;
    constructor(options = {}) {
        options.apiKey = options.apiKey || process.env.OPENAI_API_KEY;
        super(options);
        // Initializing a standard OpenAI client
        this.client = new openai_1.default({
            apiKey: this.apiKey,
        });
    }
    getDefaultModel() {
        return 'code-davinci-002'; // standard codex model or gpt-4
    }
    getProviderName() {
        return 'Codex SDK (OpenAI)';
    }
    async generateCode(prompt) {
        if (!this.apiKey) {
            throw new Error("OPENAI_API_KEY is missing");
        }
        try {
            const completion = await this.client.completions.create({
                model: this.model,
                prompt: prompt,
                max_tokens: 1000,
                temperature: 0,
            });
            return completion.choices[0].text.trim();
        }
        catch (error) {
            // fallback to chat completion if the model is chat based
            if (error?.message?.includes('chat completions')) {
                const chatCompletion = await this.client.chat.completions.create({
                    model: 'gpt-4', // fallback
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0,
                });
                return chatCompletion.choices[0].message.content || '';
            }
            throw error;
        }
    }
}
exports.CodexProvider = CodexProvider;
