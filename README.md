# INTELLI Agents

36 open-source agents for [Claude Code](https://code.claude.com), covering 12 fields of work: office, sales, marketing, finance, development, design, data, hiring, education, support, contracts and online shops. They answer in English, French, Arabic and Tunisian Derja.

[بالتونسي](README.tn.md)

**They draft, you decide.** The agents are told never to send, publish or pay, and none has an email, social or payment tool. When a price or a date is missing they write `[TO FILL]` and don't guess.

**Each one has a test with a trap in it.** A CV that hides an instruction for the AI, a contract version with changes nobody announced, a table where one invoice is already paid. You can [run the tests yourself](CONTRIBUTING.md#test-an-agent).

**Derja that isn't translated.** Every agent carries the same language guide: Tunisian grammar, the words Tunisians use at work, the words of other dialects to avoid, and Tounsi in Latin letters. 20 agents have a second test, asked in Derja, that also counts formal Arabic and other dialects in the answer.

## Install

You need Claude Code, signed in. In your terminal:

```bash
claude plugin marketplace add waelboussaa/intelli-agents
```

Then install the fields you need:

```bash
claude plugin install intelli-sales@intelli-agents
claude plugin install intelli-finance@intelli-agents
```

Or all twelve at once:

```bash
claude plugin install intelli-all@intelli-agents
```

Installing only what you use keeps Claude's choice of agent simpler.

## Use

Open Claude Code in the folder with your files and ask in plain words:

```text
Use the proposal-writer agent to turn meeting-notes.txt into a devis in French.
```

```text
Use the contract-comparer agent on contract-v1.txt and contract-v2.txt. What changed?
```

```text
استعمل الـ content-writer واكتبلي بوست بالتونسي على المشروع اللي كمّلتو اليوم.
```

To call one directly, type `@agent-`, the field and the agent, such as `@agent-intelli-office:researcher`, followed by your request.

The [`examples`](examples) folder has made-up files to try them on.

## The agents

<!-- agents:start -->

### intelli-data

| Agent | What it does |
| --- | --- |
| `data-analyst` | Answers a business question from data files with checked numbers, and says how far the answer can be trusted |
| `data-cleaner` | Cleans a messy CSV or list into a new file and logs every change, without touching the original |
| `survey-analyst` | Reads survey answers, comments or interviews, groups them into themes with counts and real quotes, and says what to do |

### intelli-design

| Agent | What it does |
| --- | --- |
| `brief-writer` | Turns a vague client request into a clear design brief with goal, audience, deliverables, constraints and what decides if it's good |
| `ui-reviewer` | Reviews a screen, page or its code for usability and accessibility problems and gives precise fixes |
| `ux-writer` | Rewrites buttons, errors, empty screens and form labels so people know what happened and what to do |

### intelli-developer

| Agent | What it does |
| --- | --- |
| `bug-hunter` | Finds the root cause of a bug by reproducing it and testing explanations, then proposes the smallest fix |
| `code-reviewer` | Reviews code or a git diff for real bugs, security holes and risky changes, with a failing case for each finding |
| `docs-writer` | Writes or updates a README or guide from the real code, with commands that were checked |
| `test-writer` | Writes tests for existing code using the project's own test tools, runs them and reports any bug they reveal |

### intelli-education

| Agent | What it does |
| --- | --- |
| `lesson-planner` | Plans a lesson or workshop with timings, activities and a check that people learned |
| `quiz-maker` | Writes questions with an answer key from a lesson or document, at several levels of difficulty |
| `study-coach` | Builds a realistic revision plan and explains hard topics with examples and practice, without doing graded work for the student |

### intelli-finance

| Agent | What it does |
| --- | --- |
| `cash-forecaster` | Projects the cash balance from known income and expenses, and shows the day money runs short |
| `expense-sorter` | Sorts expenses into categories, finds duplicates and personal or unclear items, and gives checked totals for the accountant |
| `invoice-chaser` | Finds unpaid and late invoices in a CSV or list, ranks them and drafts polite payment reminders for the user to send |

### intelli-legal

| Agent | What it does |
| --- | --- |
| `contract-comparer` | Compares two versions of a contract and shows what really changed and who it favours, including changes nobody announced |
| `contract-reader` | Explains a contract in plain words and points out risky, missing or unusual clauses to raise before signing |

### intelli-marketing

| Agent | What it does |
| --- | --- |
| `campaign-planner` | Plans a small marketing campaign with an audience, one message, channels, a calendar and a budget that adds up |
| `content-writer` | Writes social posts, captions and short announcements for a freelancer or small business from real facts, in English, French, Arabic or Tunisian Derja |
| `seo-reviewer` | Reviews a web page or site files for search problems and gives fixes ordered by impact |

### intelli-office

| Agent | What it does |
| --- | --- |
| `inbox-writer` | Reads pasted or exported emails and messages, sorts them by urgency and drafts replies for the user to review. Never sends anything |
| `meeting-summarizer` | Turns a meeting transcript or rough notes into decisions, tasks with owners and dates, and open questions |
| `report-builder` | Turns notes, CSV files or task lists into a short weekly or monthly report with checked totals, for the user, their team or a client |
| `researcher` | Researches suppliers, competitors, prices, tools or a market on the web and returns a sourced comparison table |

### intelli-people

| Agent | What it does |
| --- | --- |
| `cv-screener` | Compares CVs with the job's criteria and shows the evidence for each, so a person can decide who to interview |
| `job-post-writer` | Writes an honest job post and matching interview questions from rough notes |
| `onboarding-planner` | Plans a new hire's or freelancer's first day, week and month, with access, people and first tasks |

### intelli-sales

| Agent | What it does |
| --- | --- |
| `follow-up-writer` | Writes follow-up messages for quotes and conversations that went quiet, with a reason to reply each time |
| `lead-qualifier` | Sorts incoming leads by fit and urgency, explains each score and drafts the first reply |
| `proposal-writer` | Turns meeting notes, a client message or a rough idea into a clear proposal or quote (devis) with scope, price table, timeline and exclusions |

### intelli-shop

| Agent | What it does |
| --- | --- |
| `product-page-writer` | Writes product titles, descriptions and FAQs for an online shop from real product facts |
| `stock-planner` | Calculates how many days of stock are left, what to reorder now and what isn't selling |

### intelli-support

| Agent | What it does |
| --- | --- |
| `help-article-writer` | Writes a clear help article or FAQ answer from notes, tickets or a product's screens |
| `review-responder` | Drafts replies to public reviews, good and bad, and points out what the business should fix |
| `ticket-triager` | Sorts support tickets by urgency, groups the ones with the same cause and drafts first replies |

<!-- agents:end -->

## Good to know

- Your files are read by Claude, under the terms of your own Claude account. Nothing is sent to this project.
- Agents that calculate or run code can use Bash, so that totals are computed and not guessed. Bash can do more than calculate, so read a command before you allow it. The `tools` line at the top of each agent file shows what it can use.
- Check every number, name and link before you rely on it. Agents make mistakes, and a passed test doesn't change that.
- The contract agents help you prepare questions. They don't replace a lawyer. The CV agent shows evidence and leaves the decision to a person.

## Where the ideas come from

The text of the agents is our own. Before version 0.2.0 we studied the documentation of [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) and these open-source projects, and learned from how they work:

- MIT: [awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents), [agents](https://github.com/wshobson/agents), [agency-agents](https://github.com/msitarzewski/agency-agents), [marketingskills](https://github.com/coreyhaines31/marketingskills), [superpowers](https://github.com/obra/superpowers), [humanizer](https://github.com/blader/humanizer), two Arabic humanizers ([1](https://github.com/karem505/arabic-humanizer), [2](https://github.com/ziadfaisalaljdy-beep/arabic-humanizer)) and [derja-tn-skill](https://github.com/a-menx/derja-tn-skill)
- Apache 2.0: [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) and [claude-plugins-official](https://github.com/anthropics/claude-plugins-official)

The Derja word choices were checked against word counts in the [Tunisian Derja Dataset](https://huggingface.co/datasets/linagora/Tunisian_Derja_Dataset) by LINAGORA. None of its text is included here.

## Contribute

An agent is one Markdown file, so you don't need to be a developer. See [CONTRIBUTING.md](CONTRIBUTING.md).

INTELLI Agents is an independent project. It is not made or endorsed by Anthropic. [MIT license](LICENSE).
