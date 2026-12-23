import {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
import Shell from "../components/Shell";
import {api} from "../api";
import ProjectScope from "./ProjectScope";
import {projectJourney,projectModuleHref,projectStatus} from "../operations/journey.mjs";
import type {ModuleTarget} from "../operations/journey.mjs";

// Labels remain in the route responsible for rendering the modules.
const moduleLabels:Record<string,string>={
  schedule:"Cronograma (Timeline)",stages:"Etapas",tasks:"Tarefas",milestones:"Marcos",
  documents:"Documentos e manuais",decisions:"Decisões",assets:"Mídia / 3D / BIM",
  providers:"Prestadores",budgets:"Orçamento",communications:"Comunicação",
  memory:"Memória",executions:"Execuções",artifacts:"Artefatos & CAD/BIM",
  "visual-ai":"Estúdio Visual IA","/app/approvals":"Aprovações"
};
const moduleLabel=(item:ModuleTarget)=>moduleLabels[item.view||item.route||item.global||""]||"Módulo";
export default function ProjectPage(){const {projectId=""}=useParams();return <ProjectDetail key={projectId} projectId={projectId}/>;}
function ProjectDetail({projectId}:{projectId:string}){
  const [p,setP]=useState<any>(),[s,setS]=useState<any>(),[ov,setOv]=useState<any>(),[memory,setMemory]=useState<any[]>([]),[executions,setExecutions]=useState<any[]>([]),[error,setError]=useState("");
  useEffect(()=>{
    api.project(projectId).then(setP).catch(()=>setError("Não foi possível abrir o projeto."));
    api.summary(projectId).then(setS).catch(()=>{});
    api.overview(projectId).then(setOv).catch(()=>{});
    api.memory(projectId).then(setMemory).catch(()=>{});
    api.executions(projectId).then(setExecutions).catch(()=>{});
  },[projectId]);
  if(!p)return <Shell><p role="status">{error||"Carregando…"}</p><Link to="/app">Voltar aos projetos</Link></Shell>;
  return <Shell>
    <nav className="glip-breadcrumb" aria-label="Localização"><Link to="/app">Projetos</Link><span aria-hidden="true">›</span><span aria-current="page">{p.name}</span></nav>
    <div className="page-head"><div>
      <span className="section-kicker">PROJETO · CONTEXTO v{p.context_version}</span>
      <h1>{p.name}</h1><p>{p.description||"Organize o trabalho da GLiP Arquitetura em um único lugar."}</p>
    </div><div className="project-head-actions">
      <Link className="button ghost" to={`/app/projects/${projectId}/memory`}>Base de conhecimento</Link>
      <Link className="button primary" to={`/app/projects/${projectId}/ghostwriter`}>Hyper Sabrina</Link>
    </div></div>

    <div className="metric-grid">
      <div className="glass metric"><small>Status do projeto</small><strong>{projectStatus(p.status)}</strong></div>
      <Link className="glass metric metric-action" to={projectModuleHref(projectId,{view:"tasks"})}><small>Pendências</small><strong>{s?.pending_items?.length??"—"}</strong><span>Ver tarefas →</span></Link>
      <Link className="glass metric metric-action" to={projectModuleHref(projectId,{view:"decisions"})}><small>Decisões</small><strong>{ov?.counts?.decisions??"—"}</strong><span>Ver decisões →</span></Link>
      <Link className="glass metric metric-action" to={projectModuleHref(projectId,{view:"memory"})}><small>Memórias carregadas</small><strong>{memory.length}</strong><span>Ver memória →</span></Link>
    </div>

    {!p.archived_at&&<ProjectScope projectId={projectId} initial={p.description||""} onSaved={setP}/>}
    <section className="module-section" aria-labelledby="glip-journey-title">
      <span className="section-kicker">JORNADA DO PROJETO</span><h2 id="glip-journey-title">Operação do projeto</h2>
      <p className="glip-helper">Escolha a etapa do trabalho. Todos os módulos continuam disponíveis.</p>
      <div className="glip-journey">
        {projectJourney.map(group=><section className="glip-journey-group" key={group.id} aria-labelledby={"journey-"+group.id}>
          <div className="glip-journey-title"><h3 id={"journey-"+group.id}>{group.title}</h3><p>{group.description}</p></div>
          <div className="module-grid">
            {group.items.map(item=><Link className="glass module-card" key={projectModuleHref(projectId,item)} to={projectModuleHref(projectId,item)}>
              <strong>{moduleLabel(item)}</strong><span>{item.note||"Abrir →"}</span>
            </Link>)}
          </div>
        </section>)}
      </div>
    </section>

    <div className="project-v5-grid">
      <section className="glass panel"><span className="section-kicker">RESUMO DO PROJETO</span>
        <h2>Leitura executiva</h2><p>{s?.summary||"Inteligência opcional indisponível. O projeto continua operacional."}</p>
        <h4>Próximas ações</h4><ul>{s?.next_actions?.map((x:string)=><li key={x}>{x}</li>)}</ul>
      </section>
      <section className="glass panel"><span className="section-kicker">HISTÓRICO DE EXECUÇÕES</span>
        <h2>Execuções recentes</h2>
        {executions.slice(0,5).map(x=><div className="trace-row" key={x.id}>
          <b>{x.capability_id}</b><span>{projectStatus(x.status)}</span><small>{x.latency_ms??"—"}ms · repetições: {x.retry_count??0}</small>
        </div>)}
        {!executions.length&&<div className="empty">Nenhuma execução registrada.</div>}
      </section>
    </div>
  </Shell>
}
