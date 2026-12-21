import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";

const api=fs.readFileSync("src/api.ts","utf8");
const auth=fs.readFileSync("src/auth/session.ts","utf8");
const landing=fs.readFileSync("src/routes/Landing.tsx","utf8");
const ghost=fs.readFileSync("src/routes/Ghostwriter.tsx","utf8");
const hero=fs.readFileSync("src/landing/ImmersiveHero.tsx","utf8");
const story=fs.readFileSync("src/landing/CognitiveStory.tsx","utf8");

test("browser API targets only GLIP backend contract",()=>{
  assert.equal(/VITE_(EFATA|ORKIO)_/i.test(api),false);
  assert.equal(new RegExp("https?://[^\\s]+(efata|orkio)","i").test(api),false);
  assert.match(api,/VITE_GLIP_API_BASE_URL/);
});
test("frontend carries no client secret or M2M token",()=>{
  const source=api+auth+fs.readFileSync(".env.example","utf8");
  assert.equal(/client_secret/i.test(source),false);
  assert.equal(/m2m.*token/i.test(source),false);
});
test("production auth is native same-origin session and stores no access token",()=>{
  assert.match(api,/credentials:"include"/);
  assert.equal(/sessionStorage.*access_token/.test(api+auth),false);
  assert.match(auth,/\/login\?return_to=/);
  assert.equal(/https?:\/\//.test(auth),false);
});
test("explicit dev identity remains feature gated",()=>assert.match(api,/VITE_GLIP_DEV_MODE/));
test("landing declares Efata intelligence boundary",()=>assert.match(landing+hero+story,/Efatà.*intelligence plane/i));
test("ghostwriter remains draft only",()=>{
  assert.match(ghost,/DRAFT ONLY/);
  assert.match(ghost,/pending_external/);
});
test("no external send or publish api",()=>{
  assert.equal(/\/send\b/.test(api),false);
  assert.equal(/\/publish\b/.test(api),false);
});
test("intelligence status treats realtime voice avatar as optional",()=>{
  const status=fs.readFileSync("src/routes/IntelligenceStatus.tsx","utf8");
  assert.match(status,/Realtime/);assert.match(status,/Voz/);assert.match(status,/Avatar/);
  assert.match(status,/não bloqueiam o núcleo/i);
});
test("project hub exposes standalone operational modules",()=>{
  const project=fs.readFileSync("src/routes/ProjectPage.tsx","utf8");
  for(const label of ["Timeline","Etapas","Tarefas","Decisões","Documentos","Mídia / 3D / BIM","Orçamento","Comunicação","Memória"]){
    assert.ok(project.includes(label),label);
  }
});
test("R039 commercial landing remains componentized",()=>{
  for(const component of ["CommercialHero","CommercialPortfolio","CommercialServices","CommercialAbout","CommercialProcess","CommercialTestimonials","CommercialContact"]){
    assert.ok(landing.includes("function "+component+"()"),component);
    assert.ok(landing.includes("<"+component+"/>"),component);
  }
});
test("R039 commercial landing preserves portfolio, enquiry and premium access",()=>{
  assert.match(landing,/cases\.map/);
  assert.match(landing,/caseAsset\(item\)/);
  assert.match(landing,/loading="lazy"/);
  assert.match(landing,/mailto:/);
  assert.match(landing,/\/login\?return_to=\/app/);
  for(const id of ["projetos","servicos","sobre","depoimentos","contato"]){
    assert.ok(landing.includes('id="'+id+'"'));
    assert.ok(landing.includes('href="#'+id+'"'));
  }
});
test("R039 public landing does not expose internal operations",()=>{
  assert.doesNotMatch(landing,/Ghostwriter|Approval Center|CognitiveStory|external_write|SHA-256/);
  assert.doesNotMatch(landing,/to="\/app\//);
});
test("canvas retains explicit low-power budget",()=>{
  const canvas=fs.readFileSync("src/components/CognitiveCanvas.tsx","utf8");
  assert.match(canvas,/count=lowPower\?12:26/);
  assert.match(canvas,/pointer: coarse/);
  assert.match(canvas,/visibilitychange/);
});
test("case media remains lazy below hero and supports local production mode",()=>{
  const reel=fs.readFileSync("src/landing/CaseReel.tsx","utf8");
  const cases=fs.readFileSync("src/landing/cases.ts","utf8");
  assert.match(reel,/loading=\{index===0\?"eager":"lazy"\}/);
  assert.match(cases,/VITE_GLIP_CASE_ASSET_MODE/);assert.match(cases,/localUrl/);
});
test("governed project memory remains exposed without send/publish",()=>{
  assert.match(api,/memoryCandidates/);assert.match(api,/promoteMemory/);assert.match(api,/approvedVersions/);
  assert.equal(/\/send\b/.test(api),false);assert.equal(/\/publish\b/.test(api),false);
});

test("GLiP original brand assets and public profile are preserved",()=>{
  for(const [file,hash] of [["glip-logo.webp","600b399ba8fa6608aa6c5bbfaee4e0be207d4fc31a1d87789068858fc5eaa817"],["sabrina-hasse.webp","d4024c806f60f0988f146a36a0e1b2e51064151d5c2d1462bf8fcef905623166"]]){
    const data=fs.readFileSync("public/media/brand/"+file);
    assert.equal(data.subarray(8,12).toString(),"WEBP");
    assert.equal(createHash("sha256").update(data).digest("hex"),hash);
    assert.ok(landing.includes('src="/media/brand/'+file+'"'));
  }
  assert.match(landing,/#757a4d/);
  assert.match(landing,/Sabrina Hasse/);
});

test("GLiP visual identity uses olive bands and customer contact",()=>{
  assert.match(landing,/\.gc-header\{background:var\(--accent\)/);
  assert.match(landing,/\.gc-hero-band\{background:var\(--action\)/);
  assert.match(landing,/https:\/\/wa\.me\/5551984600089/);
  assert.match(landing,/rel="noopener noreferrer"/);
  assert.match(landing,/CommercialTestimonials/);
});
