# INTELLI Agents

Six open-source agents for [Claude Code](https://code.claude.com) that do the office work of a freelancer or small business. They answer in English, French, Arabic and Tunisian Derja.

[بالتونسي](README.tn.md)

| Agent | What it does |
| --- | --- |
| `researcher` | Finds and compares suppliers, competitors or tools, with a link behind every fact |
| `proposal-writer` | Turns meeting notes into a proposal or devis, with a price table and what's not included |
| `inbox-writer` | Sorts your messages by urgency and drafts the replies |
| `content-writer` | Writes posts and captions from your real facts |
| `report-builder` | Turns notes and CSV files into a one-page report with checked totals |
| `invoice-chaser` | Finds late invoices and drafts a polite reminder for each client |

**They draft, you decide.** The agents are told never to send, publish or pay, and none has an email, social or payment tool. When a price or a date is missing they write `[TO FILL]` and don't guess.

## Install

You need Claude Code, signed in. In your terminal:

```bash
claude plugin marketplace add waelboussaa/intelli-agents
claude plugin install intelli-agents@intelli-agents
```

## Use

Open Claude Code in the folder with your files and ask in plain words:

```text
Use the proposal-writer agent to turn meeting-notes.txt into a devis in French.
```

```text
Use the invoice-chaser agent on invoices.csv. Who do I contact first?
```

```text
استعمل الـ content-writer واكتبلي بوست بالتونسي على المشروع اللي كمّلتو اليوم.
```

To call one directly, type `@agent-intelli-agents:researcher` followed by your request.

The [`examples`](examples) folder has made-up files to try them on.

## Good to know

- Your files are read by Claude, under the terms of your own Claude account. Nothing is sent to this project.
- `report-builder` and `invoice-chaser` can use Bash, so that totals are calculated and not guessed. Bash can do more than calculate, so read a command before you allow it.
- Check every number, name and link before you send something to a client. Agents make mistakes.

## Contribute

An agent is one Markdown file, so you don't need to be a developer. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Related

[IntelliAI](https://getintelliai.com) is a free desktop app, by the same author, that runs a team of AI agents on your PC.

INTELLI Agents is an independent project. It is not made or endorsed by Anthropic. [MIT license](LICENSE).
