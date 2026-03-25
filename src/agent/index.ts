import { AIProvider } from '../providers/base.js';
import { performInteractivePlanning } from './planner.js';
import { generateProgramMd } from './generator.js';
import { executeAutonomousLoop } from './executor.js';

export async function startAutonomousLoop(initialTask: string, provider: AIProvider): Promise<void> {
    try {
        // Step 1: Interactive Analysis and Planning
        const context = await performInteractivePlanning(initialTask, provider);

        // Step 2: Generate `program.md` guidelines
        const programMdContent = await generateProgramMd(context, provider);

        // Step 3: Start the Infinite Autonomous Execution Loop
        await executeAutonomousLoop(programMdContent, provider);

    } catch (error: any) {
        console.error(`\n[AUTONOMOUS LOOP FAILED]: ${error.message}\n`);
    }
}
