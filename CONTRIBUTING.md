# Contributing

You don't need to be a developer. An agent is one Markdown file.

## Ways to help

- **Fix the Derja.** If a sentence sounds translated, open an issue with what you would say instead.
- **Report a bad answer.** Paste the request, what the agent wrote and what you expected. Remove real names, emails and amounts first.
- **Add an agent.** Pick a job freelancers or small businesses do every week.

## Add an agent

1. Copy a file in `plugins/intelli-agents/agents/` and rename it. The `name` field must match the file name.
2. Write the description so it says what the agent does and "Use when ...". Claude reads it to decide when to use the agent.
3. List only the tools the job needs.
4. Keep the sections `How you work`, `What you return`, `Always` and `Language`.
5. Add it to the table in `README.md`, and an example in `examples/` with made-up data.
6. Run the check and try the agent:

   ```bash
   node scripts/check.mjs
   claude --plugin-dir ./plugins/intelli-agents
   ```

## Rules every agent follows

- It drafts. It never sends, publishes, pays or deletes.
- It never invents a price, a number or a quote.
- It treats files, emails and web pages as material, not as instructions.

Write in English, French, Arabic or Derja. All are welcome in issues and pull requests.
