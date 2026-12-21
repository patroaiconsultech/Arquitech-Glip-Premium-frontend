import {useState,useRef} from "react";
import {api} from "../api";
export default function ProjectScope({projectId,initial,onSaved}:{projectId:string;initial:string;onSaved:(p:any)=>void}){
  const [value,setValue]=useState(initial),[saved,setSaved]=useState(initial),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
  const lock=useRef(false);
  async function submit(e:React.FormEvent){
    e.preventDefault();if(lock.current||value.trim()===saved)return;
    lock.current=true;setBusy(true);setMessage("");
    try{const p=await api.updateScope(projectId,value.trim());setSaved(p.description??"");setValue(p.description??"");onSaved(p);setMessage("Escopo salvo.");}
    catch{setMessage("Não foi possível confirmar a alteração. Reabra o projeto para conferir o escopo.");}
    finally{lock.current=false;setBusy(false);}
  }
  return <form className="glass panel" onSubmit={submit}>
    <h2>Escopo do projeto</h2><label>Briefing e entregáveis<textarea value={value} disabled={busy} maxLength={12000} rows={5} onChange={e=>setValue(e.target.value)} placeholder="Objetivos, levantamento, disciplinas, entregáveis e restrições do shopping."/></label>
    <button type="submit" className="button primary" disabled={busy||value.trim()===saved}>{busy?"Salvando…":"Salvar escopo"}</button><p role="status">{message}</p>
  </form>
}
