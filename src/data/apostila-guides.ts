import type { Role } from "@/lib/study";

type Guide = {
  purpose: string;
  foundations: string[];
  fgv: string[];
  tips: string[];
  traps: string[];
  revision: string;
};

const guides: Record<string, Guide> = {
  portugues: {
    purpose: "Desenvolver leitura precisa e domínio dos recursos linguísticos dentro do texto. A prioridade é compreender o efeito de sentido, não decorar nomenclaturas isoladas.",
    foundations: ["Leia o texto integralmente antes de avaliar as alternativas.", "Identifique tema, tese, finalidade, interlocutor e progressão argumentativa.", "Em gramática, relacione a regra à construção e ao sentido do trecho."],
    fgv: ["Interpretação contextual, inferências e identificação de informações explícitas e implícitas.", "Reescrita de trechos com verificação de preservação de sentido, correção e coesão.", "Efeitos de conectores, pronomes, tempos verbais e pontuação na organização textual."],
    tips: ["Volte ao trecho que fundamenta cada alternativa; não responda por impressão geral.", "Na reescrita, compare sentido, referência, tempo, modalidade e relações lógicas.", "Monte um caderno de conectores com o valor semântico que assumem no contexto."],
    traps: ["Alternativa parcialmente verdadeira que extrapola o texto.", "Troca de causa por consequência, condição por concessão ou possibilidade por certeza.", "Reescrita gramaticalmente correta que altera a informação original."],
    revision: "Revise por pares de questões: interpretação + reescrita; depois pontuação, conectores, concordância, regência e crase sempre contextualizados."
  },
  ingles: {
    purpose: "Compreender textos em inglês com apoio de contexto, estrutura e vocabulário relevante, sem depender da tradução palavra por palavra.",
    foundations: ["Localize assunto, objetivo comunicativo e ideia central.", "Separe informação principal de exemplos, ressalvas e opiniões.", "Observe pronomes, conectores, tempos verbais, modalizadores e referentes."],
    fgv: ["Identificação de ideia principal e secundária.", "Inferência de informação não declarada literalmente.", "Sentido contextual de vocábulos e relações entre partes do texto."],
    tips: ["Leia título, primeiro e último parágrafos para formular uma hipótese de tema.", "Quando não souber uma palavra, observe prefixos, sufixos, cognatos e frases vizinhas.", "Identifique a que termo cada pronome ou expressão se refere."],
    traps: ["Falso cognato.", "Alternativa que usa palavra do texto, mas muda a relação lógica.", "Confundir opinião do autor com informação atribuída a terceiros."],
    revision: "Faça leitura curta diária e registre vocabulário em frases completas, com sinônimo ou definição contextual."
  },
  logica: {
    purpose: "Resolver problemas com método, registrando dados, relações e etapas de cálculo para reduzir erros de interpretação e operação.",
    foundations: ["Traduza o enunciado para símbolos, tabela ou esquema antes de calcular.", "Diferencie condição necessária, suficiente, negação e equivalência.", "Em estatística, identifique população, amostra, variável, medida e hipótese."],
    fgv: ["Problemas contextualizados que exigem selecionar o procedimento correto.", "Interpretação de tabelas, gráficos, medidas e resultados estatísticos.", "Cálculos combinados com leitura cuidadosa de unidades e condições."],
    tips: ["Confira se a pergunta pede valor, percentual, probabilidade, conclusão ou interpretação.", "Em porcentagem sucessiva, aplique os fatores multiplicativos; não some percentuais automaticamente.", "Em probabilidade condicional, restrinja o espaço amostral à condição informada."],
    traps: ["Confundir média, mediana e moda.", "Usar taxa e período em unidades diferentes.", "Negar uma proposição composta sem aplicar corretamente as leis lógicas."],
    revision: "Mantenha um formulário próprio de fórmulas e refaça questões erradas sem consultar a resolução."
  },
  constitucional: {
    purpose: "Compreender a estrutura da Constituição, a distribuição do poder e os direitos fundamentais, articulando texto constitucional, princípios e jurisprudência consolidada.",
    foundations: ["Estude primeiro o texto constitucional e identifique sujeito, competência, hipótese e consequência.", "Compare institutos próximos em quadros: regra, exceção, legitimidade, procedimento e efeitos.", "Diferencie normas constitucionais originárias, derivadas e infraconstitucionais."],
    fgv: ["Situações concretas que exigem identificar competência ou órgão constitucionalmente responsável.", "Comparação entre regras, exceções, legitimados e efeitos de decisões.", "Literalidade de dispositivos constitucionais combinada com interpretação sistemática."],
    tips: ["Memorize competências com atenção aos verbos: legislar, organizar, manter, julgar e fiscalizar.", "Em controle de constitucionalidade, organize cada ação por objeto, legitimados, competência e efeitos.", "Nos direitos fundamentais, estude titularidade, aplicabilidade, restrições e garantias."],
    traps: ["Trocar competência privativa por concorrente ou comum.", "Generalizar a eficácia de uma norma sem observar a necessidade de integração legislativa.", "Confundir efeitos e legitimidade do controle difuso e concentrado."],
    revision: "Use a Constituição seca como eixo e revise por tabelas comparativas; atualize entendimentos jurisprudenciais relevantes."
  },
  administrativo: {
    purpose: "Entender a atuação administrativa, seus limites, instrumentos, controles e responsabilidades, conectando conceitos gerais à legislação indicada no edital.",
    foundations: ["Identifique a regra legal aplicável antes de concluir sobre validade ou consequência.", "Em cada instituto, separe conceito, fundamento, requisitos, competência, procedimento e controle.", "Diferencie administração direta, entidades da indireta, órgãos e particulares colaboradores."],
    fgv: ["Casos práticos envolvendo atos, poderes, agentes, serviços, contratos e responsabilidade.", "Comparação entre institutos com requisitos e efeitos distintos.", "Cobrança da literalidade de leis administrativas, prazos, competências e exceções."],
    tips: ["Monte quadros para anulação × revogação, desconcentração × descentralização e poder disciplinar × polícia.", "Em licitações e processo administrativo, estude fases, agentes, prazos, recursos e hipóteses legais.", "Associe cada responsabilidade ao sujeito, conduta, elemento subjetivo quando exigido e consequência."],
    traps: ["Atribuir discricionariedade onde a lei vinculou a atuação.", "Confundir anulação por ilegalidade com revogação por conveniência.", "Aplicar regra geral ignorando exceção expressa ou regime legal específico."],
    revision: "Priorize leitura da lei seca, fluxogramas de procedimento e questões situacionais com justificativa legal."
  },
  economia: {
    purpose: "Interpretar decisões de agentes econômicos, funcionamento de mercados, agregados macroeconômicos e atuação fiscal do Estado.",
    foundations: ["Identifique variáveis, hipóteses e o que permanece constante.", "Em microeconomia, observe incentivos, curvas, equilíbrio e elasticidades.", "Em macroeconomia e finanças públicas, conecte indicadores, políticas, orçamento, receitas e despesas."],
    fgv: ["Gráficos e cenários econômicos para interpretar deslocamentos e efeitos.", "Relações de causa e consequência entre variáveis.", "Conceitos fiscais e macroeconômicos aplicados a situações concretas."],
    tips: ["Diferencie deslocamento da curva de movimento ao longo da curva.", "Ao analisar política fiscal, identifique impacto sobre demanda, resultado e dívida.", "Desenhe o gráfico antes de escolher a alternativa."],
    traps: ["Confundir aumento da demanda com aumento da quantidade demandada.", "Misturar valores nominais e reais.", "Tratar déficit, dívida, resultado primário e resultado nominal como sinônimos."],
    revision: "Revise conceitos com gráficos autorais e explique em voz alta a direção dos efeitos antes de conferir a resposta."
  },
  administracao: {
    purpose: "Dominar teorias, funções gerenciais, estruturas, processos e modelos de administração pública, relacionando cada conceito a situações organizacionais.",
    foundations: ["Compare escolas administrativas pelo contexto, foco, autores e contribuições.", "Estude planejamento, organização, direção e controle como funções integradas.", "Na administração pública, diferencie modelos patrimonialista, burocrático e gerencial."],
    fgv: ["Situações de gestão que pedem identificar teoria, ferramenta ou função administrativa.", "Comparações entre modelos, estruturas, liderança, motivação e controle.", "Aplicação de conceitos a resultados, eficiência, eficácia e efetividade."],
    tips: ["Crie uma tabela de teorias com foco, características e crítica principal.", "Não confunda eficiência (uso de recursos), eficácia (alcance de objetivos) e efetividade (impacto).", "Associe ferramentas de gestão ao problema que procuram resolver."],
    traps: ["Atribuir a uma escola característica de outra.", "Confundir descentralização com delegação ou autonomia plena.", "Usar eficiência, eficácia e efetividade como equivalentes."],
    revision: "Faça mapas comparativos de teorias e resolva casos curtos identificando o conceito determinante."
  },
  "administracao-financas": {
    purpose: "Integrar gestão organizacional, administração pública e fundamentos de finanças públicas previstos para Analista-Tributário.",
    foundations: ["Estude teorias e funções administrativas por finalidade e aplicação.", "Em administração pública, relacione modelos de gestão, governança, accountability e resultados.", "Em finanças públicas, organize orçamento, receitas, despesas, dívida e equilíbrio fiscal."],
    fgv: ["Estudos de caso de gestão e governança.", "Distinções conceituais entre eficiência, eficácia, efetividade e controle.", "Interpretação de conceitos e relações fiscais em situações contextualizadas."],
    tips: ["Separe conceitos de gestão dos instrumentos orçamentários.", "Revise ciclo e princípios orçamentários por quadros.", "Em cada indicador fiscal, identifique período, abrangência e conceito medido."],
    traps: ["Confundir orçamento público com planejamento estratégico.", "Misturar estágios da receita e da despesa.", "Tratar governança e gestão como sinônimos."],
    revision: "Alterne blocos de teoria administrativa e finanças públicas; feche cada bloco com quadro-resumo e questões."
  },
  dados: {
    purpose: "Compreender o ciclo de vida dos dados, sua análise, visualização, governança, infraestrutura, IA e segurança em cenários de uso organizacional.",
    foundations: ["Diferencie dado, informação, conhecimento, metadado e indicador.", "Organize o ciclo: coleta, armazenamento, tratamento, análise, visualização, compartilhamento e descarte.", "Estude conceitos técnicos junto de finalidade, risco, limitação e controle."],
    fgv: ["Cenários que pedem escolher técnica, arquitetura ou controle adequado.", "Distinção entre conceitos próximos de bancos, Big Data, nuvem, ciência de dados e IA.", "Questões sobre governança, qualidade, privacidade, segurança e riscos."],
    tips: ["Compare SQL × NoSQL, lote × fluxo, classificação × regressão e aprendizado supervisionado × não supervisionado.", "Em IA generativa, revise alucinação, vieses, dados de entrada, validação humana e proteção de informações.", "Associe cada controle de segurança ao risco que reduz."],
    traps: ["Confundir anonimização com pseudonimização.", "Supor que correlação demonstra causalidade.", "Tratar saída de IA como fato verificado ou sistema determinístico."],
    revision: "Use glossário técnico e tabelas de comparação; pratique leitura de pequenos cenários e escolha justificada da solução."
  },
  "contabilidade-avancada": {
    purpose: "Construir domínio dos registros e demonstrações contábeis, avançando para mensuração, instrumentos financeiros, participações, combinações e análise.",
    foundations: ["Parta da equação patrimonial e da natureza devedora ou credora das contas.", "Para cada operação, identifique reconhecimento, mensuração, lançamento e apresentação.", "Consulte a norma contábil aplicável e diferencie regra, exceção e divulgação."],
    fgv: ["Lançamentos e efeitos das operações no ativo, passivo, patrimônio líquido e resultado.", "Cálculos de mensuração, depreciação, impairment, equivalência patrimonial e combinação de negócios.", "Interpretação de demonstrações e indicadores com dados numéricos."],
    tips: ["Escreva os lançamentos antes de calcular o saldo final.", "Em questões de cálculo, destaque base, taxa, prazo, valor residual e momento de reconhecimento.", "Monte quadro de CPC/NBC com objeto, critério de reconhecimento e mensuração."],
    traps: ["Confundir provisão com passivo contingente.", "Reconhecer como ativo gasto que não atende aos critérios de reconhecimento.", "Misturar método de equivalência patrimonial e avaliação pelo custo."],
    revision: "Resolva exercícios completos de lançamentos e demonstrações; mantenha lista de normas e pontos de mensuração."
  },
  contabilidade: {
    purpose: "Dominar a lógica patrimonial, escrituração, reconhecimento das operações e elaboração das demonstrações contábeis exigidas no programa.",
    foundations: ["Compreenda ativo, passivo, patrimônio líquido, receitas e despesas.", "Aplique partidas dobradas e identifique contas debitadas e creditadas.", "Relacione cada fato contábil aos saldos e às demonstrações afetadas."],
    fgv: ["Lançamentos contábeis e efeitos de fatos sobre o patrimônio.", "Cálculos de resultado, estoques, depreciação e operações financeiras.", "Interpretação de balancetes e demonstrações."],
    tips: ["Antes do lançamento, pergunte o que aumentou, diminuiu ou foi consumido.", "Treine razonetes e balancetes para visualizar os efeitos.", "Revise critérios de reconhecimento e mensuração previstos nas NBC TG do edital."],
    traps: ["Confundir despesa com desembolso e receita com recebimento.", "Inverter natureza de contas retificadoras.", "Ignorar competência e reconhecer operação apenas pelo fluxo de caixa."],
    revision: "Faça exercícios de escrituração diariamente e revise a origem de cada saldo, não apenas a fórmula."
  },
  auditoria: {
    purpose: "Entender objetivos, evidências, riscos, procedimentos, documentação e conclusões de auditoria, distinguindo asseguração de mera conferência.",
    foundations: ["Relacione risco de auditoria, materialidade, evidência e resposta do auditor.", "Diferencie testes de controle e procedimentos substantivos.", "Avalie suficiência e adequação da evidência e sua relação com a conclusão."],
    fgv: ["Situações que pedem selecionar procedimento adequado ao risco identificado.", "Distinção entre tipos de evidência, testes e opiniões.", "Aplicação de conceitos de planejamento, execução, documentação e comunicação."],
    tips: ["Associe cada procedimento ao objetivo: inspeção, observação, confirmação, recálculo, reexecução ou análise.", "Não confunda risco inerente, de controle e de detecção.", "Leia com atenção o efeito da limitação de escopo e da distorção relevante."],
    traps: ["Tratar evidência abundante como necessariamente confiável.", "Confundir auditoria interna e independente.", "Supor que auditoria garante ausência absoluta de fraude."],
    revision: "Faça mapas de risco × resposta × evidência e resolva casos justificando por que um procedimento é mais adequado."
  },
  tributario: {
    purpose: "Compreender o sistema tributário a partir da Constituição e do CTN, conectando competência, limitações, obrigação, crédito e administração tributária.",
    foundations: ["Leia os dispositivos constitucionais e do CTN relacionados ao tópico.", "Separe competência tributária, capacidade ativa, obrigação e crédito tributário.", "Para cada instituto, identifique hipótese, sujeito, momento, efeitos e causas de extinção ou suspensão."],
    fgv: ["Casos concretos de incidência, competência, responsabilidade e constituição do crédito.", "Distinções entre institutos do CTN e aplicação de exceções legais.", "Problemas com prazos, sujeitos, modalidades e consequências jurídicas."],
    tips: ["Monte linha do tempo do fato gerador ao lançamento, suspensão, extinção e cobrança.", "Compare imunidade, isenção, não incidência e alíquota zero.", "Memorize hipóteses legais em quadros, sempre indicando o artigo e a consequência."],
    traps: ["Confundir obrigação principal e acessória.", "Trocar suspensão da exigibilidade por extinção do crédito.", "Confundir competência indelegável com capacidade tributária ativa."],
    revision: "Estude CTN e Constituição em paralelo com casos práticos; atualize legislação e jurisprudência aplicáveis ao edital."
  },
  previdenciario: {
    purpose: "Estudar a organização da seguridade e da previdência, filiação, custeio, contribuições, benefícios e responsabilidades segundo as normas do programa.",
    foundations: ["Diferencie saúde, assistência social e previdência social.", "Identifique segurados, dependentes, empresa, empregador e fontes de custeio.", "Organize filiação, inscrição, qualidade, carência e manutenção de direitos."],
    fgv: ["Enquadramento de pessoas e empresas em categorias previdenciárias.", "Situações de custeio, responsabilidade, isenção e obrigações.", "Comparações entre regimes e requisitos legais."],
    tips: ["Faça tabelas de segurados obrigatórios e facultativos.", "Separe filiação de inscrição e carência de tempo de contribuição.", "Nos temas de custeio, identifique base, sujeito responsável, alíquota e prazo."],
    traps: ["Confundir seguridade social com previdência social.", "Aplicar requisito de um regime a outro.", "Ignorar exceções de enquadramento ou responsabilidade."],
    revision: "Revise por tabelas de sujeitos, requisitos e consequências; confira a redação legal vigente."
  },
  "tributario-previdenciario": {
    purpose: "Abranger os fundamentos de Direito Tributário e Previdenciário cobrados para Analista, conectando normas gerais tributárias ao custeio da seguridade.",
    foundations: ["No tributário, estude Constituição, CTN, obrigação, crédito e administração.", "No previdenciário, diferencie seguridade, regimes, segurados e custeio.", "Ao resolver casos, identifique o ramo jurídico e a norma específica antes de aplicar a regra."],
    fgv: ["Casos práticos com enquadramento jurídico, sujeito responsável, hipótese e consequência.", "Distinções conceituais e aplicação de regras legais a situações concretas.", "Questões que combinam legislação tributária e contribuições para a seguridade."],
    tips: ["Construa dois mapas separados e um quadro de conexão sobre contribuições sociais.", "Não transporte automaticamente conceitos de tributos em geral para regras específicas de custeio.", "Revise sujeito passivo, base de cálculo, fato gerador e responsabilidade."],
    traps: ["Confundir contribuição social com benefício previdenciário.", "Misturar filiação previdenciária e obrigação tributária.", "Aplicar regra geral sem observar norma especial."],
    revision: "Divida o estudo em blocos tributário e previdenciário e faça revisões integradas com questões de enquadramento."
  },
  "legislacao-tributaria": {
    purpose: "Estudar cada tributo e contribuição conforme sua legislação específica, com foco em hipótese de incidência, contribuintes, base de cálculo, alíquotas, apuração, obrigações e benefícios.",
    foundations: ["Para cada exação, monte ficha com fundamento constitucional, lei de regência, fato gerador, contribuinte, base, alíquota e vencimento quando previsto.", "Diferencie regra geral, regimes especiais, hipóteses de suspensão, isenção e não incidência.", "Acompanhe alterações legislativas e regras de transição, especialmente na reforma tributária."],
    fgv: ["Aplicação de dispositivos legais a operações e situações tributáveis.", "Comparação entre tributos, contribuições, regimes e hipóteses de incidência.", "Cobrança de sujeito passivo, base de cálculo, alíquota, crédito, imunidade e exceções."],
    tips: ["Faça uma tabela por tributo e destaque os elementos que o diferenciam dos demais.", "Não memorize alíquota sem conferir exceções, regimes e período de vigência.", "Em IBS/CBS e Imposto Seletivo, separe regras constitucionais, lei complementar e cronograma de transição."],
    traps: ["Usar regra revogada ou alíquota de período diferente.", "Confundir contribuinte, responsável e substituto.", "Tratar regimes distintos como se tivessem a mesma base ou sistemática de crédito."],
    revision: "Revise com legislação seca atualizada e fichas comparativas. Registre a data de atualização de cada norma consultada."
  },
  comercio: {
    purpose: "Entender fundamentos econômicos, normas, políticas, pagamentos, câmbio, seguros e logística das operações internacionais.",
    foundations: ["Identifique os agentes, a operação, o fluxo documental e o fluxo financeiro.", "Diferencie instrumentos de política comercial e tratamento administrativo.", "Relacione Incoterms, transporte, seguro, câmbio e responsabilidades contratuais."],
    fgv: ["Cenários de importação e exportação com escolha do procedimento ou conceito correto.", "Interpretação de instrumentos, documentos e responsabilidades.", "Distinção entre barreiras tarifárias, não tarifárias e controles administrativos."],
    tips: ["Desenhe o fluxo da operação do contrato ao desembaraço e pagamento.", "Compare Incoterms pelo ponto de transferência de riscos e divisão de custos.", "Estude os órgãos intervenientes e suas competências."],
    traps: ["Confundir risco com transferência de propriedade.", "Misturar câmbio, pagamento internacional e seguro.", "Tratar licença e despacho aduaneiro como o mesmo procedimento."],
    revision: "Use fluxogramas de importação/exportação e quadros comparativos de instrumentos e responsabilidades."
  },
  aduaneira: {
    purpose: "Compreender o controle estatal sobre veículos e mercadorias, território aduaneiro, regimes, tributos, infrações e procedimentos.",
    foundations: ["Estude território e jurisdição aduaneira, locais e recintos alfandegados.", "Organize o fluxo: chegada, manifestação, controle, despacho, conferência e desembaraço.", "Para cada regime, identifique finalidade, beneficiário, prazo, condição e efeito tributário."],
    fgv: ["Casos de circulação de veículos e mercadorias e identificação do controle aplicável.", "Comparação entre regimes aduaneiros, requisitos e consequências.", "Aplicação de regras de infração, penalidade, prazo e procedimento."],
    tips: ["Monte quadro de regimes com finalidade, suspensão tributária, prazo e extinção.", "Diferencie despacho, desembaraço, conferência e entrega.", "Estude infrações junto com conduta, sujeito, penalidade e hipótese de redução ou agravamento."],
    traps: ["Confundir suspensão com isenção definitiva.", "Aplicar prazo ou requisito de regime diverso.", "Misturar competência aduaneira com atribuições de outros órgãos anuentes."],
    revision: "Revise com fluxogramas operacionais e quadros legais atualizados; atenção a alterações normativas e aos programas de conformidade."
  }
};

export function getApostilaGuide(subjectId: string, role: Role): Guide {
  const guide = guides[subjectId] ?? guides.administrativo!;
  if (role === "analista" && subjectId === "contabilidade") return guides.contabilidade!;
  return guide;
}

export function getTopicStudyNotes(subjectId: string, topicTitle: string, syllabus: string, role: Role) {
  const guide = getApostilaGuide(subjectId, role);
  const clean = syllabus.trim();
  return {
    overview: clean || topicTitle,
    fgv: guide.fgv,
    tips: guide.tips,
    traps: guide.traps,
    revision: guide.revision,
  };
}
