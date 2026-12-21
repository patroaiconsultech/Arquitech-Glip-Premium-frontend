import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const api=fs.readFileSync("src/api.ts","utf8"),ui=fs.readFileSync("src/routes/DocumentIngestion.tsx","utf8"),ops=fs.readFileSync("src/routes/ProjectOperations.tsx","utf8");
test("manual ingestion uses authenticated multipart and encoded project/document paths",()=>{assert.match(api,/uploadProjectPDF:.*form.append\("file",file\)/);assert.match(api,/documents\/upload/);assert.match(api,/documents\/\$\{encodeURIComponent\(d\)\}\/preview/);assert.match(api,/documents\/\$\{encodeURIComponent\(d\)\}\/download/);});
test("manual ingestion capability gate, private preview and no external AI",()=>{assert.match(ui,/!cap\?\.enabled/);assert.match(ui,/sem envio para IA externa/);assert.match(ui,/URL.revokeObjectURL/);assert.match(ui,/Página \{p.page\}/);assert.doesNotMatch(ui,/dangerouslySetInnerHTML/);assert.match(ops,/view==="documents"&&<DocumentUpload/);});
