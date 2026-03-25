#!/usr/bin/env node

import { Command } from 'commander';
import * as dotenv from 'dotenv';
import { createProvider } from './providers/index.js';

// Load environment variables from .env file if it exists
dotenv.config();

const program = new Command();

program
  .name('autoresearch')
  .description('Auto-research CLI tool using multiple AI providers (Qwen, Codex, GLM)')
  .version('1.0.0');

program
  .command('ask')
  .description('Ask a question or generate code')
  .requiredOption('-p, --provider <type>', 'Provider to use: qwen, codex, glm, or opencode')
  .option('-m, --model <type>', 'Specific model to use')
  .option('-k, --api-key <key>', 'API key for the provider (overrides .env)')
  .argument('<prompt>', 'The prompt for the AI to process')
  .action(async (prompt, options) => {
    try {
      console.log(`\nInitializing ${options.provider.toUpperCase()} provider...`);

      const providerOptions: any = {};
      if (options.model) providerOptions.model = options.model;
      if (options.apiKey) providerOptions.apiKey = options.apiKey;

      const aiProvider = createProvider(options.provider, providerOptions);

      console.log(`Using Model: ${aiProvider.getDefaultModel()} (or provided: ${options.model || 'default'})`);
      console.log(`Prompt: "${prompt}"\n`);
      console.log('Generating response...\n');

      const response = await aiProvider.generateCode(prompt);

      console.log('--- RESPONSE ---');
      console.log(response);
      console.log('----------------\n');

    } catch (error: any) {
      console.error(`\n[ERROR]: ${error.message}\n`);
      process.exit(1);
    }
  });

program.parse(process.argv);
