import * as fs from 'fs';
import * as path from 'path';
import { AIProvider } from '../providers/base.js';

export async function generateProgramMd(context: string, provider: AIProvider): Promise<string> {
    console.log(`\n========================================`);
    console.log(`[GENERATING PROGRAM.MD]`);
    console.log(`========================================\n`);

    const prompt = `
You are an expert technical product manager and architect.
Based on the following context, you need to write a highly detailed "program.md" file.
This file will serve as the instruction manual and success criteria for an autonomous AI agent to infinitely execute, iterate, and solve the user's task.

Here is the context:
---
${context}
---

Your response MUST be the exact raw Markdown content of the "program.md" file and nothing else.
It should include:
1. **The Goal**: A clear statement of what needs to be achieved.
2. **Setup Instructions**: What environment or files should exist before the loop starts.
3. **Execution Rules**:
   - What the agent CAN do (e.g., execute bash commands, create files, modify code).
   - What the agent CANNOT do (e.g., delete root files).
4. **Completion Criteria**: The EXACT condition under which the task is considered 100% complete (e.g., "All tests pass", or "The Quality Score hits 1.0 based on correctness of the algorithm").
`;

    console.log('Generating the program.md via LLM...');
    let programMdContent = await provider.generateCode(prompt);

    // Clean up if the LLM wraps it in a code block
    if (programMdContent.startsWith('\`\`\`markdown')) {
        programMdContent = programMdContent.replace(/^\`\`\`markdown\n/, '').replace(/\n\`\`\`$/, '');
    } else if (programMdContent.startsWith('\`\`\`')) {
        programMdContent = programMdContent.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
    }

    const filepath = path.resolve(process.cwd(), 'program.md');
    fs.writeFileSync(filepath, programMdContent, 'utf-8');

    console.log(`Successfully generated and saved program.md at ${filepath}`);
    return programMdContent;
}
