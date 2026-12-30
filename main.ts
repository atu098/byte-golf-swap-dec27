import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");
// [^\n] never matches a line feed, so pairing restarts each line; u is per code point.
writeFileSync(outputDirectory + "/" + fileName.replace(/\.in$/, ".out"), text.replace(/([^\n])([^\n])/gu, "$2$1"));
