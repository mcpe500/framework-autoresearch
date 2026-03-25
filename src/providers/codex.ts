import { AIProvider, type ProviderOptions } from './base.js';
import OpenAI from 'openai'; // Note: '@openai/codex-sdk' points to regular 'openai' typically or uses a similar interface

export class CodexProvider extends AIProvider {
    private client: any;

    constructor(options: ProviderOptions = {}) {
        options.apiKey = options.apiKey || process.env.OPENAI_API_KEY;
        super(options);

        // Initializing a standard OpenAI client
        this.client = new OpenAI({
            apiKey: this.apiKey,
        });
    }

    getDefaultModel(): string {
        return 'code-davinci-002'; // standard codex model or gpt-4
    }

    getProviderName(): string {
        return 'Codex SDK (OpenAI)';
    }

    async generateCode(prompt: string): Promise<string> {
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
        } catch (error: any) {
             // fallback to chat completion if the model is chat based
             if(error?.message?.includes('chat completions')) {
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
