import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {budgetCents,formatBudget} from "../src/operations/budget.mjs";
test("BRL exact cent conversion",()=>{for(const [input,expected] of [["15000,25",1500025],["0,01",1],["10.5",1050],["100",10000],["21474836,47",2147483647]])assert.equal(budgetCents(input),expected);});
test("BRL rejects ambiguous/overflow/negative/nonfinancial values",()=>{for(const input of ["1.000,00","1e3","-1","NaN","","0","0,00","1,234","21474836,48","Infinity"])assert.equal(budgetCents(input),null);});
test("budget rendering is BRL only",()=>{assert.match(formatBudget(1234),/12,34/);assert.equal(formatBudget(-1),"Valor indisponível");assert.equal(formatBudget(100,"USD"),"Valor indisponível");});
test("scope and budgets use existing API contracts without auto approval",()=>{const s=fs.readFileSync("src/api.ts","utf8");assert.match(s,/updateScope:.*method:"PATCH"/);assert.match(s,/createBudget:.*amount_cents.*currency:"BRL"/);assert.doesNotMatch(s,/createBudget:.*status:"approved"/);});
test("module navigation isolates view state and handles uncertain writes",()=>{const s=fs.readFileSync("src/routes/ProjectOperations.tsx","utf8"),f=fs.readFileSync("src/routes/PrimiciasEntry.tsx","utf8");assert.ok(s.includes('key={projectId+":"+view}'));assert.match(s,/return\(\)=>\{active=false\}/);assert.match(s,/Ver detalhes/);assert.match(f,/lock.current\|\|uncertain/);assert.match(f,/não envia arquivo/);});
