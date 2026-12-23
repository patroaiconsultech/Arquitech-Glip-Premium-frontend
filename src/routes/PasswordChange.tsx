import {FormEvent,useEffect,useRef,useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import Shell from "../components/Shell";
import {api} from "../api";
import {passwordReentryUrl} from "../auth/passwordReentry.mjs";

type Policy={min_length:number;max_length:number};
type FieldProps={id:string;label:string;autoComplete:"current-password"|"new-password";value:string;disabled:boolean;onChange:(value:string)=>void};

function PasswordField({id,label,autoComplete,value,disabled,onChange}:FieldProps){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{if(!value)setVisible(false)},[value]);
  return <div className="glip-password-field">
    <label htmlFor={id}>{label}</label>
    <input id={id} type={visible?"text":"password"} autoComplete={autoComplete}
      value={value} disabled={disabled} required onChange={e=>onChange(e.target.value)}
      autoCapitalize="none" spellCheck={false}/>
    <button className="button ghost" type="button" disabled={disabled}
      aria-pressed={visible} aria-controls={id} onClick={()=>setVisible(v=>!v)}>
      {visible?"Ocultar":"Mostrar"} {label.toLowerCase()}
    </button>
  </div>;
}

function validPolicy(p:Policy):boolean{
  return Number.isSafeInteger(p.min_length)&&Number.isSafeInteger(p.max_length)
    &&p.min_length>=12&&p.max_length>=p.min_length&&p.max_length<=8192;
}
const length=(value:string)=>Array.from(value).length;

export default function PasswordChange(){
  const navigate=useNavigate();
  const [policy,setPolicy]=useState<Policy>();
  const [reentry,setReentry]=useState<string>();
  const [policyError,setPolicyError]=useState(false);
  const [current,setCurrent]=useState(""),[next,setNext]=useState(""),[confirm,setConfirm]=useState("");
  const [busy,setBusy]=useState(false),[message,setMessage]=useState(""),[uncertain,setUncertain]=useState(false);
  const lock=useRef(false);
  useEffect(()=>{
    let active=true;
    Promise.all([api.passwordPolicy(),api.me()]).then(([p,me])=>{
      if(!active)return;
      const url=passwordReentryUrl(me);
      if(validPolicy(p)&&url){setReentry(url);setPolicy(p)}else setPolicyError(true);
    }).catch(()=>{if(active)setPolicyError(true)});
    return()=>{active=false};
  },[]);

  async function submit(event:FormEvent){
    event.preventDefault();
    if(lock.current||uncertain||!policy||!reentry)return;
    setMessage("");
    if(!current||length(current)>policy.max_length||length(next)<policy.min_length||length(next)>policy.max_length){
      setMessage("Confira a senha atual e os limites da nova senha.");return;
    }
    if(next!==confirm){setMessage("A confirmação deve ser igual à nova senha.");return;}
    if(current===next){setMessage("Escolha uma senha diferente da atual.");return;}
    lock.current=true;setBusy(true);
    const erase=()=>{setCurrent("");setNext("");setConfirm("")};
    try{
      const result=await api.changePassword(current,next,confirm);
      if(result.status!=="password_changed"||result.reauthentication_required!==true){
        throw new Error("password_change_unconfirmed");
      }
      erase();
      navigate(reentry,{replace:true,state:{passwordChangeConfirmed:true}});
    }catch(e){
      erase();
      const code=e instanceof Error?e.message:"";
      if(code==="invalid_credentials"){
        setMessage("Não foi possível confirmar a senha atual. Confira os dados ou tente novamente mais tarde.");
      }else if(code==="invalid_session"){
        navigate(reentry,{replace:true});
      }else if(["password_payload_invalid","password_policy_invalid","password_confirmation_mismatch","password_unchanged"].includes(code)){
        setMessage("Revise os requisitos e preencha as senhas novamente.");
      }else{
        setUncertain(true);
        setMessage("Não foi possível confirmar a alteração. Saia e verifique o acesso antes de repetir. Nenhum sucesso foi presumido.");
      }
    }finally{
      lock.current=false;setBusy(false);
    }
  }

  return <Shell>
    <nav className="glip-breadcrumb" aria-label="Localização"><Link to="/app">Projetos</Link><span aria-hidden="true">›</span><span aria-current="page">Minha conta</span></nav>
    <div className="page-head"><div><span className="section-kicker">SEGURANÇA DA CONTA</span>
      <h1>Minha conta</h1><p>Você pode alterar apenas a sua própria senha.</p></div></div>
    {!policy&&!policyError&&<p role="status">Verificando a política de senha…</p>}
    {policyError&&<div className="notice error" role="alert">A troca de senha não está disponível nesta sessão. Não digite credenciais aqui.</div>}
    {policy&&reentry&&<form className="glass panel glip-password-form" onSubmit={submit} aria-busy={busy}>
      <h2>Alterar senha</h2>
      <p>A nova senha deve ter de {policy.min_length} a {policy.max_length} caracteres.</p>
      <p>Após a alteração, todas as suas sessões serão encerradas por segurança. Você deverá entrar novamente.</p>
      <PasswordField id="current-password" label="Senha atual" autoComplete="current-password" disabled={busy||uncertain} value={current} onChange={setCurrent}/>
      <PasswordField id="new-password" label="Nova senha" autoComplete="new-password" disabled={busy||uncertain} value={next} onChange={setNext}/>
      <PasswordField id="confirm-password" label="Confirmação da nova senha" autoComplete="new-password" disabled={busy||uncertain} value={confirm} onChange={setConfirm}/>
      <p role="status" aria-live="polite">{message}</p>
      <button className="button primary" type="submit" disabled={busy||uncertain||!current||!next||!confirm}>
        {busy?"Alterando…":"Alterar minha senha"}
      </button>
      {uncertain&&<p>Use a opção Sair do menu. Não repita a troca antes de confirmar a senha com que consegue entrar.</p>}
    </form>}
  </Shell>;
}
