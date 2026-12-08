import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = fs.readFileSync(path.join(root, "（改）网盘直链下载助手.user.js"), "utf8");
const match = source.match(/\n\t\tstringify\(obj\) \{[\s\S]*?\n\t\t\},/);
assert.ok(match, "base.stringify method not found");
const methodSource = match[0].trim().replace(/,$/, "");
const stringify = Function(`return ({${methodSource}}).stringify`)();

assert.equal(
  stringify({ grant_permissions_arr: "netdisk", bdstoken: "abc", list: ["x", "y z"] }),
  "grant_permissions_arr=netdisk&bdstoken=abc&list=x&list=y%20z",
  "base.stringify must not prefix the query string with undefined"
);
assert.equal(stringify({}), "");
