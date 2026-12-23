import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {projectJourney,projectModuleHref,projectStatus,formatProjectDate,dashboardTaskNotice,dashboardRowHref} from "../src/operations/journey.mjs";

const flat=projectJourney.flatMap(g=>g.items);
const read=p=>fs.readFileSync(p,"utf8");
test("jornada preserva os 14 destinos existentes e acrescenta Marcos, sem duplicações",()=>{
 const found=flat.map(x=>projectModuleHref("projeto-1",x));
 const views=["schedule","stages","tasks","decisions","documents","assets","providers","budgets","communications","memory","executions","milestones"];
 assert.equal(found.length,15);assert.equal(new Set(found).size,15);
 for(const view of views)assert.ok(found.includes("/app/projects/projeto-1/operations?view="+view));
 for(const route of ["artifacts","visual-ai"])assert.ok(found.includes("/app/projects/projeto-1/"+route));
 assert.ok(found.includes("/app/approvals"));
});
test("jornada mostra documentos e manuais como passo explícito e mantém IA opcional",()=>{
 const group=projectJourney.find(g=>g.id==="documents");
 assert.ok(group.items.some(i=>i.view==="documents"));
 assert.equal(group.items.find(i=>i.route==="visual-ai").note,"Consulte disponibilidade");
});
test("rotas codificam segmento do projeto e destinam ações ao módulo certo",()=>{
 assert.equal(projectModuleHref("a/b ? ",{view:"documents"}),"/app/projects/a%2Fb%20%3F%20/operations?view=documents");
 assert.equal(dashboardRowHref({project_id:"p",type:"milestone"},"tasks"),"/app/projects/p/operations?view=milestones");
 assert.equal(dashboardRowHref({project_id:"p"},"tasks"),"/app/projects/p/operations?view=tasks");
 assert.equal(dashboardRowHref({project_id:"p"},"decisions"),"/app/projects/p/operations?view=decisions");
 assert.equal(dashboardRowHref({},"approvals"),"/app/approvals");
 assert.equal(dashboardRowHref({},"tasks"),null);
});
test("datas em pt-BR sem alteração do dia por timezone",()=>{
 assert.equal(formatProjectDate("2026-12-23T00:00:00Z"),"23/12/2026");
 assert.equal(formatProjectDate("2024-02-29"),"29/02/2024");
 assert.equal(formatProjectDate(null),"Sem prazo");
 for(const d of ["2026-02-29","2026-00-01","2026-05-99","bad"])assert.equal(formatProjectDate(d),"Data não informada");
});
test("tradução de status conserva status desconhecido e não presume um estado",()=>{
 assert.equal(projectStatus("planning"),"Planejamento");assert.equal(projectStatus("at_risk"),"Em risco");assert.equal(projectStatus("future"),"future");assert.equal(projectStatus("__proto__"),"__proto__");assert.equal(projectStatus(null),"Não informado");
});
test("Hoje distingue pendência total de janela de 14 dias e erro",()=>{
 assert.match(dashboardTaskNotice({counts:{pending_tasks:2},overdue_tasks:[],next_deadlines:[]}),/2 tarefa\(s\) pendente\(s\).*14 dias.*sem prazo/);
 assert.equal(dashboardTaskNotice({counts:{pending_tasks:0}}),"Nenhuma tarefa pendente informada.");
 assert.match(dashboardTaskNotice(undefined),/Não foi possível confirmar/);
});
test("rotas de entrada usam os helpers e as seções/links acessíveis",()=>{
 const page=read("src/routes/ProjectPage.tsx"),today=read("src/routes/Today.tsx"),workspace=read("src/routes/Workspace.tsx"),operations=read("src/routes/ProjectOperations.tsx");
 assert.match(page,/projectJourney\.map/);assert.match(page,/projectModuleHref\(projectId,item\)/);
 assert.match(page,/aria-label="Localização"/);assert.match(today,/dashboardTaskNotice\(data\)/);assert.match(today,/href="#tarefas-pendentes"/);assert.match(today,/id="tarefas-pendentes"/);
 assert.match(today,/data&&!error/);assert.match(today,/role="alert"/);
 assert.match(workspace,/label className="glip-new-project-label"/);assert.match(workspace,/pending\.current!.key/);assert.match(operations,/formatProjectDate\(x.due_at\)/);
});
test("navegação atual e formulários privados permanecem íntegros",()=>{
 const op=read("src/routes/ProjectOperations.tsx"),shell=read("src/components/Shell.tsx");
 assert.match(op,/view==="documents"&&<DocumentUpload/);
 assert.match(op,/view==="documents"&&<ManualLibrary/);
 assert.match(op,/api\.documents/);assert.match(shell,/api\.logout/);
 assert.match(shell,/location.pathname.startsWith\("\/app\/projects\/"\)/);
 assert.match(shell,/immersive\?" app-shell--intelligence":" glip-ux-v2"/);
});
test("tema escopado, acessibilidade, adaptação a tela pequena",()=>{
 const css=read("src/glip-workspace-ux.css");assert.match(css,/\.glip-ux-v2 .*focus-visible/);assert.match(css,/min-height:44px/);assert.match(css,/@media\(max-width:560px\)/);
 assert.doesNotMatch(css,/^:root\s*\{/m);
});
