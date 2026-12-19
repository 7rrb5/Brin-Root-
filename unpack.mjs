import { readFileSync, readdirSync, writeFileSync, unlinkSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { brotliDecompressSync } from "node:zlib";

const bundleDir = "bundle";
const parts = readdirSync(bundleDir)
  .filter((name) => /^part-\d{2}\.b64$/.test(name))
  .sort();

if (parts.length !== 6) {
  throw new Error(`Expected 6 source bundle parts, found ${parts.length}.`);
}

const encoded = parts
  .map((name) => readFileSync(`${bundleDir}/${name}`, "utf8").trim())
  .join("");

const archivePath = ".xp-hero-source.tar";
const archive = brotliDecompressSync(Buffer.from(encoded, "base64"));
writeFileSync(archivePath, archive);
execFileSync("tar", ["-xf", archivePath], { stdio: "inherit" });
unlinkSync(archivePath);

if (existsSync("favicon.svg")) {
  mkdirSync("public", { recursive: true });
  copyFileSync("favicon.svg", "public/favicon.svg");
}

console.log("XP HERO source extracted successfully.");
