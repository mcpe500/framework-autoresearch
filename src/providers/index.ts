export { AIProvider, ProviderOptions } from './base';
export { QwenProvider } from './qwen';
export { CodexProvider } from './codex';
export { GLMProvider } from './glm';

import { QwenProvider } from './qwen';
import { CodexProvider } from './codex';
import { GLMProvider } from './glm';
import { AIProvider, ProviderOptions } from './base';

export function createProvider(name: string, options?: ProviderOptions): AIProvider {
    switch (name.toLowerCase()) {
        case 'qwen':
            return new QwenProvider(options);
        case 'codex':
            return new CodexProvider(options);
        case 'glm':
            return new GLMProvider(options);
        default:
            throw new Error(`Provider ${name} is not supported.`);
    }
}
