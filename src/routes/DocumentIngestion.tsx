import {useEffect,useRef,useState} from "react";
import {api} from "../api";
const errors:Record<string,string>={
 document_pdf_required:"Selecione um arquivo PDF válido.",
 document_pdf_invalid_or_processing_limit:"O PDF está inválido, protegido por senha ou excede os limites de processamento.",
 document_too_large:"O arquivo excede o tamanho permitido.",
 document_project_limit:"Limite de manuais deste projeto atingido.",
 document_storage_unavailable:"Armazenamento indisponível. Nenhum registro foi confirmado.",
 document_integrity_mismatch:"A integridade do arquivo não foi confirmada.",
 capability_required:"Sua conta não tem permissão para esta operação."
};
function describe(e:unknown){const code=e instanceof Error?e.message:"";return errors[code]||"Operação não confirmada. Confira a lista antes de repetir."}
export function DocumentUpload({projectId,onSaved}:{projectId:string;onSaved:()=>void}){
 const [cap,setCap]=useState<{enabled:boolean;max_bytes:number;max_pages:number;preview_pages:number}|null>(null);
 const [file,setFile]=useState<File|null>(null),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false);
 const lock=useRef(false),input=useRef<HTMLInputElement>(null);
 useEffect(()=>{let active=true;api.documentIngestionCapabilities(projectId).then(c=>{if(active)setCap(c)}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[projectId]);
 async function submit(e:React.FormEvent){
   e.preventDefault();
   if(lock.current||!cap?.enabled||!file)return;
   if(!file.name.toLowerCase().endsWith(".pdf")||file.size===0||file.size>cap.max_bytes){setMessage("Escolha um PDF dentro do limite de tamanho.");return}
   lock.current=true;setBusy(true);setMessage("");
   try{
     const r=await api.uploadProjectPDF(projectId,file);
     setMessage(r.duplicate?"O mesmo arquivo já estava registrado neste projeto.":"Manual salvo e verificado. "+r.pages+" página(s).");
     setFile(null);if(input.current)input.current.value="";onSaved();
   }catch(e){setMessage(describe(e));onSaved()}
   finally{setBusy(false);lock.current=false;}
 }
 return <section className="glass panel"><h2>Enviar manual PDF</h2>
   {failed||cap?.enabled===false?<p role="status">Ingestão indisponível neste ambiente ou para a sua conta. As referências documentais continuam disponíveis.</p>:!cap?<p role="status">Verificando armazenamento…</p>:
   <form onSubmit={submit}><p>PDF privado do projeto · até {(cap.max_bytes/1000000).toFixed(0)} MB e {cap.max_pages} páginas. Prévia textual de até {cap.preview_pages} páginas; sem envio para IA externa.</p>
     <label>Arquivo PDF<input ref={input} type="file" accept=".pdf,application/pdf" required disabled={busy} onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
     <button type="submit" className="button primary" disabled={!file||busy}>{busy?"Enviando e verificando…":"Enviar PDF"}</button>
     <p role="status">{message}</p>
   </form>}
 </section>
}
export function DocumentPDFDetail({projectId,document}:{projectId:string;document:any}){
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(""),[preview,setPreview]=useState<Awaited<ReturnType<typeof api.projectPDFPreview>>|null>(null);
 const lock=useRef(false);
 async function action(which:"preview"|"download"){
   if(lock.current)return;lock.current=true;setBusy(true);setMessage("");
   try{
     if(which==="preview")setPreview(await api.projectPDFPreview(projectId,document.id));
     else{const {blob}=await api.downloadProjectPDF(projectId,document.id);const url=URL.createObjectURL(blob);
       const a=window.document.createElement("a");a.href=url;a.download=document.name||"manual.pdf";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
   }catch(e){setMessage(describe(e))}finally{lock.current=false;setBusy(false)}
 }
 return <div>
   <p>PDF verificado · {document.verified_pages} página(s) · {Math.ceil(document.verified_size/1024)} KB</p>
   <p style={{overflowWrap:"anywhere"}}>SHA-256: {document.verified_sha256}</p>
   <button type="button" className="button ghost" disabled={busy} onClick={()=>action("download")}>Baixar PDF</button>{" "}
   <button type="button" className="button ghost" disabled={busy} onClick={()=>action("preview")}>Ler prévia</button>
   <p role="status">{message}</p>
   {preview&&<section><h3>Prévia textual por página</h3>
     <p>{preview.status==="ready"?"Prévia disponível.":preview.status==="partial"?"Prévia parcial; consulte o PDF completo.":preview.status==="no_extractable_text"?"PDF sem texto extraível. OCR ainda não disponível.":"Não foi possível extrair todo o texto."}</p>
     {preview.pages.map(p=><details key={p.page}><summary>Página {p.page}</summary><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{p.text||"Sem texto extraível nesta página."}</p></details>)}
     <p>O conteúdo é uma referência documental, não uma decisão técnica nem memória aprovada.</p>
   </section>}
 </div>
}
