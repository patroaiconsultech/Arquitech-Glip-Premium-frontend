import {useState,useRef} from "react";
import {api} from "../api";
import {budgetCents} from "../operations/budget.mjs";

export default function PrimiciasEntry({projectId,view,onSaved}:{projectId:string;view:string;onSaved:()=>void}){
 const [name,setName]=useState(""),[ref,setRef]=useState(""),[amount,setAmount]=useState(""),[notes,setNotes]=useState(""),[due,setDue]=useState("");
 const [message,setMessage]=useState(""),[busy,setBusy]=useState(false),[uncertain,setUncertain]=useState(false);
 const lock=useRef(false);
 async function submit(e:React.FormEvent){
   e.preventDefault();
   if(lock.current||uncertain||!name.trim()||(view==="documents"&&!ref.trim()))return;
   const cents=budgetCents(amount);
   if(view==="budgets"&&(cents===null||!notes.trim())){setMessage("Informe um valor em reais, sem separador de milhares, e a origem da estimativa.");return;}
   lock.current=true;setBusy(true);setMessage("");
   try{
     if(view==="tasks")await api.createTask(projectId,name.trim(),due?due+"T00:00:00Z":undefined);
     else if(view==="documents")await api.createDocument(projectId,name.trim(),ref.trim());
     else if(view==="budgets"&&cents!==null)await api.createBudget(projectId,name.trim(),cents,notes.trim());
     else throw new Error("unsupported_module");
     setName("");setRef("");setAmount("");setNotes("");setDue("");setMessage("Registro salvo.");onSaved();
   }catch{
     setUncertain(true);setMessage("Não foi possível confirmar a gravação. Confira os registros atualizados antes de repetir.");onSaved();
   }finally{lock.current=false;setBusy(false);}
 }
 return <form className="glass panel" onSubmit={submit}>
   <h2>{view==="tasks"?"Nova tarefa":view==="budgets"?"Novo orçamento preliminar":"Registrar referência documental"}</h2>
   <label>{view==="budgets"?"Descrição do orçamento":"Nome"}<input required maxLength={view==="budgets"?160:255} value={name} disabled={busy||uncertain} onChange={e=>setName(e.target.value)}/></label>
   {view==="tasks"&&<label>Prazo (opcional)<input type="date" value={due} disabled={busy||uncertain} onChange={e=>setDue(e.target.value)}/></label>}
   {view==="documents"&&<><label>Referência de armazenamento autorizada (não envia arquivo)<input required maxLength={500} value={ref} disabled={busy||uncertain} onChange={e=>setRef(e.target.value)}/></label><p>Use uma referência já autorizada. O envio de arquivos ainda não está disponível neste módulo.</p></>}
   {view==="budgets"&&<>
     <label>Valor total estimado (R$)<input inputMode="decimal" required placeholder="Ex.: 15000,00" value={amount} disabled={busy||uncertain} onChange={e=>setAmount(e.target.value)}/></label>
     <label>Origem da estimativa e premissas<textarea required maxLength={4000} rows={3} value={notes} disabled={busy||uncertain} onChange={e=>setNotes(e.target.value)} placeholder="Ex.: cotação de prestador, referência de custos, data e inclusões."/></label>
     <p>O orçamento será salvo como rascunho manual. Não é uma cotação automática nem uma contratação.</p>
   </>}
   <button className="button primary" disabled={busy||uncertain}>{busy?"Salvando…":"Salvar"}</button>
   {uncertain&&<button type="button" className="button ghost" onClick={()=>{setUncertain(false);setMessage("Confira a lista antes de salvar novamente.");}}>Já conferi os registros</button>}
   <p role="status">{message}</p>
 </form>
}
