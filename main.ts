// One-Line Slogan for make.fun — Best Line Wins $2
// Writes a single original slogan for make.fun to /output/entry.txt
// and prints it. Standard library only, no network, no input.
// Slogan crafted for this bounty: short, punchy, memorable.
// "Build it. Beat them. Bank the USDC." sums up the whole platform.

import { mkdirSync, writeFileSync } from "node:fs";

// The slogan: three short beats — build, compete, get paid in USDC.
// Written fresh for this bounty; 35 characters, one line, no newline.
const slogan = "Build it. Beat them. Bank the USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
console.log(slogan);
