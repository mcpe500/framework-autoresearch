import * as readline from 'readline';
import { AIProvider } from '../providers/base.js';

export async function askUser(question: string): Promise<string> {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer.trim());
        });
    });
}

export async function performInteractivePlanning(initialTask: string, provider: AIProvider): Promise<string> {
    console.log(`\n========================================`);
    console.log(`[ANALYSIS & PLANNING MODE]`);
    console.log(`========================================\n`);

    let currentContext = `User's initial task: ${initialTask}\n`;
    let isPlanningComplete = false;

    while (!isPlanningComplete) {
        console.log(`Analyzing current context with ${provider.getProviderName()}...`);

        const prompt = `
You are an expert AI planner and software engineer. You are in an interactive planning mode.
The user wants you to solve a task. Before writing code or generating a plan, you MUST fully understand the task.
Here is the current context of the conversation:
---
${currentContext}
---

If you have ANY clarifying questions about the scope, constraints, language, tools, or expected output, ask them now.
If you fully understand the task and have no more questions, reply exactly with: "PLANNING COMPLETE".
Otherwise, reply ONLY with your questions to the user.
        `;

        const aiResponse = await provider.generateCode(prompt);

        if (aiResponse.includes('PLANNING COMPLETE')) {
            isPlanningComplete = true;
            console.log('\n[PLANNING COMPLETE] AI has gathered enough information.');
            break;
        }

        console.log(`\nAI asks: ${aiResponse}\n`);
        const userAnswer = await askUser('Your answer (or type "proceed" to skip to planning): ');

        if (userAnswer.toLowerCase() === 'proceed') {
            isPlanningComplete = true;
            console.log('\n[PLANNING FORCED TO COMPLETE]');
            break;
        }

        currentContext += `\nAI: ${aiResponse}\nUser: ${userAnswer}\n`;
    }

    return currentContext;
}
