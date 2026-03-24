"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QwenProvider = void 0;
const base_1 = require("./base");
const sdk_1 = require("@qwen-code/sdk");
class QwenProvider extends base_1.AIProvider {
    constructor(options = {}) {
        options.apiKey = options.apiKey || process.env.QWEN_API_KEY;
        super(options);
    }
    getDefaultModel() {
        return 'qwen-max';
    }
    getProviderName() {
        return 'Qwen Code SDK';
    }
    async generateCode(prompt) {
        // According to the docs, `@qwen-code/sdk` query function returns an async iterable of messages
        const result = (0, sdk_1.query)({
            prompt: prompt,
            options: {
                model: this.model,
                env: {
                    ...(this.apiKey ? { QWEN_API_KEY: this.apiKey } : {})
                }
            }
        });
        let output = '';
        for await (const message of result) {
            if (message.type === 'assistant' && message.message?.content) {
                output += message.message.content;
            }
            else if (message.type === 'result' && message.result) {
                output += `\nResult: ${message.result}`;
            }
        }
        return output || 'No response generated.';
    }
}
exports.QwenProvider = QwenProvider;
