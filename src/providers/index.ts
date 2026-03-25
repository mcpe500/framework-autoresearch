export { AIProvider, type ProviderOptions } from './base.js';
export { QwenProvider } from './qwen.js';
export { CodexProvider } from './codex.js';
export { GLMProvider } from './glm.js';
export { OpenCodeProvider } from './opencode.js';

import { QwenProvider } from './qwen.js';
import { CodexProvider } from './codex.js';
import { GLMProvider } from './glm.js';
import { OpenCodeProvider } from './opencode.js';
import { AIProvider, type ProviderOptions } from './base.js';

export function createProvider(name: string, options?: ProviderOptions): AIProvider {
    switch (name.toLowerCase()) {
        case 'qwen':
            return new QwenProvider(options);
        case 'codex':
            return new CodexProvider(options);
        case 'glm':
            return new GLMProvider(options);
        case 'opencode':
            return new OpenCodeProvider(options);
        default:
            throw new Error(`Provider ${name} is not supported.`);
    }
}