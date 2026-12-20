import {useState,useRef} from "react";
import {api} from "../api";
export default function PrimiciasEntry({projectId,view,onSaved}:{projectId:string;view:string;onSaved:()=>void}){
 const [name,setName]=useState("");const [ref,setRef]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);const lock=useRef(false);
 async function submit(e:React.FormEvent){e.preventDefault();if(lock.current||!name.trim()||(view==="documents"&&!ref.trim()))return;lock.current=true;setBusy(true);setMessage("");try{if(view==="tasks")await api.createTask(projectId,name.trim());else await api.createDocument(projectId,name.trim(),ref.trim());setName("");setRef("");setMessage("Registro salvo.");onSaved();}catch{setMessage("Falha ou resultado incerto. Confira a lista antes de repetir.");}finally{lock.current=false;setBusy(false);}}
 return <form className="glass panel" onSubmit={submit}><h2>{view==="tasks"?"Nova tarefa":"Registrar referência documental"}</h2><label>Nome<input required value={name} disabled={busy} onChange={e=>setName(e.target.value)}/></label>{view==="documents"&&<label>Referência de armazenamento autorizada (não envia arquivo)<input required value={ref} disabled={busy} onChange={e=>setRef(e.target.value)}/></label>}<button className="button primary" disabled={busy}>Salvar</button><p role="status">{message}</p></form>
}
