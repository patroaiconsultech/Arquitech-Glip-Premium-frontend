import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read=p=>fs.readFileSync(p,"utf8");
const page=read("src/routes/PasswordChange.tsx"),api=read("src/api.ts"),app=read("src/App.tsx"),shell=read("src/components/Shell.tsx"),login=read("src/routes/Login.tsx");
test("password form is protected and linked from the authenticated shell",()=>{
 assert.match(app,/path="\/app\/profile" element=\{<Protected><PasswordChange\/><\/Protected>/);
 assert.match(shell,/to="\/app\/profile">Minha conta/);
 assert.match(page,/api\.passwordPolicy\(\)/);
 assert.match(page,/!policy\|\|!reentry\)return/);
});
test("password mutation is same-origin native API, only three password fields",()=>{
 assert.match(api,/passwordPolicy:\(\)=>req<[^>]+>\("\/api\/v1\/auth\/password-policy"\)/);
 assert.match(api,/changePassword:\(current_password:string,new_password:string,confirm_password:string\)/);
 assert.match(api,/post\("\/api\/v1\/auth\/change-password",\{current_password,new_password,confirm_password\}\)/);
 assert.doesNotMatch(page+api,/localStorage|sessionStorage|console\.log\(/);
});
test("passwords are hidden initially, use proper password manager hints, cleared after attempts",()=>{
 assert.match(page,/useState\(false\)/);
 assert.match(page,/visible\?"text":"password"/);
 assert.match(page,/autoComplete="current-password"/);
 assert.match(page,/autoComplete="new-password"/);
 assert.match(page,/const erase=\(\)=>\{setCurrent\(""\);setNext\(""\);setConfirm\(""\)\}/);
});
test("explicit confirmation and policy checks remain separate from backend validation",()=>{
 assert.match(page,/next!==confirm/);
 assert.match(page,/current===next/);
 assert.match(page,/length\(next\)<policy\.min_length/);
 assert.match(page,/lock\.current\|\|uncertain\|\|!policy/);
});
test("only a confirmed success redirects and uncertain failures stop blind retry",()=>{
 assert.match(page,/result\.status!=="password_changed"\|\|result\.reauthentication_required!==true/);
 assert.match(page,/navigate\(reentry,\{replace:true,state:\{passwordChangeConfirmed:true\}\}\)/);
 assert.match(page,/setUncertain\(true\)/);
 assert.match(page,/Nenhum sucesso foi presumido/);
 assert.match(login,/location.state\?\.passwordChangeConfirmed===true/);
 assert.match(login,/Senha alterada\. Entre novamente com a nova senha/);
});


import {passwordReentryUrl} from "../src/auth/passwordReentry.mjs";
test("reentry preserves authenticated nondefault workspace and encodes only its identifier",()=>{
 const tenant="workspace A&return_to=//evil.example";
 const reentry=passwordReentryUrl({tenant_id:tenant,email:"private@example.com",subject:"native:opaque",password:"synthetic secret"});
 const url=new URL(reentry,"https://glip.example");
 assert.equal(url.origin,"https://glip.example");assert.equal(url.pathname,"/login");
 assert.deepEqual([...url.searchParams.entries()],[['tenant',tenant]]);
 assert.equal(url.searchParams.get("tenant")||"default-workspace",tenant);
 assert.doesNotMatch(reentry,/private|opaque|secret/);
 assert.match(page,/Promise\.all\(\[api\.passwordPolicy\(\),api\.me\(\)\]\)/);
 assert.match(page,/const url=passwordReentryUrl\(me\)/);
 assert.match(page,/if\(validPolicy\(p\)\&\&url\)/);
 assert.match(page,/navigate\(reentry,\{replace:true\}\)/);
 assert.match(login,/q\.get\("tenant"\)\|\|import\.meta\.env\.VITE_GLIP_DEFAULT_TENANT_ID/);
 for(const invalid of [null,{}, {tenant_id:""},{tenant_id:" "},{tenant_id:"  workspace"},{tenant_id:"a".repeat(65)},{tenant_id:"bad\u0000id"}])assert.equal(passwordReentryUrl(invalid),null);
});
