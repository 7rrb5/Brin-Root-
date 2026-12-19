import { readFileSync, writeFileSync, unlinkSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const encodedPath = "xp-hero-source.tar.gz.b64";
const archivePath = ".xp-hero-source.tar.gz";

if (!existsSync(encodedPath)) {
  throw new Error("Missing bundled XP HERO source archive.");
}

const encoded = readFileSync(encodedPath, "utf8").replace(/\s+/g, "");
writeFileSync(archivePath, Buffer.from(encoded, "base64"));
execFileSync("tar", ["-xzf", archivePath], { stdio: "inherit" });
unlinkSync(archivePath);

if (existsSync("favicon.svg")) {
  mkdirSync("public", { recursive: true });
  copyFileSync("favicon.svg", "public/favicon.svg");
}

console.log("XP HERO source extracted successfully.");
