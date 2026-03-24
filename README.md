# autoresearch

Auto-research CLI tool using multiple AI providers (Qwen, Codex, GLM)

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory and add your API keys:

```bash
QWEN_API_KEY=
OPENAI_API_KEY=
GLM_API_KEY=
```

## Usage

```bash
npm run build
node dist/index.js ask --provider qwen "What is 1+1?"
```
