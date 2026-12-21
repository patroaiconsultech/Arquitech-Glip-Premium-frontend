# ARQUITECH AI — North Star: Procurement & Marketplace

Registro de direção estratégica do CEO — 21/12/2026. Escopo planejado, não implementado. ZERO_COST_FIRST; FAIL_CLOSED; aprovação humana para contratação, publicação comercial e transações.

## Objetivo

Unificar serviços, produtos, lojas, fabricantes e distribuidores em um ecossistema de aquisição conectado ao escopo, requisitos técnicos, quantitativos, orçamento e execução da obra. GLiP é o piloto; Arquitech é a plataforma de produto multi-tenant. O cliente permanece livre para comprar fora da plataforma e o responsável técnico valida as especificações.

## Roadmap (preserva a numeração existente)

| Missão | Entrega | Gate |
|---|---|---|
| NS01.8-A | Cadastro unificado de parceiros: pessoa jurídica ou profissional, especialidade, categorias de produtos/serviços, região, contato, situação de verificação e vínculo com projeto | Isolamento tenant; cadastro voluntário; edição e desativação; fornecedor não acessa dados de outros fornecedores |
| NS01.8-B | Catálogo de produtos/serviços, SKU, unidade, especificação, fotos autorizadas, oferta, disponibilidade, origem e data da consulta; solicitações e comparações de cotação | Valores de referência distintos de ofertas; preço, frete e estoque verificados antes de encomenda; substituição exige validação técnica |
| NS01.8-C | Portal externo com convite escopado, propostas, orçamento comparável, documentação de contratação e histórico de fornecedores | Links expirados/revogáveis, permissões mínimas, auditoria e nenhum dado sensível público |
| NS04.1 | Marketplace inicial: ofertas de parceiros e links comerciais rastreáveis, opt-in, redirecionamento para checkout do parceiro | Contrato e regras de atribuição confirmados; transparência de comissão; nenhuma cobrança ou compra automática |
| NS04.2 | Adaptadores de comércio: catálogo CSV/manual primeiro; API oficial autorizada de lojas e fabricantes depois, com atualização de preço/estoque e rastreamento de pedido | Credenciais protegidas; limites/rate limits; sandbox; deduplicação, webhooks autenticados e reconciliação |
| NS04.3 | Carrinho por projeto e checkout integrado via prestador de pagamentos autorizado; pedido, frete, cancelamento, devolução e conciliação | Validação jurídica/fiscal/comercial e responsabilidades das partes; aprovação do comprador; nenhuma custódia de cartão; idempotência e sandbox |
| NS04.4 | Monetização B2B: comissão, leads qualificados, planos fornecedor e integrações empresariais; painel de receitas e repasses | Contratos aprovados, base de cálculo explícita, estornos/cancelamentos tratados e trilha financeira íntegra |
| NS04.5 | Recomendação contextual de produtos e alternativas a partir de projeto/quantitativos e regras do shopping | Aprovação técnica; não inferir conformidade sem evidência; ranking por adequação, preço total, prazo e disponibilidade, sem ocultar publicidade ou conflito de interesse |

NS01.9 (documentos de trabalhadores), NS01.10 (aprovações), NS02 (CAD/BIM/3D) e NS03 (EFATÀ) permanecem no roadmap. NS04 não precisa aguardar NS02/NS03 para piloto de catálogo e links.

## Modelo de receita recomendado, sujeito a validação comercial

1. Primeira etapa: comissão de afiliado ou indicação contratada, sem custódia de recursos, com link atribuído e venda confirmada pelo parceiro. Cotação e cadastro básicos gratuitos.
2. Segunda etapa: comissão por pedido liquidado (take rate negociado por categoria, base líquida de cancelamentos e devoluções conforme contrato) e plano fornecedor premium com ferramentas comerciais; leads remunerados somente quando definidos e aceitos pelo parceiro.
3. Terceira etapa: integração empresarial remunerada (implantação/manutenção), checkout integrado com prestador de pagamentos e conciliação. Não definir taxa definitiva sem teste de adesão e economia unitária. Evitar cobrança dupla não transparente.

Exemplo exclusivamente hipotético: R$ 100.000 em volume de vendas elegíveis liquidadas no mês x 3% = R$ 3.000 de receita bruta de comissão, antes de impostos, custos e ajustes contratuais. Não é projeção ou taxa aprovada.

## Contratos de domínio e integração a definir

Partner (service/product/store/manufacturer; multi-tipo), PartnerVerification, CatalogItem, Offer (price/currency/availability/as_of/source), QuoteRequest, Quote, ProjectSpecification/quantity, CommercialReferral, Order, CommissionEvent. IDs tenant-scoped, preços em unidades monetárias exatas, unidades e quantidades explícitas. Ofertas comerciais não são automaticamente normas técnicas nem orçamento aprovado. Dados de clientes só compartilhados mediante autorização e necessidade.

## Critérios mínimos de aceite do piloto

- Cliente visualiza alternativas comparáveis, identifica vendedor, preço/validade e destino do checkout; pode optar por compra externa sem bloqueio.
- Parceiro cadastra serviço ou produto; catálogo manual/CSV funciona sem compra de API; atribuição e comissão elegível reproduzíveis em dados fictícios.
- Contraprovas: isolamento entre escritórios, link expirado, preço desatualizado, produto indisponível, evento duplicado, estorno, acesso não autorizado e ausência de consentimento para compartilhamento.
- Nenhuma API conveniada, afiliado, taxa, gateway, cobrança, contratação, publicação comercial ou deploy autorizado por este documento. Toda oferta e integração real exige diligência, aceite do parceiro e gate soberano.
