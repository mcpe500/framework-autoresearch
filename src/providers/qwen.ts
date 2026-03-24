import { AIProvider, ProviderOptions } from './base';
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
                env: {
                    ...(this.apiKey ? { QWEN_API_KEY: this.apiKey } : {})
                }
            }
        });

        let output = '';
        for await (const message of result) {
             if (message.type === 'assistant' && message.message?.content) {
                 output += message.message.content;
             } else if (message.type === 'result' && message.result) {
                 output += `\nResult: ${message.result}`;
             }
        }

        return output || 'No response generated.';
    }
}
