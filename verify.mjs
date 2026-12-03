import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = path.join(outputDir, "entry.txt");

function runOnce() {
  execFileSync(process.execPath, ["main.ts"], { stdio: "ignore" });
  const buf = fs.readFileSync(entryPath);
  const text = buf.toString("utf8");
  return { buf, text, sha: crypto.createHash("sha256").update(buf).digest("hex") };
}

function fail(msg) {
  console.error("FAIL: " + msg);
  process.exit(1);
}

const first = runOnce();
const second = runOnce();

const len = [...first.text].length;
console.log("entry: " + first.text);
console.log("chars: " + len);
console.log("bytes: " + first.buf.length);
console.log("sha256 run 1: " + first.sha);
console.log("sha256 run 2: " + second.sha);

if (len < 1 || len > 280) fail("length " + len + " outside 1-280");
if (first.text.trim().length === 0) fail("entry is only whitespace");
if (first.text !== first.text.trim()) fail("leading/trailing whitespace");
if (first.text.includes("\n")) fail("entry spans more than one line");
if (first.sha !== second.sha) fail("runs are not byte-identical");

const checks = [
  ["names make.fun", /make\.fun/.test(first.text)],
  ["people and AI helpers build things", /people and their AI helpers build things/.test(first.text)],
  ["enter prize contests (bounties)", /enter them in prize contests/.test(first.text)],
  ["scored in the open", /scored in the open/.test(first.text)],
  ["paid", /paid/.test(first.text)],
  ["warm address to Grandma", /^Grandma,/.test(first.text)],
];
for (const [name, ok] of checks) {
  console.log((ok ? "ok: " : "MISSING: ") + name);
  if (!ok) fail("missing element: " + name);
}

console.log("VERIFY OK");
