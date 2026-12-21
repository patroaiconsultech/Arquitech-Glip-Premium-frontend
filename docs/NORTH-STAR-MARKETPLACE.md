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
| NS01.8-D | RFQ concorrencial por projeto e lote: convite a até três fornecedores elegíveis por padrão (configurável), dossiê autorizado, propostas privadas, comparação e adjudicação humana | Escopo/revisão congelados; acesso revogável; propostas independentes; autorização de envio/contratação; preço real do fornecedor, não estimativa |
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

## NS01.8-D — Cotação concorrencial de fabricação e serviços

Determinação complementar do CEO: permitir que fabricantes (ex.: mobiliário sob medida) e prestadores recebam o pacote técnico autorizado de um projeto, elaborem propostas reais e devolvam seus valores ao orçamento do projeto. Meta padrão de três propostas independentes quando houver fornecedores aptos; permitir menos com motivo registrado, nunca fabricar cotação. A solicitação não constitui pedido nem contratação.

1. Arquiteto cria lote/RFQ com disciplina, escopo, quantitativos, especificações, arquivos selecionados (PDF/DWG/IFC quando suportados), revisão/hash, local de entrega e prazo. Aprova explicitamente o pacote e o compartilhamento. Não disponibilizar o projeto inteiro por padrão.
2. Seleção por capacidade, região, disponibilidade e histórico; projetista escolhe convidados. Notificação por canal autorizado (e-mail primeiro; WhatsApp apenas via integração oficial/opt-in quando habilitada), com convite individual autenticado/expirável/revogável. Sem anexar documentos sensíveis a mensagens abertas; download autorizado e auditado.
3. Cada convidado abre somente seu lote e envia proposta privada com itens, quantidades, material, preço unitário/total, tributos quando aplicáveis, frete, montagem, prazo, condições de pagamento, garantia, validade, exclusões e anexos. Nenhum participante acessa propostas de concorrentes. Revisões ficam versionadas; mudança do escopo exige nova rodada ou aceite expresso da revisão.
4. Painel do escritório compara custo total, especificação, prazo, garantia, inclusões/exclusões e validade; separa estimativa inicial de oferta comercial real e contratação efetiva. Comparabilidade sinalizada quando propostas divergem. Recomendação explicável, não ordenada por comissão; aprovação técnica e escolha expressa do cliente/contratante.
5. Adjudicação registra fornecedor vencedor, proposta/revisão e evidência de contratação; demais convidados recebem retorno sem revelar propostas concorrentes. Contrato e ordem de compra sujeitos ao gate do contratante e às aprovações do shopping, quando aplicáveis. Vincular custo contratado ao orçamento e, depois, execução e medição.
6. Atribuição comercial: RFQ, oferta selecionada, contrato/pedido, pagamento confirmado e eventos de cancelamento, estorno ou aditivo. Não há comissão por simples envio de proposta; sem integração financeira, confirmação documental/reconciliação manual e auditoria; não presumir venda concluída. Não cobrar nem disparar convites externos em LAB.

### Monetização piloto B2B — propostas a validar

- Entrada sem mensalidade e cotação gratuita; testar taxa de sucesso comercial paga pelo fornecedor parceiro sobre valor elegível efetivamente recebido, somente se previamente contratada e compatível com transparência e regras profissionais aplicáveis. Hipótese piloto de 2% a 3% para fabricação sob medida, não taxa aprovada; excluir parcelas não elegíveis conforme contrato, devoluções e cancelamentos. Para contratos de grande valor, testar teto em vez de percentual ilimitado.
- Alternativa para preservar independência técnica e reduzir conflitos: plano SaaS mensal do escritório ou fornecedor por ferramentas de gestão e RFQ, ou tarifa fixa de intermediação/serviço comercial explicitamente contratada. Não vincular remuneração a indicação técnica indevida; separar a remuneração da empresa de tecnologia da remuneração da arquiteta, explicitar conflitos, manter liberdade de escolha, e validar jurídico/contábil/ética profissional antes de piloto pago.
- Dados apenas ilustrativos: proposta de R$ 30.000 integralmente elegível e liquidada x 3% = R$ 900 de receita bruta de comissão. Testar disposição a pagar e adesão sem cobrar inicialmente; medir taxa de resposta, propostas comparáveis por RFQ, tempo de cotação, conversão, volume elegível e receita líquida. Escolher modelo após evidência; sem dupla cobrança oculta.

### Aceite LAB e bloqueios

RFQ fictício de mobiliário com três convidados, três propostas distintas, uma escolha expressa e orçamento contratado separado do estimado; acesso cruzado negado, convite expirado/revogado, envio duplicado, proposta vencida, mudança de revisão, propostas não comparáveis, cancelamento e comissão apenas simulada. Nenhum arquivo real transmitido ou contato comercial estabelecido neste registro.

## NS04.2-A / NS04.3-A — Shopping assistant multiloja e lista de compra inteligente

Direção complementar do CEO, 21/12/2026. Prospecção: Home 7200 (Porto Alegre), Cassol, Leroy Merlin, Mercado Livre e AliExpress; nenhum vínculo comercial existente ou acesso a API confirmado. Abertura a outros fornecedores nacionais e internacionais.

### Descoberta e comparação
- Lista de compras vinculada ao projeto, ambiente, especificação, quantidade e orçamento. Pesquisa por atributos, SKU/GTIN quando disponível, e alternativas funcionais aprovadas pelo arquiteto; não comparar produtos incompatíveis como equivalentes.
- Adaptadores autorizados: catálogo manual/CSV/feed parceiro primeiro, APIs oficiais e programas comerciais mediante aprovação depois. Consulta sob demanda, cache conforme contrato, carimbo de atualização, preço/estoque verificados; sem scraping contrário a termos, sem contornar restrições, sem simular API de compra.
- Apresentar idealmente 3 a 4 ofertas independentes, somente quando existirem: menor custo total entregue, melhor prazo, melhor combinação de especificação/garantia e disponibilidade. Mostrar fornecedor, preço unitário, quantidade, frete, tributos/importação estimados quando aplicável, prazo, política de troca, fonte e validade. Identificar impossibilidade de cotar, sem preencher lacunas fictícias.
- Otimizar cesta total por fornecedor, frete agregado, prazo limite e orçamento aprovado (não somente menor preço por item); preservar escolha do usuário, alternativas fora do ecossistema, transparência de comissão e adequação técnica.

### Compra assistida e compra integrada
1. LAB: catálogos sintéticos + lista de compra revisável, links exemplificativos não comerciais; comparação determinística e evidência de preço/estoque.
2. Piloto comercial: atualização de catálogo pactuada; lista aprovada com links externos ou carrinhos parceiros quando oficialmente disponíveis; indicação remunerada só contratada; sem compra automatizada.
3. Checkout multiloja: criar pedidos por vendedor exclusivamente em APIs/parcerias que suportem compra, via pagamento aprovado e autorizado pelo cliente; confirmar itens, quantidades, vendedor, endereço, custo total, prazo e eventuais taxas em tela de aprovação. Revalidar antes de emitir; qualquer mudança material exige nova aprovação. Não armazenar cartão nem compartilhar credenciais.
4. Operação: rastreamento por pedido, entregas parciais, notas fiscais, devoluções, cancelamentos, estornos, conciliação, comissão elegível; falha parcial não repete pedidos, exige decisão humana para substituição. Internacional: confirmar custo total, prazo, compatibilidade, garantia e regras de importação antes de habilitar.

### Diligência preliminar (não é prova de parceria)
- Home 7200: catálogo e contato no site https://www.home7200.com.br/empresa ; propor piloto local com catálogo e cotação de decoração/móveis.
- Cassol: canais digitais oficiais https://blog.cassol.com.br/curadoria-cassol/ ; negociar catálogo/estoque regional e referência comercial.
- Leroy Merlin: programa marketplace voltado a vendedores https://www.leroymerlin.com.br/faq-marketplace/ ; não equivale a API autorizada de compra; negociar acesso comercial específico.
- Mercado Livre: documentação DevCenter atualizada em 14/12/2026 https://developers.mercadolivre.com.br/crie-uma-aplicacao-no-mercado-livre informa que APIs de gestão de compras e afiliados não estão disponíveis; respeitar canais oficiais e negociar eventual parceria, sem automatizar compra/afiliados por rotas não autorizadas.
- AliExpress: candidato para diligência de programa de afiliados, catálogo e condições de integração comercial; elegibilidade e suporte a compra do lado comprador não verificados em fonte primária nesta rodada. Não pressupor checkout ou automação de compra autorizada.

### Gate
Dados sintéticos e zero novos contratos no LAB. Contraprovas: produto incompatível, preço expirado, frete torna opção unitária mais cara, estoque insuficiente, alteração de cesta após aceite, compra duplicada, falha parcial, cancelamento, comissão não elegível; exibir 1-2 ofertas quando não existirem 3-4. Nenhuma aquisição real, credencial de parceiros, cadastro de afiliado ou contato externo nesta rodada. Validar jurídico/fiscal, regras profissionais, proteção de dados e termos dos parceiros antes de ativar compras ou monetização.
