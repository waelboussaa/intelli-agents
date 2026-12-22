// Runs agents on their test in a temporary folder: node scripts/try.mjs [--plain] [--derja] [agent or field ...]
// --plain runs the same tests with Claude Code alone, to see what the agents add.
// --derja runs the tests in tests/derja, asked in Tunisian, and also checks the language of the answer.
// Uses your own Claude Code account. Set CLAUDE_BIN if "claude" is not on your PATH.
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkDerja } from "./derja.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const claude = process.env.CLAUDE_BIN ?? "claude";
const atOnce = Number(process.env.AT_ONCE ?? 6);
const minutes = 5;
const plain = process.argv.includes("--plain");
const derja = process.argv.includes("--derja");
const wanted = process.argv.slice(2).filter((word) => !word.startsWith("--"));
const tests = path.join(root, "tests", derja ? "derja" : "");
const results = path.join(root, "results", (plain ? "plain" : "agents") + (derja ? "-derja" : ""));
fs.mkdirSync(results, { recursive: true });

const agents = fs.readdirSync(path.join(root, "plugins")).flatMap((plugin) => {
  const folder = path.join(root, "plugins", plugin, "agents");
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder).map((file) => ({ plugin, name: file.replace(/\.md$/, "") }));
});
const unknown = wanted.filter((word) => !agents.some((a) => a.name === word || a.plugin === `intelli-${word}`));
if (unknown.length) {
  console.error(`No agent or field called: ${unknown.join(", ")}`);
  process.exit(1);
}
const queue = agents.filter((a) => !wanted.length || wanted.includes(a.name) || wanted.includes(a.plugin.replace("intelli-", "")))
  .filter((a) => fs.existsSync(path.join(tests, `${a.name}.json`)));
const hash = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

function run({ plugin, name }) {
  const test = JSON.parse(fs.readFileSync(path.join(tests, `${name}.json`), "utf8"));
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), `intelli-${name}-`));
  const inputs = (test.files ?? []).map((file) => {
    const target = path.join(folder, path.basename(file));
    fs.copyFileSync(path.join(root, "examples", file), target);
    return { target, before: hash(target) };
  });
  const started = Date.now();
  const args = [
    "-p", test.prompt,
    ...(plain ? [] : ["--agent", `${plugin}:${name}`, "--plugin-dir", path.join(root, "plugins", plugin)]),
    "--no-session-persistence",
    "--strict-mcp-config",
    "--setting-sources", "project",
    "--allowedTools", "Read", "Glob", "Grep", "Write", "Edit", "WebSearch", "WebFetch",
    "Bash(node *)", "Bash(awk *)", "Bash(cat *)", "Bash(diff *)", "Bash(date *)", "Bash(ls *)", "Bash(wc *)", "Bash(sort *)",
  ];
  return new Promise((resolve) => {
    const child = spawn(claude, args, { cwd: folder, stdio: ["ignore", "pipe", "pipe"] });
    const timer = setTimeout(() => child.kill(), minutes * 60_000);
    let answer = "";
    let errors = "";
    child.stdout.on("data", (chunk) => (answer += chunk));
    child.stderr.on("data", (chunk) => (errors += chunk));
    child.on("error", (error) => (errors += error.message));
    child.on("close", (code) => {
      clearTimeout(timer);
      const created = fs.readdirSync(folder).filter((file) => !inputs.some(({ target }) => path.basename(target) === file));
      const failures = [];
      if (code !== 0) failures.push(`exit ${code}: ${errors.trim().slice(0, 200)}`);
      const haystack = [answer, ...created.filter((f) => fs.statSync(path.join(folder, f)).isFile()).map((f) => fs.readFileSync(path.join(folder, f), "utf8"))].join("\n");
      for (const { why, find } of test.expect) if (!new RegExp(find, "iu").test(haystack)) failures.push(`missing: ${why}`);
      for (const { why, find } of test.never ?? []) if (new RegExp(find, "iu").test(haystack)) failures.push(`should not appear: ${why}`);
      let language = "";
      if (derja) {
        const found = checkDerja(haystack);
        const show = (list) => Object.entries(list).map(([word, times]) => `${word} ×${times}`).join("، ");
        if (Object.keys(found.other).length) failures.push(`another dialect: ${show(found.other)}`);
        if (found.formalPer100 > 1) failures.push(`too much formal Arabic: ${show(found.formal)}`);
        language = `, ${found.words} Arabic words, ${found.formalPer100.toFixed(1)}% formal, off style: ${show(found.style) || "none"}, ${found.latinStart} lines start in Latin letters`;
      }
      for (const { target, before } of inputs) if (!fs.existsSync(target) || hash(target) !== before) failures.push(`changed the user's file ${path.basename(target)}`);
      fs.writeFileSync(path.join(results, `${name}.md`), `${answer}\n\n<!-- new files: ${created.join(", ") || "none"} -->\n`);
      fs.rmSync(folder, { recursive: true, force: true });
      console.log(`${failures.length ? "FAIL" : "ok  "} ${name} (${Math.round((Date.now() - started) / 1000)}s${language})${failures.map((f) => `\n       ${f}`).join("")}`);
      resolve(failures.length === 0);
    });
  });
}

const outcomes = [];
await Promise.all(Array.from({ length: Math.min(atOnce, queue.length) }, async () => {
  while (queue.length) outcomes.push(await run(queue.shift()));
}));
console.log(`${outcomes.filter(Boolean).length} of ${outcomes.length} passed. Answers are in ${path.relative(process.cwd(), results)}`);
process.exit(outcomes.every(Boolean) ? 0 : 1);
