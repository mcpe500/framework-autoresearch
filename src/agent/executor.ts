import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import { AIProvider } from '../providers/base.js';

const execAsync = promisify(exec);

export async function executeAutonomousLoop(programMdContent: string, provider: AIProvider): Promise<void> {
    console.log(`\n========================================`);
    console.log(`[STARTING AUTONOMOUS INFINITE LOOP]`);
    console.log(`========================================\n`);

    const resultsTsvPath = path.resolve(process.cwd(), 'results.tsv');

    if (!fs.existsSync(resultsTsvPath)) {
        fs.writeFileSync(resultsTsvPath, 'iteration\tquality_score\ttime_sec\tstatus\tdescription\n', 'utf-8');
    }

    let iteration = 1;
    let isTaskComplete = false;
    let previousOutput = "No previous context. This is the first iteration.";

    while (!isTaskComplete) {
        console.log(`\n--- Iteration ${iteration} ---`);
        const startTime = Date.now();

        // 1. Action Phase
        const actionPrompt = `
You are an autonomous AI software engineer. You are operating in a loop to solve a complex task.
Here are the rules and completion criteria defined in program.md:
---
${programMdContent}
---

Here is what happened in the previous iteration (if any):
---
${previousOutput}
---

What is the single most important action you need to take RIGHT NOW to progress towards the goal?
Respond ONLY with a valid bash command (e.g., creating a file, modifying code via sed, running tests, compiling, or executing a node script).
DO NOT wrap the command in markdown \`\`\`.
DO NOT explain yourself.
If you believe the task is fully complete according to the Completion Criteria, respond EXACTLY with: COMPLETE
        `;

        let actionCmd = await provider.generateCode(actionPrompt);
        actionCmd = actionCmd.trim();

        if (actionCmd === 'COMPLETE') {
            console.log('\n[AGENT DECLARES TASK COMPLETE]');
            isTaskComplete = true;
            break;
        }

        console.log(`\nExecuting Action:\n$ ${actionCmd}`);

        let actionResult = '';
        try {
            const { stdout, stderr } = await execAsync(actionCmd);
            actionResult = `STDOUT:\n${stdout}\nSTDERR:\n${stderr}`;
            console.log(stdout);
            if (stderr) console.error(stderr);
        } catch (error: any) {
            actionResult = `EXECUTION ERROR:\n${error.message}\nSTDOUT:\n${error.stdout}\nSTDERR:\n${error.stderr}`;
            console.error(`Execution failed: ${error.message}`);
        }

        // 2. Evaluation Phase
        const evalPrompt = `
You are an autonomous AI evaluator. Your job is to assess the current state of a task.
Here are the rules and completion criteria from program.md:
---
${programMdContent}
---

Here is the bash command that was just executed:
${actionCmd}

Here is the output of that command:
---
${actionResult}
---

Evaluate the progress. Reply exactly with a JSON object containing:
- "quality_score": A float between 0.0 and 1.0 (1.0 means the task is perfectly and fully complete).
- "status": A string enum of "keep", "discard", or "crash".
- "description": A short sentence summarizing what was tried and the result.
- "is_complete": A boolean true if the task is completely finished.

Example Response:
{"quality_score": 0.5, "status": "keep", "description": "Created the initial file structure", "is_complete": false}

DO NOT include any text outside the JSON block.
        `;

        let evalResultJsonStr = await provider.generateCode(evalPrompt);

        // Cleanup JSON
        if (evalResultJsonStr.startsWith('\`\`\`json')) {
            evalResultJsonStr = evalResultJsonStr.replace(/^\`\`\`json\n/, '').replace(/\n\`\`\`$/, '');
        } else if (evalResultJsonStr.startsWith('\`\`\`')) {
            evalResultJsonStr = evalResultJsonStr.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
        }

        let evaluation;
        try {
            evaluation = JSON.parse(evalResultJsonStr.trim());
        } catch (e) {
            console.error('Failed to parse evaluation JSON. Using fallback.', evalResultJsonStr);
            evaluation = {
                quality_score: 0.0,
                status: 'crash',
                description: 'Failed to parse LLM evaluation',
                is_complete: false
            };
        }

        const endTime = Date.now();
        const durationSec = ((endTime - startTime) / 1000).toFixed(2);

        // 3. Log Results
        const logLine = `${iteration}\t${evaluation.quality_score}\t${durationSec}\t${evaluation.status}\t${evaluation.description}\n`;
        fs.appendFileSync(resultsTsvPath, logLine, 'utf-8');

        console.log(`\nEvaluation: Quality=${evaluation.quality_score}, Status=${evaluation.status}`);
        console.log(`Description: ${evaluation.description}`);

        previousOutput = `Command Executed:\n${actionCmd}\nOutput:\n${actionResult}\nEvaluation:\n${JSON.stringify(evaluation)}`;

        if (evaluation.is_complete || evaluation.quality_score >= 1.0) {
            console.log('\n[EVALUATOR DECLARES TASK COMPLETE]');
            isTaskComplete = true;
        }

        iteration++;
    }

    console.log(`\n========================================`);
    console.log(`[AUTONOMOUS LOOP FINISHED SUCCESSFULLY]`);
    console.log(`========================================\n`);
}
