// Build the site and publish the static files in out/ to the `deploy` branch on GitHub.
// Hostinger (hPanel > Advanced > Git) pulls that branch into public_html.
//
// Usage: npm run deploy
import { execSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const run = (cmd, cwd) => execSync(cmd, { stdio: "inherit", cwd });
const read = (cmd) => execSync(cmd).toString().trim();

const remote = read("git remote get-url origin");
const source = read("git rev-parse --short HEAD");
const dirty = read("git status --porcelain");
if (dirty) {
  console.warn("Warning: uncommitted changes will be deployed but are not on main yet.\n");
}

if (existsSync("out")) rmSync("out", { recursive: true, force: true });
run("npm run build");

// A fresh one-commit repository inside out/, force-pushed to the deploy branch.
rmSync("out/.git", { recursive: true, force: true });
run("git init -q -b deploy", "out");
run("git add -A", "out");
run(`git -c user.name="DigiStallion deploy" -c user.email="deploy@localhost" commit -q -m "Deploy ${source}"`, "out");
run(`git push -f "${remote}" deploy`, "out");
rmSync("out/.git", { recursive: true, force: true });

console.log(`\nPushed build of ${source} to the deploy branch. Hostinger pulls it on its next Git deploy.`);
