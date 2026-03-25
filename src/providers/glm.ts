import { AIProvider, type ProviderOptions } from './base.js';
import { ZhipuAI } from 'zhipuai';

export class GLMProvider extends AIProvider {
    private client: any;

    constructor(options: ProviderOptions = {}) {
        options.apiKey = options.apiKey || process.env.GLM_API_KEY;
        super(options);

        // ZhipuAI initialization
        this.client = new ZhipuAI({
            apiKey: this.apiKey
        });
    }

    getDefaultModel(): string {
        return 'glm-5'; // other valid models: glm-4.5, glm-4.6, glm-4.7, glm-5, glm-4
    }

    getProviderName(): string {
        return 'GLM Coding Plan (ZhipuAI)';
    }

    async generateCode(prompt: string): Promise<string> {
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
