import {useEffect,useRef,useState} from "react";
import {api,type ManualRevision,type ManualSearch} from "../api";

type Linked=ManualRevision&{link_id:string};
function label(x:ManualRevision){return x.mall_name+" · "+x.title+" · revisão "+x.revision}
function errorText(e:unknown){
 const code=e instanceof Error?e.message:"";
 const messages:Record<string,string>={
  manual_revision_conflict:"Já existe uma revisão com esse nome e identificação. Não é possível substituir o PDF.",
  manual_revision_already_linked:"Já existe outra revisão vinculada. Retire o vínculo anterior antes de escolher a nova.",
  manual_library_admin_required:"A publicação no catálogo exige um administrador.",
  manual_source_archived:"O projeto de origem está arquivado.",
  manual_source_changed:"A integridade da fonte não foi confirmada.",
  document_storage_unavailable:"O armazenamento está indisponível."
 };
 return messages[code]||"Operação não confirmada. Atualize os registros antes de repetir.";
}
export default function ManualLibrary({projectId,documents}:{projectId:string;documents:any[]}){
 const [catalog,setCatalog]=useState<ManualRevision[]>([]),[links,setLinks]=useState<Linked[]>([]),[canPublish,setCanPublish]=useState(false);
 const [loaded,setLoaded]=useState(false),[error,setError]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[epoch,setEpoch]=useState(0);
 const [documentId,setDocumentId]=useState(""),[mall,setMall]=useState(""),[title,setTitle]=useState(""),[revision,setRevision]=useState("");
 const [selected,setSelected]=useState(""),[query,setQuery]=useState(""),[results,setResults]=useState<ManualSearch|null>(null);
 const lock=useRef(false);
 useEffect(()=>{
   let active=true;setLoaded(false);setError("");
   Promise.all([api.manualCatalog(),api.projectManuals(projectId)]).then(([c,l])=>{if(active){setCatalog(c.revisions);setCanPublish(c.can_publish);setLinks(l);setLoaded(true)}}).catch(()=>{if(active)setError("A biblioteca ainda não está disponível ou não pôde ser carregada.")});
   return()=>{active=false}
 },[projectId,epoch]);
 const refresh=()=>{setResults(null);setEpoch(n=>n+1)};
 async function run(action:()=>Promise<unknown>,success:string){
   if(lock.current)return;lock.current=true;setBusy(true);setMessage("");setResults(null);
   try{await action();setMessage(success);refresh()}catch(e){setMessage(errorText(e));refresh()}finally{lock.current=false;setBusy(false)}
 }
 async function search(e:React.FormEvent){
   e.preventDefault();if(lock.current||query.trim().length<3)return;
   lock.current=true;setBusy(true);setMessage("");setResults(null);
   try{setResults(await api.searchManuals(projectId,query.trim()))}catch(e2){setMessage(errorText(e2))}finally{lock.current=false;setBusy(false)}
 }
 const eligible=documents.filter(d=>d.active&&d.verified_sha256&&d.allowed_purposes?.includes("manual_review"));
 return <section className="glass panel">
   <h2>Biblioteca de manuais de shopping</h2>
   <p>Selecione a revisão expressamente aplicável ao projeto. Nenhuma regra é herdada automaticamente.</p>
   {error?<><p role="alert">{error}</p><button className="button ghost" onClick={refresh}>Tentar novamente</button></>:!loaded?<p role="status">Carregando biblioteca…</p>:<>
     {canPublish&&<form onSubmit={e=>{e.preventDefault();void run(()=>api.registerManual(projectId,{document_id:documentId,mall_name:mall,title,revision}),"Revisão cadastrada no catálogo do escritório.")}}>
       <h3>Publicar revisão no catálogo interno</h3>
       <label>PDF verificado deste projeto<select required value={documentId} disabled={busy} onChange={e=>setDocumentId(e.target.value)}><option value="">Selecione o PDF</option>{eligible.map(d=><option value={d.id} key={d.id}>{d.name}</option>)}</select></label>
       <label>Shopping (nome da unidade)<input required maxLength={160} value={mall} disabled={busy} onChange={e=>setMall(e.target.value)} placeholder="Ex.: Shopping Horizonte"/></label>
       <label>Nome do manual<input required maxLength={200} value={title} disabled={busy} onChange={e=>setTitle(e.target.value)}/></label>
       <label>Identificação da revisão<input required maxLength={80} value={revision} disabled={busy} onChange={e=>setRevision(e.target.value)} placeholder="Ex.: 02 / 2026"/></label>
       <p>Ao publicar, a revisão ficará disponível para vínculo por projetos deste escritório. Confirme que a fonte pode ser compartilhada internamente.</p>
       <button className="button primary" disabled={busy||!eligible.length||!documentId}>Cadastrar revisão</button>
     </form>}
     <form onSubmit={e=>{e.preventDefault();void run(()=>api.linkManual(projectId,selected),"Revisão vinculada ao projeto.")}}>
       <h3>Vincular manual existente</h3>
       <label>Revisão<select required value={selected} disabled={busy} onChange={e=>setSelected(e.target.value)}><option value="">Selecione a revisão</option>{catalog.map(r=><option key={r.id} value={r.id}>{label(r)}</option>)}</select></label>
       <button className="button primary" disabled={busy||!selected}>Vincular revisão</button>
     </form>
     <h3>Manuais vinculados</h3>
     {links.length?links.map(r=><div className="operation-row" key={r.link_id}><div><strong>{label(r)}</strong><small>{r.active?"Vinculado":"Revisão retirada do catálogo"}</small></div><button type="button" disabled={busy} className="button ghost" onClick={()=>run(()=>api.unlinkManual(projectId,r.link_id),"Vínculo retirado.")}>Retirar vínculo</button></div>):<p>Nenhuma revisão vinculada a este projeto.</p>}
     <form onSubmit={search}><h3>Pesquisar texto nos manuais vinculados</h3>
       <label>Palavra ou expressão<input required minLength={3} maxLength={120} disabled={busy} value={query} onChange={e=>{setQuery(e.target.value);setResults(null)}} placeholder="Ex.: horário de obra"/></label>
       <button className="button primary" disabled={busy||!links.length||query.trim().length<3}>Pesquisar</button>
     </form>
     {results&&<section><p role="status">{results.matches.length} ocorrência(s). {results.unavailable_count?results.unavailable_count+" fonte(s) indisponível(is). ":""}Busca limitada à prévia textual; não garante cobertura integral do manual.</p>
       {!results.matches.length&&<p>Nenhuma ocorrência encontrada na prévia. Consulte o PDF original.</p>}
       {results.matches.map((r,i)=><article key={r.id+":"+r.page+":"+i} className="glass panel"><strong>{label(r)} · página {r.page}</strong><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{r.excerpt}</p><small style={{overflowWrap:"anywhere"}}>SHA-256: {r.sha256}</small></article>)}
     </section>}
   </>}
   <p role="status">{busy?"Processando…":message}</p>
 </section>
}
