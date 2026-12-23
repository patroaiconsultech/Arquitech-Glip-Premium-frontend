import {useEffect,useState} from "react";
import {Link,useParams,useSearchParams} from "react-router-dom";
import Shell from "../components/Shell";
import {api} from "../api";
import PrimiciasEntry from "./PrimiciasEntry";
import {DocumentUpload,DocumentPDFDetail} from "./DocumentIngestion";
import ManualLibrary from "./ManualLibrary";
import {formatBudget} from "../operations/budget.mjs";
import {formatProjectDate} from "../operations/journey.mjs";

const loaders:Record<string,(id:string)=>Promise<any[]>>={
  stages:api.stages,tasks:api.tasks,milestones:api.milestones,schedule:api.schedule,
  budgets:api.budgets,documents:api.documents,decisions:api.decisions,assets:api.assets,
  communications:api.communications,providers:api.projectProviders,memory:api.memory,executions:api.executions
};
const labels:Record<string,string>={
  stages:"Etapas",tasks:"Tarefas",milestones:"Marcos",schedule:"Cronograma",
  budgets:"Orçamento",documents:"Documentos e manuais",decisions:"Decisões",assets:"Mídia / 3D / BIM",
  communications:"Comunicação",providers:"Prestadores",memory:"Memória",executions:"Execuções"
};
const statusLabels:Record<string,string>={open:"Aberta",draft:"Rascunho",completed:"Concluída",pending:"Pendente",planned:"Planejado"};
function Records({projectId,view}:{projectId:string;view:string}){
  const [items,setItems]=useState<any[]>([]),[error,setError]=useState(""),[loading,setLoading]=useState(true),[revision,setRevision]=useState(0),[expanded,setExpanded]=useState<string|null>(null);
  useEffect(()=>{
    let active=true;
    setLoading(true);setError("");
    const load=loaders[view];
    if(!load){setError("Módulo indisponível.");setLoading(false);return;}
    load(projectId).then(rows=>{if(active)setItems(rows)}).catch(()=>{if(active){setItems([]);setError("Não foi possível carregar os registros.");}}).finally(()=>{if(active)setLoading(false)});
    return()=>{active=false};
  },[projectId,view,revision]);
  const detailViews=["tasks","documents","budgets"];
  return <>
    {error&&<div className="notice error" role="alert">{error} <button className="button ghost" onClick={()=>setRevision(n=>n+1)}>Tentar novamente</button></div>}
    {!error&&view==="documents"&&<DocumentUpload projectId={projectId} onSaved={()=>setRevision(n=>n+1)}/>}
    {!error&&view==="documents"&&<ManualLibrary projectId={projectId} documents={items}/>}
    {!error&&detailViews.includes(view)&&<PrimiciasEntry projectId={projectId} view={view} onSaved={()=>setRevision(n=>n+1)}/>}
    {loading&&<p role="status">Carregando registros…</p>}
    <div className="operation-list">
      {!loading&&!error&&items.map((x:any)=>{
        const title=x.title||x.name||x.label||x.subject||x.summary||x.fact_key||x.capability_id||"Registro";
        const status=statusLabels[x.status]||x.status||x.asset_type||x.channel||x.classification||"";
        return <div className="glass panel" key={x.id}>
          <div className="operation-row"><div><strong>{title}</strong><small>{status}</small></div>
          {view==="budgets"?<strong>{formatBudget(x.amount_cents,x.currency)}</strong>:<span className="glip-operation-date">{view==="tasks"?formatProjectDate(x.due_at):((x.due_at||x.starts_at||x.created_at||x.occurred_at)?formatProjectDate(x.due_at||x.starts_at||x.created_at||x.occurred_at):"")}</span>}
          {detailViews.includes(view)&&<button className="button ghost" type="button" aria-expanded={expanded===x.id} onClick={()=>setExpanded(expanded===x.id?null:x.id)}>{expanded===x.id?"Fechar":"Ver detalhes"}</button>}</div>
          {expanded===x.id&&<div>
            {view==="tasks"&&<p>Prazo: {formatProjectDate(x.due_at)} · Status: {status||"Não definido"}</p>}
            {view==="documents"&&<><p>Referência: {x.storage_ref||"Não informada"}</p><p>Versão: {x.version??"—"} · Classificação: {x.classification||"—"}</p>{x.verified_sha256&&x.allowed_purposes?.includes("manual_review")&&<DocumentPDFDetail key={x.id} projectId={projectId} document={x}/>}</>}
            {view==="budgets"&&<><p>Origem e premissas: {x.notes||"Não informadas"}</p><p>Status: {status}</p></>}
          </div>}
        </div>;
      })}
      {!loading&&!items.length&&!error&&<div className="glass empty">Nenhum registro neste módulo.</div>}
    </div>
  </>;
}
export default function ProjectOperations(){
  const {projectId=""}=useParams(),[q]=useSearchParams();
  const view=q.get("view")||"tasks";
  return <Shell>
    <nav className="glip-breadcrumb" aria-label="Localização"><Link to="/app">Projetos</Link><span aria-hidden="true">›</span><Link to={`/app/projects/${projectId}`}>Projeto</Link><span aria-hidden="true">›</span><span aria-current="page">{labels[view]||"Módulo"}</span></nav>
    <div className="page-head"><div><h1>{labels[view]||"Módulo indisponível"}</h1><p>Registros do projeto</p></div><Link className="button ghost" to={`/app/projects/${projectId}`}>Voltar ao projeto</Link></div>
    <nav aria-label="Módulos do projeto" className="glip-module-nav">
      {Object.entries(labels).map(([key,label])=><Link key={key} className={"button "+(view===key?"primary":"ghost")} aria-current={view===key?"page":undefined} to={`/app/projects/${projectId}/operations?view=${key}`}>{label}</Link>)}
    </nav>
    <Records key={projectId+":"+view} projectId={projectId} view={view}/>
  </Shell>
}
