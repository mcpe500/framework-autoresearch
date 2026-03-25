import { AIProvider, type ProviderOptions } from './base.js';
import { query } from '@qwen-code/sdk';

export class QwenProvider extends AIProvider {
    constructor(options: ProviderOptions = {}) {
        options.apiKey = options.apiKey || process.env.QWEN_API_KEY;
        super(options);
    }

    getDefaultModel(): string {
        return 'qwen-max';
    }

    getProviderName(): string {
        return 'Qwen Code SDK';
    }

    async generateCode(prompt: string): Promise<string> {
        // According to the docs, `@qwen-code/sdk` query function returns an async iterable of messages
        const result = query({
            prompt: prompt,
            options: {
                model: this.model,
                authType: 'openai',
                env: {
                    ...(this.apiKey ? { OPENAI_API_KEY: this.apiKey } : {}) // Note: qwen sdk with openai auth type needs OPENAI_API_KEY
                }
            }
        });

        let output = '';
        for await (const message of result) {
             if (message.type === 'assistant' && message.message?.content) {
                 const c = message.message.content;
                 output += (typeof c === 'string' ? c : JSON.stringify(c));
             } else if (message.type === 'result' && message.result) {
                 output += `\nResult: ${message.result}`;
             }
        }

        return output || 'No response generated.';
    }
}
