const args = process.argv.slice(2);
const option = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

if (args.includes("--help") || args.length === 0) {
  console.log("Usage: node convert.mjs <amount> --rate <number> [--decimals <number>]");
  process.exit(0);
}

const amount = Number(args[0]);
const rate = Number(option("--rate"));
const decimals = Number(option("--decimals") ?? 2);
if (!Number.isFinite(amount) || !Number.isFinite(rate)) {
  console.error("Give an amount and a --rate");
  process.exit(1);
}
console.log((amount * rate).toFixed(decimals));
