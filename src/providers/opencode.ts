import { AIProvider, type ProviderOptions } from './base.js';
// Need to import the CJS-compatible way if the package is fully ESM without proper CJS exports.
// Or we can dynamically import it since node's test runner runs in CJS context right now.
// Given tsx and package.json exports, let's try just '@opencode-ai/sdk' as it usually exports the client there too.
import { createOpencodeClient } from '@opencode-ai/sdk';

export class OpenCodeProvider extends AIProvider {
    private client: any;

    constructor(options: ProviderOptions = {}) {
        options.apiKey = options.apiKey || process.env.OPENCODE_API_KEY;
        super(options);

        // Based on the generated types, createOpencodeClient takes a config object.
        // We initialize it here. If opencode SDK has an auth field or token, we pass it.
        this.client = createOpencodeClient({
             headers: this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : undefined
        });
    }

    getDefaultModel(): string {
        return 'opencode-default';
    }

    getProviderName(): string {
        return 'OpenCode SDK';
    }

    async generateCode(prompt: string): Promise<string> {
        if (!this.apiKey) {
             throw new Error("OPENCODE_API_KEY is missing");
        }

        // Simulating the prompt via the closest available API endpoint based on exploration
        // The Opencode SDK has many domain objects like session, project, app etc.
        // A common pattern for code generation or querying in agent harnesses is creating a session and appending a message.
        // We will do a generic approach or error gracefully if specific completion endpoint is not exposed directly.
        try {
            // First we try to see if there's a simple global/command invocation we can use.
            // Since OpenCode API acts more like an agent control plane, we might need to send a command or create a session.
            const response = await this.client.session.create({
                 body: {
                     messages: [
                         { role: 'user', content: prompt }
                     ],
                     model: this.model !== 'opencode-default' ? this.model : undefined
                 }
            });

            // Assuming the response structure has the text we want:
            if (response.data && response.data.messages) {
                 const messages = response.data.messages;
                 const lastMessage = messages[messages.length - 1];
                 return lastMessage.content || 'No response content';
            }

            return JSON.stringify(response.data) || 'OpenCode processed the request but returned no direct text.';

        } catch (error: any) {
             throw new Error(`OpenCode execution failed: ${error.message}`);
        }
    }
}
