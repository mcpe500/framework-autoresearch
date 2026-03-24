"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GLMProvider = void 0;
const base_1 = require("./base");
const zhipuai_1 = require("zhipuai");
class GLMProvider extends base_1.AIProvider {
    client;
    constructor(options = {}) {
        options.apiKey = options.apiKey || process.env.GLM_API_KEY;
        super(options);
        // ZhipuAI initialization
        this.client = new zhipuai_1.ZhipuAI({
            apiKey: this.apiKey
        });
    }
    getDefaultModel() {
        return 'glm-4'; // glm-4, glm-3-turbo
    }
    getProviderName() {
        return 'GLM Coding Plan (ZhipuAI)';
    }
    async generateCode(prompt) {
        if (!this.apiKey) {
            throw new Error("GLM_API_KEY (ZhipuAI) is missing");
        }
        const response = await this.client.chat.completions.create({
            model: this.model,
            messages: [
                { role: 'user', content: prompt }
            ]
        });
        return response.choices[0].message.content || '';
    }
}
exports.GLMProvider = GLMProvider;
