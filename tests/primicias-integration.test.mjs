import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('Ghostwriter delegates approval to protected review center',()=>{
 const ghost=fs.readFileSync('src/routes/Ghostwriter.tsx','utf8');
 assert.doesNotMatch(ghost,/api\.(approve|reject)\(/);
 assert.match(ghost,/to="\/app\/approvals"/);
 assert.match(fs.readFileSync('src/App.tsx','utf8'),/path="\/app\/approvals" element=\{<Protected><Approvals/);
});
