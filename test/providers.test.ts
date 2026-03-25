import { describe, it } from 'node:test';
import assert from 'node:assert';
import { createProvider, QwenProvider, CodexProvider, GLMProvider, OpenCodeProvider } from '../src/providers/index.js';

describe('Providers', () => {
    it('should create Qwen provider', () => {
        const provider = createProvider('qwen', { apiKey: 'test' });
        assert.ok(provider instanceof QwenProvider);
        assert.strictEqual(provider.getDefaultModel(), 'qwen-max');
    });

    it('should create Codex provider', () => {
        const provider = createProvider('codex', { apiKey: 'test' });
        assert.ok(provider instanceof CodexProvider);
        // Codex usually has a different default, checking class instance is enough
    });

    it('should create GLM provider', () => {
        const provider = createProvider('glm', { apiKey: 'test' });
        assert.ok(provider instanceof GLMProvider);
        assert.strictEqual(provider.getDefaultModel(), 'glm-4');
    });

    it('should create OpenCode provider', () => {
        const provider = createProvider('opencode', { apiKey: 'test' });
        assert.ok(provider instanceof OpenCodeProvider);
        assert.strictEqual(provider.getDefaultModel(), 'opencode-default');
    });

    it('should throw on unknown provider', () => {
        assert.throws(() => createProvider('unknown', { apiKey: 'test' }), /Provider unknown is not supported/);
    });
});
