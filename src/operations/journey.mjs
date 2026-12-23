export const projectJourney = Object.freeze([
  {id:"plan",title:"1. Planejamento",description:"Organize etapas, prazos e atividades.",items:[
    {name:"Etapas",view:"stages"},{name:"Cronograma",view:"schedule"},{name:"Tarefas",view:"tasks"},{name:"Marcos",view:"milestones"}
  ]},
  {id:"documents",title:"2. Documentos e projeto técnico",description:"Consulte manuais, desenhos e evidências.",items:[
    {name:"Documentos e manuais",view:"documents"},{name:"Mídia / 3D / BIM",view:"assets"},{name:"Artefatos e CAD/BIM",route:"artifacts"},{name:"Estúdio Visual IA",route:"visual-ai",note:"Consulte disponibilidade"}
  ]},
  {id:"execution",title:"3. Custos e execução",description:"Acompanhe estimativas, prestadores e comunicação.",items:[
    {name:"Orçamento",view:"budgets"},{name:"Prestadores",view:"providers"},{name:"Comunicação",view:"communications"},{name:"Decisões",view:"decisions"},{name:"Aprovações",global:"/app/approvals"}
  ]},
  {id:"history",title:"4. Histórico e inteligência",description:"Revise contexto e execuções registradas.",items:[
    {name:"Memória",view:"memory"},{name:"Execuções",view:"executions"}
  ]}
]);
export function projectModuleHref(projectId,item){
  const prefix="/app/projects/"+encodeURIComponent(projectId);
  return item.global || (item.route ? prefix+"/"+item.route : prefix+"/operations?view="+encodeURIComponent(item.view));
}
export function projectStatus(value){
  const labels={planning:"Planejamento",active:"Em andamento",in_progress:"Em andamento",completed:"Concluído",done:"Concluído",blocked:"Bloqueado",at_risk:"Em risco",archived:"Arquivado",open:"Aberto",draft:"Rascunho",pending:"Pendente",planned:"Planejado"};
  return typeof value==="string" && Object.hasOwn(labels,value) ? labels[value] : (typeof value==="string" && value ? value : "Não informado");
}
// Format an ISO calendar date without timezone shift; reject invalid dates.
export function formatProjectDate(value){
  if(typeof value!=="string")return "Sem prazo";
  const parts=/^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(value);
  if(!parts)return "Data não informada";
  const [,year,month,day]=parts;
  const d=new Date(year+"-"+month+"-"+day+"T00:00:00Z");
  if(!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10)!==year+"-"+month+"-"+day)return "Data não informada";
  return day+"/"+month+"/"+year;
}
export function dashboardTaskNotice(data){
  const count=data?.counts?.pending_tasks;
  if(!Number.isInteger(count)||count<0)return "Não foi possível confirmar a quantidade de tarefas.";
  if(count===0)return "Nenhuma tarefa pendente informada.";
  // Source supplies only overdue and next 14-day tasks, not every pending task.
  return count+" tarefa(s) pendente(s) no escritório. A lista de Hoje mostra atrasos e os próximos 14 dias; tarefas sem prazo ou posteriores devem ser consultadas nos projetos.";
}
export function dashboardRowHref(row,kind){
  if(kind==="approvals")return "/app/approvals";
  if(!row?.project_id)return null;
  const project="/app/projects/"+encodeURIComponent(row.project_id);
  if(kind==="tasks")return project+"/operations?view="+(row.type==="milestone"?"milestones":"tasks");
  if(kind==="decisions")return project+"/operations?view=decisions";
  return project;
}
