import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import Shell from "../components/Shell";
import {api} from "../api";
import {dashboardRowHref,dashboardTaskNotice,formatProjectDate,projectStatus} from "../operations/journey.mjs";

function Rows({title,items,kind,id,keyName="title",empty,loading}:{title:string;items:any[];kind:string;id:string;keyName?:string;empty:string;loading:boolean}){
  return <section id={id} className="glass panel today-panel" aria-labelledby={id+"-title"}>
    <h2 id={id+"-title"} className="section-kicker">{title}</h2>
    {loading?<p role="status">Carregando…</p>:items.length?items.slice(0,8).map((x:any)=>{
      const href=dashboardRowHref(x,kind);
      return <div className="today-row" key={x.id}>
        <div><strong>{x[keyName]||x.name||"Registro"}</strong><small>{x.due_at?formatProjectDate(x.due_at):x.status?projectStatus(x.status):""}</small></div>
        {href&&<Link to={href}>{kind==="approvals"?"Ver aprovação":kind==="decisions"?"Ver decisões":"Ver no projeto"} →</Link>}
      </div>;
    }):<div className="empty">{empty}</div>}
  </section>
}
export default function Today(){
  const [data,setData]=useState<any>(),[error,setError]=useState(""),[loading,setLoading]=useState(true),[retry,setRetry]=useState(0);
  useEffect(()=>{
    let active=true;
    setLoading(true);setError("");setData(undefined);
    api.today().then(d=>{if(active)setData(d)}).catch(()=>{if(active)setError("Não foi possível carregar a visão de hoje.")}).finally(()=>{if(active)setLoading(false)});
    return()=>{active=false};
  },[retry]);
  return <Shell>
    <div className="page-head"><div>
      <span className="section-kicker">HOJE</span>
      <h1>O que precisa de atenção</h1>
      <p>Pendências, decisões e próximos prazos em uma visão operacional.</p>
    </div></div>
    {error&&<div role="alert" className="notice error">{error} <button type="button" className="button ghost" onClick={()=>setRetry(n=>n+1)}>Tentar novamente</button></div>}
    <div className="metric-grid">
      <Link className="glass metric metric-action" to="/app"><small>Projetos</small><strong>{data?.counts?.projects??"—"}</strong><span>Abrir projetos →</span></Link>
      <a className="glass metric metric-action" href="#tarefas-pendentes"><small>Tarefas pendentes</small><strong>{data?.counts?.pending_tasks??"—"}</strong><span>Entender pendências →</span></a>
      <a className="glass metric metric-action" href="#decisoes-abertas"><small>Decisões abertas</small><strong>{data?.counts?.open_decisions??"—"}</strong><span>Ver decisões →</span></a>
      <Link className="glass metric metric-action" to="/app/approvals"><small>Aprovações</small><strong>{data?.counts?.awaiting_approvals??"—"}</strong><span>Central de aprovações →</span></Link>
    </div>
    {loading&&<p role="status">Buscando dados do escritório…</p>}
    {data&&!error&&<>
      <section className="glass panel glip-task-notice" id="tarefas-pendentes" aria-labelledby="tarefas-pendentes-title">
        <h2 id="tarefas-pendentes-title">Tarefas pendentes</h2>
        <p>{dashboardTaskNotice(data)}</p>
        <Link className="button ghost" to="/app">Consultar tarefas por projeto →</Link>
      </section>
      <div className="today-grid">
        <Rows title="ATRASOS" id="atrasos" kind="tasks" items={data.overdue_tasks||[]} loading={loading} empty="Nenhuma tarefa atrasada informada."/>
        <Rows title="DECISÕES ABERTAS" id="decisoes-abertas" kind="decisions" items={data.open_decisions||[]} loading={loading} empty="Nenhuma decisão aberta informada."/>
        <Rows title="AGUARDANDO APROVAÇÃO" id="aguardando-aprovacao" kind="approvals" items={data.awaiting_approvals||[]} keyName="draft_id" loading={loading} empty="Nenhuma aprovação aguardando nesta visão."/>
        <Rows title="PRÓXIMOS PRAZOS (14 DIAS)" id="proximos-prazos" kind="tasks" items={data.next_deadlines||[]} loading={loading} empty="Nenhum prazo próximo informado. Consulte também tarefas posteriores ou sem prazo."/>
      </div>
      <section className="glass panel risk-projects">
        <h2 className="section-kicker">PROJETOS EM RISCO</h2>
        <div className="project-grid">{(data.risk_projects||[]).map((x:any)=>
          <Link className="glass project-card" key={x.id} to={`/app/projects/${encodeURIComponent(x.id)}`}>
            <span className="pill">{projectStatus(x.status)}</span><h3>{x.name}</h3><p>{x.current_stage||"Etapa não informada"}</p>
          </Link>)}</div>
        {!data.risk_projects?.length&&<div className="empty">Nenhum risco explícito ou atraso detectado nesta visão.</div>}
      </section>
    </>}
  </Shell>
}
