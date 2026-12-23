import {useEffect,useState,useRef} from "react";
import {Link} from "react-router-dom";
import Shell from "../components/Shell";
import {api} from "../api";
import {projectStatus} from "../operations/journey.mjs";

export default function Workspace(){
  const [projects,setProjects]=useState<any[]>([]);
  const [name,setName]=useState("");
  const [error,setError]=useState("");
  const [success,setSuccess]=useState("");
  const [creating,setCreating]=useState(false);
  const [loading,setLoading]=useState(true);

  const pending=useRef<{name:string,key:string}|null>(null);
  const lock=useRef(false);
  async function load(){
    try{
      const items=await api.projects();
      setProjects(items);
      setError("");
    }catch(e:any){
      setError("Não foi possível carregar os projetos.");
    }finally{setLoading(false);}
  }

  useEffect(()=>{
    void load();
  },[]);

  async function create(e:React.FormEvent){
    e.preventDefault();
    const projectName=name.trim();
    if(!projectName||lock.current)return;
    lock.current=true;
    if(pending.current?.name!==projectName)pending.current={name:projectName,key:crypto.randomUUID()};

    setCreating(true);
    setError("");
    setSuccess("");

    try{
      const created=await api.createProject(projectName,pending.current!.key);
      pending.current=null;
      setName("");

      if(created?.id){
        setProjects(current=>{
          const withoutDuplicate=current.filter(p=>p.id!==created.id);
          return [created,...withoutDuplicate];
        });
      }else{
        await load();
      }

      setSuccess(`Projeto "${created?.name||projectName}" criado com sucesso.`);
    }catch(e:any){
      setError(e?.message||"Não foi possível criar o projeto.");
    }finally{
      lock.current=false;
      setCreating(false);
    }
  }

  return <Shell>
    <div className="page-head">
      <div>
        <span className="section-kicker">ESPAÇO DE TRABALHO</span>
        <h1>Projetos</h1>
        <p>Contexto operacional, inteligência e decisões em um único fluxo.</p>
      </div>
      <Link className="button ghost" to="/app/approvals">Central de aprovações</Link>
    </div>

    {error&&<div className="notice error" role="alert">{error}</div>}
    {success&&<div className="notice" role="status">{success}</div>}

    <form className="new-project" onSubmit={create}>
      <label className="glip-new-project-label">Nome do novo projeto
      <input required
        value={name}
        onChange={e=>setName(e.target.value)}
        placeholder="Nome do novo projeto"
        disabled={creating}
      /></label>
      <button className="button primary" disabled={creating||!name.trim()}>
        {creating?"Criando...":"Criar projeto"}
      </button>
    </form>

    <div className="project-grid">
      {loading&&<p role="status">Carregando projetos…</p>}
      {!loading&&!error&&!projects.length&&<div className="glass empty">Nenhum projeto cadastrado. Comece criando um projeto acima.</div>}
      {projects.map(p=>
        <Link key={p.id} to={`/app/projects/${p.id}`} className="glass project-card">
          <div>
            <span className="pill">{projectStatus(p.status)}</span>
            <small>Contexto v{p.context_version}</small>
          </div>
          <h3>{p.name}</h3>
          <p>{p.description||"Pronto para receber contexto, tarefas e inteligência."}</p>
          <b>Abrir projeto →</b>
        </Link>
      )}
    </div>
  </Shell>
}
