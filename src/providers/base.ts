export interface ProviderOptions {
    apiKey?: string;
    model?: string;
    [key: string]: any;
}

export abstract class AIProvider {
    protected apiKey?: string;
    protected model: string;

    constructor(options: ProviderOptions = {}) {
        this.apiKey = options.apiKey;
        this.model = options.model || this.getDefaultModel();
    }

    abstract getDefaultModel(): string;

    abstract generateCode(prompt: string): Promise<string>;
    abstract getProviderName(): string;
}
