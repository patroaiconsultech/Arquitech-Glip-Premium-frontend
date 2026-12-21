import {Link} from "react-router-dom";
import {useEffect} from "react";
import {cases,caseAsset} from "../landing/cases";

const email="gliparquitetura@gmail.com";
const contact="mailto:"+email+"?subject="+encodeURIComponent("Novo projeto | GLiP Arquitetura");
const whatsapp="https://wa.me/5551984600089?text="+encodeURIComponent("Olá, GLiP! Gostaria de conversar sobre um projeto.");
const services=[
  {title:"Arquitetura comercial",description:"Lojas de rua, shopping centers e quiosques que traduzem a identidade da marca em espaços funcionais."},
  {title:"Clínicas e consultórios",description:"Ambientes que equilibram acolhimento, conforto, identidade e necessidades de operação."},
  {title:"Arquitetura corporativa",description:"Escritórios e ambientes de trabalho que integram identidade, conforto e funcionalidade."},
  {title:"Projetos e execução",description:"Projetos arquitetônicos, coordenação de complementares e acompanhamento da execução da obra."}
];
const steps=[
  {title:"Entender",description:"Conversamos sobre seu negócio, seu espaço e o que você deseja transformar."},
  {title:"Conceber",description:"Traduzimos objetivos, referências e necessidades em uma proposta de arquitetura."},
  {title:"Desenvolver",description:"Trabalhamos os detalhes do projeto para orientar as próximas decisões e sua execução."}
];

function CommercialHero(){
  const heroCase=cases[0];
  return <section className="gc-hero-band"><div className="gc-wrap gc-hero">
        <div>
          <div className="gc-eyebrow">Arquitetura comercial, corporativa e médica</div>
          <h1>Transformamos espaços. Valorizamos marcas.</h1>
          <p>Projetos de arquitetura e execução de obras para empresas que querem começar, crescer e transformar a experiência dos seus clientes.</p>
          <div className="gc-actions"><a className="gc-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar pelo WhatsApp</a><a className="gc-cta gc-outline" href="#projetos">Conheça nosso portfólio</a></div>
        </div>
        <figure className="gc-photo"><img src={caseAsset(heroCase)} alt={heroCase.title+" — projeto GLiP Arquitetura"} fetchPriority="high"/><figcaption>{heroCase.title} · Projeto GLiP</figcaption></figure>
      </div></section>;
}

function CommercialPortfolio(){
  return <section id="projetos" className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">Portfólio</div><h2>Projetos com personalidade.</h2></div><p>Cada espaço tem uma história, uma finalidade e uma identidade própria. Conheça alguns dos projetos da GLiP.</p></div>
        <div className="gc-grid">{cases.map(item=><figure className="gc-case" key={item.slug}><img src={caseAsset(item)} alt={item.title+" — projeto GLiP"} loading="lazy" decoding="async"/><figcaption><small>{item.category}</small><h3>{item.title}</h3><p>{item.statement}</p></figcaption></figure>)}</div>
      </section>;
}

function CommercialServices(){
  return <section id="servicos" className="gc-tinted"><div className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">O que fazemos</div><h2>Arquitetura alinhada ao seu negócio.</h2></div><p>O projeto começa pela compreensão do que você precisa: a marca, as pessoas que ocuparão o espaço e a forma como ele deve funcionar.</p></div>
        <div className="gc-three">{services.map(s=><article key={s.title} className="gc-card"><h3>{s.title}</h3><p>{s.description}</p></article>)}</div>
      </div></section>;
}

function CommercialProcess(){
  return <section id="processo" className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">Nossa abordagem</div><h2>Da ideia ao projeto.</h2></div><p>Clareza nas etapas, diálogo e atenção aos detalhes para transformar suas necessidades em decisões de arquitetura.</p></div>
        <div className="gc-three">{steps.map(s=><article key={s.title} className="gc-card"><h3>{s.title}</h3><p>{s.description}</p></article>)}</div>
      </section>;
}

function CommercialAbout(){
  return <section id="sobre" className="gc-wrap gc-section">
        <div className="gc-about">
          <figure className="gc-portrait"><img src="/media/brand/sabrina-hasse.webp" alt="Sabrina Hasse, arquiteta da GLiP" width={1066} height={1600} loading="lazy" decoding="async"/></figure>
          <div className="gc-about-copy"><div className="gc-eyebrow">Quem está por trás da GLiP</div><h2>Sabrina Hasse</h2><div className="gc-role">Arquiteta e urbanista</div><p>Fundadora da GLiP, Sabrina Hasse atua em arquitetura desde 2000. Seu trabalho une o olhar empreendedor à identidade de cada negócio, com atenção à experiência das pessoas.</p><p>Com sede em Porto Alegre, a GLiP atua no Rio Grande do Sul e no Brasil, desenvolvendo projetos comerciais, corporativos e médicos, do levantamento à execução.</p><a className="gc-cta" href="#contato">Converse com a GLiP</a></div>
        </div>
      </section>;
}

function CommercialTestimonials(){
  return <section id="depoimentos" className="gc-tinted"><div className="gc-wrap gc-section">
        <div className="gc-heading"><div><div className="gc-eyebrow">Depoimentos</div><h2>O olhar de quem confia na GLiP.</h2></div><p>Experiências compartilhadas por clientes do escritório.</p></div>
        <div className="gc-testimonials">
          <blockquote><p>“Simplesmente perfeita em todos os detalhes, profissionalismo impar, agilidade.”</p><cite>Rosangela</cite></blockquote>
          <blockquote><p>“Já fiz alguns trabalhos com a GLIP, sempre com ótimos resultados.”</p><cite>Washington Bitencourt</cite></blockquote>
        </div>
      </div></section>;
}

function CommercialContact(){
  return <section id="contato" className="gc-wrap gc-section">
        <div className="gc-contact"><h2>Seu próximo espaço começa com uma conversa.</h2><div><p>Conte o que você tem em mente: o tipo de espaço, sua localização e o momento do projeto.</p><div className="gc-actions"><a className="gc-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a><a className="gc-cta gc-outline" href={contact}>Solicitar orçamento por e-mail</a></div><a className="gc-email" href={"mailto:"+email}>{email}</a></div></div>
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
      .glip-commercial{--ink:#292c23;--paper:#f2efe6;--muted:#55594d;--accent:#757a4d;--action:#505636;--sage:#e0e3d3;--cream:#f7f4ea;--sand:#d1ccbb;background:var(--paper);color:var(--ink);font-family:inherit;min-height:100vh;overflow:hidden}
      .glip-commercial *{box-sizing:border-box}
      .glip-commercial a{color:inherit;text-decoration:none}
      .glip-commercial h1,.glip-commercial h2,.glip-commercial h3,.glip-commercial p{margin:0}
      .gc-wrap{width:min(1240px,calc(100% - 80px));margin:0 auto}
      .gc-nav{display:flex;align-items:center;justify-content:space-between;padding:25px 0;gap:30px}
      .gc-brand{display:block;flex-shrink:0;width:clamp(145px,17vw,196px)}.gc-brand img{width:100%;height:auto;display:block}
      .gc-links{display:flex;align-items:center;gap:26px;font-size:14px}
      .gc-links a:hover,.gc-footer a:hover{text-decoration:underline}
      .gc-cta{display:inline-flex;justify-content:center;align-items:center;min-height:49px;padding:12px 22px;background:var(--action);color:#fff!important;border:1px solid var(--action);border-radius:3px;font-size:14px;font-weight:600;transition:background .2s}
      .gc-cta:hover{background:#3e4429}.gc-outline{background:transparent;color:var(--ink)!important;border-color:#a8aaa1}
      .gc-outline:hover{background:var(--sage)}
      .glip-commercial a:focus-visible{outline:3px solid #b8945e;outline-offset:4px}
      .gc-hero{display:grid;grid-template-columns:1fr 1.15fr;gap:48px;align-items:center;padding:30px 0 80px}
      .gc-eyebrow{text-transform:uppercase;letter-spacing:.16em;color:var(--action);font-size:12px;font-weight:650;margin-bottom:18px}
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
      .gc-case figcaption{padding:18px 0 10px}.gc-case small{color:var(--action);text-transform:uppercase;letter-spacing:.12em;font-size:11px}
      .gc-case h3{font-size:23px;font-weight:550;margin:7px 0}.gc-case p,.gc-card p{color:var(--muted);font-size:15px;line-height:1.6}
      .gc-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
      .gc-card{border-top:2px solid var(--accent);padding:24px 0}.gc-card h3{font-size:24px;font-weight:550;margin-bottom:12px}
      .gc-about{display:grid;grid-template-columns:minmax(0,0.8fr) minmax(0,1fr);gap:clamp(32px,7vw,90px);align-items:center;background:var(--sage);padding:clamp(24px,5vw,64px)}
      .gc-portrait{margin:0;max-width:420px;justify-self:center}.gc-portrait img{display:block;width:100%;height:auto;border-radius:3px}
      .gc-about-copy h2{font-size:clamp(36px,5vw,66px);font-weight:500;letter-spacing:-.045em;line-height:1.1}.gc-role{color:var(--action);font-size:17px;margin:12px 0 24px}.gc-about-copy p{color:var(--muted);font-size:17px;line-height:1.7;margin-bottom:16px}.gc-about-copy .gc-cta{margin-top:12px}
      .gc-contact{background:var(--sage);padding:58px;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:45px;border-radius:3px}
      .gc-contact p{margin:16px 0 24px}.gc-contact .gc-email{font-size:14px;display:block;margin-top:15px;overflow-wrap:anywhere}
      .gc-footer{padding:35px 0;display:flex;justify-content:space-between;align-items:center;gap:20px;color:var(--muted);font-size:13px}
      @media(max-width:850px){.gc-wrap{width:calc(100% - 40px)}.gc-hero,.gc-heading,.gc-contact,.gc-about{grid-template-columns:1fr;gap:24px}.gc-hero{padding:25px 0 48px}.gc-photo img{height:clamp(280px,60vw,500px)}.gc-section{padding:45px 0}.gc-links{gap:14px}.gc-links a:not(.gc-access){display:none}.gc-three{grid-template-columns:1fr}.gc-contact{padding:30px}.gc-footer{align-items:flex-start;flex-direction:column}}
      @media(max-width:520px){.gc-grid{grid-template-columns:1fr}.gc-nav{padding:20px 0}.gc-hero h1{font-size:43px}.gc-actions{flex-direction:column;align-items:stretch}.gc-links{font-size:12px}.gc-brand{width:140px}}

      /* Brand-led palette: full-width olive hero, warm neutrals and sage bands. */
      .gc-header{background:var(--accent);border-bottom:1px solid #a9ab81}
      .gc-nav{padding:16px 0;gap:24px;color:var(--cream)}
      .gc-brand{background:#f7f7f7;padding:9px 13px;border-radius:2px;width:clamp(145px,16vw,190px)}
      .gc-links{gap:22px;font-weight:600}.gc-links a:not(.gc-access){color:#fff;text-shadow:0 1px 2px #3e4429}
      .gc-links .gc-access{border:1px solid var(--cream);padding:11px 16px;border-radius:3px;color:#fff;white-space:nowrap;background:var(--action)}
      .gc-hero-band{background:var(--action);color:var(--cream);border-bottom:8px solid var(--accent)}
      .gc-hero{padding:56px 0 58px;gap:clamp(32px,5vw,72px);grid-template-columns:0.95fr 1.1fr}
      .gc-hero h1{font-size:clamp(40px,5vw,72px);max-width:660px}
      .gc-hero .gc-eyebrow{color:#d9ddbb}.gc-hero p,.gc-hero .gc-photo figcaption{color:#f1efdf}
      .gc-hero .gc-cta,.gc-contact .gc-cta,.gc-about .gc-cta{background:var(--cream);border-color:var(--cream);color:var(--action)!important}
      .gc-hero .gc-cta:hover,.gc-contact .gc-cta:hover,.gc-about .gc-cta:hover{background:var(--sand)}
      .gc-hero .gc-outline,.gc-contact .gc-outline{background:transparent;color:var(--cream)!important;border-color:#c7c9a8}
      .gc-hero .gc-outline:hover,.gc-contact .gc-outline:hover{background:#696e47}
      .gc-photo img{height:clamp(370px,40vw,560px)}
      .gc-tinted{background:var(--sage);border-top:1px solid #c3c6aa;border-bottom:1px solid #c3c6aa}
      .gc-tinted .gc-section{border:0}.gc-tinted .gc-three{grid-template-columns:repeat(4,minmax(0,1fr))}
      .gc-case{background:#f9f6ee;border:1px solid #d9d5c7}.gc-case img{border-radius:0}.gc-case figcaption{padding:18px 22px 24px}
      .gc-about{background:var(--action);color:var(--cream);border-left:8px solid var(--accent)}
      .gc-about .gc-eyebrow,.gc-about .gc-role{color:#d9ddbb}.gc-about-copy p{color:#f0eddf}
      .gc-testimonials{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
      .gc-testimonials blockquote{margin:0;background:var(--cream);border-left:4px solid var(--accent);padding:30px;display:grid;gap:18px}
      .gc-testimonials p{font-size:21px;line-height:1.55}.gc-testimonials cite{font-style:normal;color:var(--action);font-weight:600}
      .gc-contact{background:var(--action);color:var(--cream);border-top:8px solid var(--accent)}.gc-contact p{color:#f0eddf}.gc-contact .gc-actions{margin-top:0}
      .gc-footer-band{background:var(--accent)}.gc-footer{color:#fff;text-shadow:0 1px 2px #3e4429}
      @media(max-width:850px){.gc-nav{flex-wrap:wrap;gap:14px}.gc-links{flex-wrap:wrap;gap:12px;font-size:13px}.gc-links a:not(.gc-access){display:inline-block}.gc-hero{grid-template-columns:1fr;padding:40px 0}.gc-hero .gc-photo img{height:clamp(280px,60vw,500px)}.gc-tinted .gc-three{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:520px){.gc-nav{justify-content:center}.gc-links{justify-content:center}.gc-brand{width:145px}.gc-hero h1{font-size:42px}.gc-tinted .gc-three,.gc-testimonials{grid-template-columns:1fr}.gc-contact .gc-actions{align-items:stretch}.gc-about{padding:22px}.gc-testimonials blockquote{padding:23px}}
    `}</style>
    <header className="gc-header"><div className="gc-wrap gc-nav">
      <a href="/" className="gc-brand" aria-label="GLiP Arquitetura, início"><img src="/media/brand/glip-logo.webp" alt="GLiP Arquitetura" width={1600} height={756}/></a>
      <nav className="gc-links" aria-label="Navegação principal">
        <a href="#projetos">Projetos</a><a href="#servicos">Serviços</a><a href="#sobre">Sobre</a><a href="#depoimentos">Depoimentos</a><a href="#contato">Contato</a>
        <Link className="gc-access" to="/login?return_to=/app">Área Premium</Link>
      </nav>
    </div></header>
    <main>
      <CommercialHero/>
      <CommercialPortfolio/>
      <CommercialServices/>
      <CommercialAbout/>
      <CommercialProcess/>
      <CommercialTestimonials/>
      <CommercialContact/>
    </main>
    <footer className="gc-footer-band"><div className="gc-wrap gc-footer"><strong>GLiP Arquitetura</strong><a href={"mailto:"+email}>{email}</a><Link to="/login?return_to=/app">Área Premium</Link></div></footer>
  </div>
}
