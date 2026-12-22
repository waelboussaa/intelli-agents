// Checks every agent. With --fix, also rewrites the shared rules and the agent tables in the README files.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const fix = process.argv.includes("--fix");
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), "utf8").replaceAll("\r\n", "\n");
const write = (text, ...parts) => fs.writeFileSync(path.join(root, ...parts), text);

const allowedTools = new Set(["Read", "Write", "Edit", "Glob", "Grep", "WebSearch", "WebFetch", "Bash"]);
const allowedFields = new Set(["name", "description", "tools", "color", "model"]);
const sharedRules = read("shared", "rules.md");
const problems = [];
const seen = new Set();
const tableRows = [];

const marketplace = JSON.parse(read(".claude-plugin", "marketplace.json"));
const listed = new Set(marketplace.plugins.map((plugin) => plugin.name));

for (const plugin of fs.readdirSync(path.join(root, "plugins")).sort()) {
  const manifest = JSON.parse(read("plugins", plugin, ".claude-plugin", "plugin.json"));
  if (manifest.name !== plugin) problems.push(`${plugin}: name in plugin.json doesn't match the folder`);
  if (!listed.has(plugin)) problems.push(`${plugin}: missing from marketplace.json`);
  if (!fs.existsSync(path.join(root, "plugins", plugin, "agents"))) continue;

  for (const file of fs.readdirSync(path.join(root, "plugins", plugin, "agents")).sort()) {
    const location = ["plugins", plugin, "agents", file];
    const report = (message) => problems.push(`${plugin}/${file}: ${message}`);
    let text = read(...location);

    const own = text.split("\n## Always\n")[0].trimEnd();
    const expected = `${own}\n\n${sharedRules}`;
    if (text !== expected) {
      if (fix) write((text = expected), ...location);
      else report("shared rules are out of date, run: node scripts/check.mjs --fix");
    }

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
    const name = fields.name;
    if (`${name}.md` !== file) report(`name "${name}" doesn't match the file name`);
    if (seen.has(name)) report(`another agent is already called "${name}"`);
    seen.add(name);
    if (!/ Use (when|before) /.test(fields.description ?? "")) report('description must say "Use when ..." or "Use before ..."');
    if (fields.description?.includes(": ")) report('description contains ": ", which breaks YAML');
    if (!fields.tools) report("tools must be listed, or the agent gets every tool");
    for (const tool of (fields.tools ?? "").split(",").map((t) => t.trim()).filter(Boolean)) {
      if (!allowedTools.has(tool)) report(`tool "${tool}" is not on the allowed list`);
    }
    for (const field of Object.keys(fields)) if (!allowedFields.has(field)) report(`unexpected field "${field}"`);
    for (const section of ["## How you work", "## Hard cases", "## Example", "## What you return"]) {
      if (!own.includes(`\n${section}\n`)) report(`missing section "${section}"`);
    }

    if (!fs.existsSync(path.join(root, "tests", `${name}.json`))) report(`missing test tests/${name}.json`);
    for (const folder of ["tests", "tests/derja"]) {
      const testFile = path.join(root, folder, `${name}.json`);
      if (!fs.existsSync(testFile)) continue;
      const test = JSON.parse(fs.readFileSync(testFile, "utf8"));
      for (const example of test.files ?? []) {
        if (!fs.existsSync(path.join(root, "examples", example))) report(`${folder} uses a missing example: ${example}`);
      }
      if (!test.expect?.length) report(`the test in ${folder} checks nothing`);
    }

    tableRows.push({ plugin, name, summary: fields.description.split(/ Use (?:when|before) /)[0].replace(/\.$/, "") });
  }
}

const plugins = [...new Set(tableRows.map((row) => row.plugin))];
const table = plugins
  .map((plugin) => {
    const rows = tableRows.filter((row) => row.plugin === plugin).map((row) => `| \`${row.name}\` | ${row.summary} |`);
    return `### ${plugin}\n\n| Agent | What it does |\n| --- | --- |\n${rows.join("\n")}`;
  })
  .join("\n\n");
const readme = read("README.md");
const updated = readme.replace(/(<!-- agents:start -->\n)[\s\S]*?(<!-- agents:end -->)/, (_, start, end) => `${start}\n${table}\n\n${end}`);
if (updated !== readme) {
  if (fix) write(updated, "README.md");
  else problems.push("README.md: agent list is out of date, run: node scripts/check.mjs --fix");
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${seen.size} agents in ${plugins.length} fields OK`);
