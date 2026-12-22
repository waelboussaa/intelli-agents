import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const plugin = path.join(root, "plugins", "intelli-agents");
const agentsDir = path.join(plugin, "agents");
const allowedTools = new Set(["Read", "Write", "Glob", "Grep", "WebSearch", "WebFetch", "Bash"]);
const allowedFields = new Set(["name", "description", "tools", "color", "model"]);
const requiredSections = ["## How you work", "## What you return", "## Always", "## Language"];
const problems = [];

for (const file of [path.join(root, ".claude-plugin", "marketplace.json"), path.join(plugin, ".claude-plugin", "plugin.json")]) {
  JSON.parse(fs.readFileSync(file, "utf8"));
}

const files = fs.readdirSync(agentsDir).filter((f) => f.endsWith(".md"));
if (files.length === 0) problems.push("no agents found");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

for (const file of files) {
  const text = fs.readFileSync(path.join(agentsDir, file), "utf8").replaceAll("\r\n", "\n");
  const report = (message) => problems.push(`${file}: ${message}`);
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    report("missing frontmatter");
    continue;
  }
  const fields = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  if (`${fields.name}.md` !== file) report(`name "${fields.name}" doesn't match the file name`);
  if (!fields.description?.includes("Use when")) report('description must say "Use when ..."');
  if (fields.description?.includes(": ")) report('description contains ": ", which breaks YAML');
  if (!fields.tools) report("tools must be listed, or the agent gets every tool");
  for (const tool of (fields.tools ?? "").split(",").map((t) => t.trim()).filter(Boolean)) {
    if (!allowedTools.has(tool)) report(`tool "${tool}" is not on the allowed list`);
  }
  for (const field of Object.keys(fields)) if (!allowedFields.has(field)) report(`unexpected field "${field}"`);
  for (const section of requiredSections) if (!text.includes(`\n${section}\n`)) report(`missing section "${section}"`);
  if (!readme.includes(`\`${fields.name}\``)) report("not listed in README.md");
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${files.length} agents OK`);
