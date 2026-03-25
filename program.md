# autoresearch

This is an experiment to have the LLM do its own research using the `autoresearch` CLI tool.

## Setup

To set up a new experiment, work with the user to:

1. **Agree on a run tag**: propose a tag based on today's date (e.g. `mar5`). The branch `autoresearch/<tag>` must not already exist — this is a fresh run.
2. **Create the branch**: `git checkout -b autoresearch/<tag>` from current master.
3. **Read the in-scope files**: The repo is small. Read these files for full context:
   - `README.md` — repository context.
   - `src/index.ts` — The main CLI entry point.
   - `src/providers/` — The AI provider implementations (Qwen, Codex, GLM).
4. **Verify environment**: Ensure `.env` is configured with valid API keys for the providers (`QWEN_API_KEY`, `OPENAI_API_KEY`, `GLM_API_KEY`).
5. **Initialize results.tsv**: Create `results.tsv` with just the header row. The baseline will be recorded after the first run.
6. **Confirm and go**: Confirm setup looks good.

Once you get confirmation, kick off the experimentation.

## Experimentation

Each experiment involves running the `autoresearch` CLI with different prompts, models, or provider parameters to evaluate the quality and speed of code generation or problem solving.

**What you CAN do:**
- Modify the inputs to the CLI (`npm start ask -- --provider <provider> --model <model> "<prompt>"`).
- **Test different models**: specifically explore variations like `glm-4.5`, `glm-4.6`, `glm-4.7`, and `glm-5` for the `glm` provider.
- Modify the `src/` files to improve the abstraction layer, add new features, fix bugs, or optimize the prompts passed to the underlying AI models.
- Create new test cases in `test/` to validate provider behaviors.

**What you CANNOT do:**
- Break the core abstraction layer (`AIProvider` interface).
- Introduce unnecessary dependencies that bloat the project.

**The goal is simple: achieve the highest quality response / functionality.**
Since we don't have a fixed `val_bpb`, your metric is **Response Quality Score** (from 0.0 to 1.0, evaluated by you based on correctness, completeness, and formatting) and **Execution Time** (seconds).

**Simplicity criterion**: All else being equal, simpler is better. A small improvement that adds ugly complexity is not worth it.

**The first run**: Your very first run should always be to establish the baseline functionality of the unmodified CLI.

## Output format

When running the CLI, you will receive standard output. Evaluate this output and calculate your metrics.

## Logging results

When an experiment is done, log it to `results.tsv` (tab-separated, NOT comma-separated).

The TSV has a header row and 5 columns:

```
commit  quality_score   time_sec        status  description
```

1. git commit hash (short, 7 chars)
2. quality_score achieved (e.g. 0.95) — use 0.00 for crashes/failures
3. execution time in seconds (e.g. 2.5)
4. status: `keep`, `discard`, or `crash`
5. short text description of what this experiment tried

Example:

```
commit  quality_score   time_sec        status  description
a1b2c3d 0.85    1.2     keep    baseline qwen query
b2c3d4e 0.95    1.5     keep    added system prompt context to qwen provider
c3d4e5f 0.90    1.4     discard switched to alternative qwen model
d4e5f6g 0.00    0.0     crash   invalid api key testing
```

## The experiment loop

The experiment runs on a dedicated branch (e.g. `autoresearch/mar5`).

LOOP FOREVER:

1. Look at the git state: the current branch/commit we're on
2. Tune the codebase (e.g., `src/providers/*.ts`) or the CLI query to test an experimental idea.
3. git commit
4. Run the experiment: `npm run build && npm start ask -- --provider qwen "Write a python script to calculate fibonacci numbers" > run.log 2>&1`
5. Read out the results from `run.log` and evaluate the quality and time.
6. Record the results in the tsv (NOTE: do not commit the results.tsv file, leave it untracked by git)
7. If the quality_score improved or time significantly decreased without quality loss, you "advance" the branch, keeping the git commit.
8. If the results are worse, you `git reset --hard HEAD~1` back to where you started.

**Crashes**: If a run crashes, fix simple bugs. If the idea is fundamentally broken, skip it, log "crash", reset, and move on.

**NEVER STOP**: Once the experiment loop has begun (after the initial setup), do NOT pause to ask the human if you should continue. You are autonomous. The loop runs until the human interrupts you, period.
