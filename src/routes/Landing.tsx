import {Link} from "react-router-dom";
import {useEffect} from "react";
import {cases,caseAsset} from "../landing/cases";

const email="gliparquitetura@gmail.com";
const contact="mailto:"+email+"?subject="+encodeURIComponent("Novo projeto | GLiP Arquitetura");
const services=[
  {title:"Arquitetura comercial",description:"Lojas e espaços de marca pensados para receber, envolver e funcionar no dia a dia."},
  {title:"Clínicas e consultórios",description:"Ambientes que equilibram acolhimento, conforto, identidade e necessidades de operação."},
  {title:"Interiores e experiências",description:"Espaços que traduzem conceitos em materialidade, atmosfera e uma experiência coerente."}
];
const steps=[
  {title:"Entender",description:"Conversamos sobre seu negócio, seu espaço e o que você deseja transformar."},
  {title:"Conceber",description:"Traduzimos objetivos, referências e necessidades em uma proposta de arquitetura."},
  {title:"Desenvolver",description:"Trabalhamos os detalhes do projeto para orientar as próximas decisões e sua execução."}
];

function CommercialHero(){
  const heroCase=cases[0];
  return <section className="gc-wrap gc-hero">
        <div>
          <div className="gc-eyebrow">Arquitetura comercial e interiores</div>
          <h1>Espaços que expressam sua marca e transformam experiências.</h1>
          <p>Projetamos ambientes que unem identidade, funcionalidade e cuidado com as pessoas. Da primeira ideia aos detalhes que fazem a diferença.</p>
          <div className="gc-actions"><a className="gc-cta" href="#contato">Vamos conversar sobre seu projeto</a><a className="gc-cta gc-outline" href="#projetos">Conheça nosso portfólio</a></div>
        </div>
        <figure className="gc-photo"><img src={caseAsset(heroCase)} alt={heroCase.title+" — projeto GLiP Arquitetura"} fetchPriority="high"/><figcaption>{heroCase.title} · Projeto GLiP</figcaption></figure>
      </section>;
}

function CommercialPortfolio(){
  return <section id="projetos" className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">Portfólio</div><h2>Projetos com personalidade.</h2></div><p>Cada espaço tem uma história, uma finalidade e uma identidade própria. Conheça alguns dos projetos da GLiP.</p></div>
        <div className="gc-grid">{cases.map(item=><figure className="gc-case" key={item.slug}><img src={caseAsset(item)} alt={item.title+" — projeto GLiP"} loading="lazy" decoding="async"/><figcaption><small>{item.category}</small><h3>{item.title}</h3><p>{item.statement}</p></figcaption></figure>)}</div>
      </section>;
}

function CommercialServices(){
  return <section id="servicos" className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">O que fazemos</div><h2>Arquitetura alinhada ao seu negócio.</h2></div><p>O projeto começa pela compreensão do que você precisa: a marca, as pessoas que ocuparão o espaço e a forma como ele deve funcionar.</p></div>
        <div className="gc-three">{services.map(s=><article key={s.title} className="gc-card"><h3>{s.title}</h3><p>{s.description}</p></article>)}</div>
      </section>;
}

function CommercialProcess(){
  return <section id="processo" className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">Nossa abordagem</div><h2>Da ideia ao projeto.</h2></div><p>Clareza nas etapas, diálogo e atenção aos detalhes para transformar suas necessidades em decisões de arquitetura.</p></div>
        <div className="gc-three">{steps.map(s=><article key={s.title} className="gc-card"><h3>{s.title}</h3><p>{s.description}</p></article>)}</div>
      </section>;
}

function CommercialContact(){
  return <section id="contato" className="gc-wrap gc-section">
        <div className="gc-contact"><h2>Seu próximo espaço começa com uma conversa.</h2><div><p>Conte o que você tem em mente: o tipo de espaço, sua localização e o momento do projeto.</p><a className="gc-cta" href={contact}>Solicitar orçamento por e-mail</a><a className="gc-email" href={"mailto:"+email}>{email}</a></div></div>
      </section>;
}

export default function Landing(){
  useEffect(()=>{
    const previous=document.title;
    document.title="GLiP Arquitetura | Projetos comerciais, interiores e experiências";
    return()=>{document.title=previous;};
  },[]);
  return <div className="glip-commercial">
    <style>{`
      .glip-commercial{--ink:#252822;--paper:#f8f6f1;--muted:#62665e;--accent:#57634b;background:var(--paper);color:var(--ink);font-family:inherit;min-height:100vh;overflow:hidden}
      .glip-commercial *{box-sizing:border-box}
      .glip-commercial a{color:inherit;text-decoration:none}
      .glip-commercial h1,.glip-commercial h2,.glip-commercial h3,.glip-commercial p{margin:0}
      .gc-wrap{width:min(1240px,calc(100% - 80px));margin:0 auto}
      .gc-nav{display:flex;align-items:center;justify-content:space-between;padding:25px 0;gap:30px}
      .gc-brand{font-size:34px;font-weight:750;letter-spacing:-.065em;line-height:1}
      .gc-brand small{display:block;font-size:10px;font-weight:500;letter-spacing:.24em;margin-top:7px;text-transform:uppercase}
      .gc-links{display:flex;align-items:center;gap:26px;font-size:14px}
      .gc-links a:hover,.gc-footer a:hover{text-decoration:underline}
      .gc-cta{display:inline-flex;justify-content:center;align-items:center;min-height:49px;padding:12px 22px;background:var(--accent);color:#fff!important;border:1px solid var(--accent);border-radius:3px;font-size:14px;font-weight:600;transition:background .2s}
      .gc-cta:hover{background:#414d37}.gc-outline{background:transparent;color:var(--ink)!important;border-color:#a8aaa1}
      .gc-outline:hover{background:#e9e6df}
      .glip-commercial a:focus-visible{outline:3px solid #b8945e;outline-offset:4px}
      .gc-hero{display:grid;grid-template-columns:1fr 1.15fr;gap:48px;align-items:center;padding:30px 0 80px}
      .gc-eyebrow{text-transform:uppercase;letter-spacing:.16em;color:var(--accent);font-size:12px;font-weight:650;margin-bottom:18px}
      .gc-hero h1{font-size:clamp(40px,5.2vw,76px);line-height:1.04;letter-spacing:-.055em;font-weight:500}
      .gc-hero p{font-size:18px;line-height:1.65;color:var(--muted);margin-top:24px;max-width:520px}
      .gc-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
      .gc-photo{margin:0}.gc-photo img{width:100%;height:clamp(390px,48vw,640px);display:block;object-fit:cover;border-radius:3px;background:#e5e0d6}
      .gc-photo figcaption{font-size:12px;color:var(--muted);margin-top:10px}
      .gc-section{padding:72px 0;border-top:1px solid #dedbd3}
      .gc-heading{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:end;margin-bottom:34px}
      .gc-heading h2,.gc-contact h2{font-size:clamp(32px,4.1vw,54px);line-height:1.1;letter-spacing:-.045em;font-weight:500}
      .gc-heading p,.gc-contact p{font-size:17px;line-height:1.65;color:var(--muted)}
      .gc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}
      .gc-case{margin:0;min-width:0}.gc-case img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:3px;background:#e5e0d6}
      .gc-case figcaption{padding:18px 0 10px}.gc-case small{color:var(--accent);text-transform:uppercase;letter-spacing:.12em;font-size:11px}
      .gc-case h3{font-size:23px;font-weight:550;margin:7px 0}.gc-case p,.gc-card p{color:var(--muted);font-size:15px;line-height:1.6}
      .gc-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
      .gc-card{border-top:2px solid #8b957f;padding:24px 0}.gc-card h3{font-size:24px;font-weight:550;margin-bottom:12px}
      .gc-contact{background:#e7e9df;padding:58px;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:45px;border-radius:3px}
      .gc-contact p{margin:16px 0 24px}.gc-contact .gc-email{font-size:14px;display:block;margin-top:15px;overflow-wrap:anywhere}
      .gc-footer{padding:35px 0;display:flex;justify-content:space-between;align-items:center;gap:20px;color:var(--muted);font-size:13px}
      @media(max-width:850px){.gc-wrap{width:calc(100% - 40px)}.gc-hero,.gc-heading,.gc-contact{grid-template-columns:1fr;gap:24px}.gc-hero{padding:25px 0 48px}.gc-photo img{height:clamp(280px,60vw,500px)}.gc-section{padding:45px 0}.gc-links{gap:14px}.gc-links a:not(.gc-access){display:none}.gc-three{grid-template-columns:1fr}.gc-contact{padding:30px}.gc-footer{align-items:flex-start;flex-direction:column}}
      @media(max-width:520px){.gc-grid{grid-template-columns:1fr}.gc-nav{padding:20px 0}.gc-hero h1{font-size:43px}.gc-actions{flex-direction:column;align-items:stretch}.gc-links{font-size:12px}.gc-brand{font-size:29px}}
    `}</style>
    <header className="gc-wrap gc-nav">
      <a href="/" className="gc-brand" aria-label="GLiP Arquitetura, início">GLiP<small>Arquitetura</small></a>
      <nav className="gc-links" aria-label="Navegação principal">
        <a href="#projetos">Projetos</a><a href="#servicos">Serviços</a><a href="#contato">Contato</a>
        <Link className="gc-access" to="/login?return_to=/app">Área Premium</Link>
      </nav>
    </header>
    <main>
      <CommercialHero/>
      <CommercialPortfolio/>
      <CommercialServices/>
      <CommercialProcess/>
      <CommercialContact/>
    </main>
    <footer className="gc-wrap gc-footer"><strong>GLiP Arquitetura</strong><a href={"mailto:"+email}>{email}</a><Link to="/login?return_to=/app">Área Premium</Link></footer>
  </div>
}
