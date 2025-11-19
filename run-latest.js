import { execSync } from "child_process";
import fs from "fs";

// 1. Run TypeScript compiler
execSync("tsc", { stdio: "inherit" });

// 2. Find most recently modified JS file in dist/
const files = fs.readdirSync("./dist")
  .filter(f => f.endsWith(".js"))
  .map(f => ({ file: f, time: fs.statSync(`./dist/${f}`).mtime }))
  .sort((a, b) => b.time - a.time);

if (files.length === 0) {
  console.error("No JS files found in dist/");
  process.exit(1);
}

const latest = files[0].file;
console.log("Running:", `dist/${latest}`);

// 3. Execute the correct JS file
execSync(`node dist/${latest}`, { stdio: "inherit" });
