import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const api=fs.readFileSync("src/api.ts","utf8"),ui=fs.readFileSync("src/routes/ManualLibrary.tsx","utf8");
test("manual library uses separate explicit project link and bounded search",()=>{assert.match(api,/linkManual:.*manual-library\/link/);assert.match(api,/searchManuals:.*manual-library\/search/);assert.match(ui,/Nenhuma regra é herdada automaticamente/);assert.match(ui,/página \{r.page\}/);assert.match(ui,/Busca limitada à prévia textual/);assert.doesNotMatch(ui,/dangerouslySetInnerHTML/);});
test("catalog publishing is permission gated",()=>{assert.match(ui,/canPublish&&<form/);assert.match(ui,/verified_sha256/);assert.match(ui,/manual_review/);});
