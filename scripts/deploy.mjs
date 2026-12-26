// Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
import { execFileSync, execSync } from "node:child_process";
import { rmSync } from "node:fs";
import { resolve } from "node:path";
const sh = (c) => execSync(c, { encoding: "utf8" }).trim();
const remote = sh("git remote get-url origin"), name = sh("git config user.name"), email = sh("git config user.email"), at = sh("git rev-parse --short HEAD");
execSync("node scripts/pages.mjs", { stdio: "inherit" });
const git = (...a) => execFileSync("git", ["-c", `user.name=${name}`, "-c", `user.email=${email}`, "-c", "core.autocrlf=false", ...a], { cwd: resolve(".next-pages"), stdio: ["ignore", "ignore", "inherit"] });
rmSync(".next-pages/.git", { recursive: true, force: true });
git("init", "-b", "gh-pages"); git("add", "-A"); git("commit", "-m", `Publish ${at}`); git("push", "--force", remote, "gh-pages");
rmSync(".next-pages/.git", { recursive: true, force: true });
console.log("Published. It takes a minute or two to appear.");
