/* ═══════════════════════════════════════════════════════
   DADOS · Avisos do NAE
   ───────────────────────────────────────────────────────
   Os avisos aparecem no mural (avisos.html). A faixa no topo das
   páginas está desligada (faixaNoTopo: false, logo abaixo).
   Para publicar um aviso, acrescente um item na lista abaixo.
   Para tirar do ar, apague o item (ou deixe a data 'ate' passar:
   avisos vencidos somem sozinhos).

   tipo:  'urgente'  → vermelho (aula suspensa, mudança de última hora)
          'atencao'  → âmbar    (prazo terminando, lembrete)
          'novidade' → turquesa (algo novo no site, evento)

   de:    primeiro dia em que o aviso aparece (AAAA-MM-DD, opcional).
          Sem esse campo, entra no ar assim que você publicar.
          COM esse campo, o aviso fica agendado e aparece sozinho no dia.
   ate:   último dia em que o aviso aparece (AAAA-MM-DD)
   link / textoLink: opcionais

   Nada é apagado desta lista: os avisos vencidos saem da faixa do topo
   mas continuam no mural (avisos.html), virando o registro do que o
   NAE comunicou. Só apague um item se ele foi publicado por engano.

   Exemplo de aviso agendado:
     { tipo: 'atencao', de: '2026-09-20', ate: '2026-09-25',
       texto: 'Última semana para o ajuste de matrícula.',
       link: 'calendario.html', textoLink: 'ver o calendário' }
   ═══════════════════════════════════════════════════════ */

window.DADOS_AVISOS = {
  atualizadoEm: '2026-10-21',
  /* faixa do topo DESLIGADA a pedido do coordenador (09/11/2026): os
     avisos aparecem só no mural (avisos.html). Para religar, troque
     para true (ou apague esta linha). */
  faixaNoTopo: false,
  avisos: [
    {
      tipo: 'atencao',
      de: '2026-12-28',
      ate: '2027-01-31',
      texto: 'UEMG + Permanência: o auxílio de R$ 500 ainda não foi pago. O recurso do Estado só foi liberado para a UEMG em 22/12, e a expectativa é de pagamento no início de 2027, ainda sem data.',
      link: 'permanencia.html#pagamento',
      textoLink: 'ler o comunicado'
    },
    {
      tipo: 'atencao',
      de: '2026-12-16',
      ate: '2026-12-17',
      texto: 'Estágio Institucional na UEMG (cadastro de reserva): saiu o resultado preliminar. O recurso é só em 16 e 17/12; o resultado final sai em 23/12.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver o resultado'
    },
    {
      tipo: 'atencao',
      de: '2026-12-10',
      ate: '2026-12-15',
      texto: 'Estágio Institucional na UEMG (cadastro de reserva): saiu o novo cronograma. Resultado preliminar em 15/12, recurso em 16 e 17/12 e resultado final em 23/12.',
      link: 'estagio-inclua.html#cronograma',
      textoLink: 'ver o cronograma'
    },
    {
      tipo: 'atencao',
      de: '2026-12-08',
      ate: '2026-12-09',
      texto: 'Estágio Institucional na UEMG (cadastro de reserva): os resultados estão atrasados. Serão informados aqui no site assim que saírem e a situação se regularizar.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver a situação'
    },
    {
      tipo: 'atencao',
      de: '2026-12-04',
      ate: '2026-12-29',
      texto: 'Vestibular UEMG 2027: inscrições abertas até as 23h59 de 29/12, pela página do vestibular no site da MSCONCURSOS. Taxa de R$ 30, com isenção para escola pública.',
      link: 'vestibular.html#inscricao',
      textoLink: 'ver o passo a passo'
    },
    {
      tipo: 'atencao',
      de: '2026-12-03',
      ate: '2026-12-08',
      texto: 'Estágio no MPMG em Virginópolis, para Direito a partir do 5º período: bolsa de R$ 1.250, inscrições prorrogadas até 08/12 e prova em 11/12.',
      link: 'estagio-mpmg-virginopolis.html',
      textoLink: 'ver quem pode'
    },
    {
      tipo: 'novidade',
      de: '2026-11-27',
      ate: '2027-02-27',
      texto: '28º Seminário: saiu o certificado de participação na palestra de abertura. Baixe o seu até 27/02/2027, quando o link sai do ar.',
      link: 'seminario.html#certificado',
      textoLink: 'ver como baixar'
    },
    {
      tipo: 'novidade',
      de: '2026-11-26',
      ate: '2026-11-27',
      texto: '1º Fórum Municipal de Letramento Racial: sexta, 27/11, das 13h às 17h, na Câmara Municipal de Guanhães, com palestra e oficina. Convite da Prefeitura aos estudantes.',
      link: 'letramento-racial.html',
      textoLink: 'ver a programação'
    },
    {
      tipo: 'atencao',
      de: '2026-11-26',
      ate: '2026-11-30',
      texto: 'Trabalhe no Vestibular UEMG 2027: estudantes da UEMG podem se inscrever como atendente (R$ 700 líquidos) até 30/11. Para fiscal da prova (R$ 100), inscrições de 03/12 a 03/01.',
      link: 'vestibular-colaborador.html',
      textoLink: 'ver quem pode'
    },
    {
      tipo: 'atencao',
      de: '2026-11-25',
      ate: '2026-12-12',
      texto: 'COVID-19: diante do aumento dos casos na região, o Diretório Acadêmico pede que quem tiver sintomas gripais não venha à Unidade, recomenda máscara em ambientes fechados e evitar aglomerações.',
      link: 'diretorio-academico.html#prevencao',
      textoLink: 'ver as medidas'
    },
    {
      tipo: 'novidade',
      de: '2026-11-25',
      ate: '2026-12-08',
      texto: 'Encontro Acadêmico do Diretório Acadêmico: terça, 08/12, no horário do intervalo. Cada um traz uma coisa para compartilhar.',
      link: 'diretorio-academico.html#encontro',
      textoLink: 'ver o convite'
    },
    {
      tipo: 'atencao',
      de: '2026-11-24',
      ate: '2026-12-09',
      texto: 'Estágio no Fórum de Guanhães (TJMG) para estudantes de Direito a partir do 5º período: bolsa de R$ 2.674,32. Inscrições por e-mail de 25/11 a 09/12 e prova em 15/12.',
      link: 'estagio-tjmg.html',
      textoLink: 'ver quem pode participar'
    },
    {
      tipo: 'atencao',
      de: '2026-11-24',
      ate: '2026-11-25',
      texto: 'Estágio no INSS: o prazo dos currículos terminou. As entrevistas são em 25/11, a partir das 14h, na agência do INSS, e quem entregou no prazo já foi convocado por e-mail.',
      link: 'estagio-inss.html#entrevistas',
      textoLink: 'ver detalhes'
    },
    {
      tipo: 'atencao',
      de: '2026-11-24',
      ate: '2026-11-27',
      texto: 'Estágio Institucional na UEMG: saiu a lista das inscrições homologadas de Guanhães. A prova é na sexta, 27/11, às 17h, na sala do 7º período de Direito.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver a lista'
    },
    {
      tipo: 'atencao',
      de: '2026-11-18',
      ate: '2026-12-07',
      texto: 'Estágio no INSS: retificação. Podem concorrer estudantes de Direito com previsão de conclusão do curso em 31/12/2028 ou depois, inclusive quem está no 2º período.',
      link: 'estagio-inss.html#quem-pode',
      textoLink: 'ver quem pode'
    },
    {
      tipo: 'novidade',
      de: '2026-11-17',
      ate: '2026-11-25',
      texto: 'Tribunal do Júri: estudantes de Direito estão convidados para as sessões de 18/11, 19/11 e 26/11, às 9h. Cada sessão pode valer 2 horas de atividade complementar.',
      link: 'tribunal-do-juri.html',
      textoLink: 'ver as sessões'
    },
    {
      tipo: 'novidade',
      de: '2026-11-17',
      ate: '2026-12-08',
      texto: 'Natal que nos Une: o Diretório Acadêmico convida cada estudante a levar um enfeite de Natal para o espaço de convivência da Unidade, até 08/12.',
      link: 'diretorio-academico.html#natal',
      textoLink: 'ver como vai funcionar'
    },
    {
      tipo: 'novidade',
      de: '2026-11-13',
      ate: '2026-12-29',
      texto: 'Vestibular UEMG 2027: saiu o edital. Inscrições de 04 a 29/12, em vestibular.uemg.br, e prova em 17/01, às 14h, também em Guanhães. Taxa de R$ 30, com isenção para escola pública.',
      link: 'vestibular.html',
      textoLink: 'ver datas e vagas'
    },
    {
      tipo: 'novidade',
      de: '2026-11-11',
      ate: '2026-12-11',
      texto: 'Diretório Acadêmico: solicitações, reclamações e sugestões agora vão pelo modelo de encaminhamento em PDF, enviado ao e-mail da ouvidoria do DA.',
      link: 'diretorio-academico.html#demandas',
      textoLink: 'ver como encaminhar'
    },
    {
      tipo: 'atencao',
      de: '2026-11-12',
      ate: '2026-11-12',
      texto: 'Seminário, hoje (12/11): sessão extra de cinema comentado, Narradores de Javé, às 20h10, na sala 11 (3º período de Engenharia). Sem inscrição prévia.',
      link: 'seminario.html#cartazes',
      textoLink: 'ver o cartaz'
    },
    {
      tipo: 'atencao',
      de: '2026-11-12',
      ate: '2026-11-12',
      texto: 'Seminário, hoje (12/11): o minicurso A reforma do Código Civil em debate foi cancelado por motivo de saúde. Quem ia participar vai para as palestras do dia, no auditório, ou para o minicurso Cartografia Cidadã, aberto aos dois cursos.',
      link: 'seminario.html#cartazes',
      textoLink: 'ver a programação de hoje'
    },
    {
      tipo: 'atencao',
      de: '2026-11-12',
      ate: '2026-11-17',
      texto: 'Aula magna com Djonga em 18/11, às 10h, no Ginásio Poliesportivo de Guanhães: as inscrições estão encerradas.',
      link: 'aula-magna-djonga.html',
      textoLink: 'ver a página'
    },
    {
      tipo: 'atencao',
      de: '2026-11-18',
      ate: '2026-11-24',
      texto: 'Estágio de Direito no Cartório Eleitoral de São João Evangelista (TRE-MG): bolsa de R$ 1.183,00, do 2º ao penúltimo período, seleção pela média global. Inscrições até 24/11, pela internet.',
      link: 'estagio-tre.html',
      textoLink: 'ver quem pode participar'
    },
    {
      tipo: 'atencao',
      de: '2026-11-10',
      ate: '2026-11-23',
      texto: 'Estágio no MPMG em Guanhães para estudantes de pós-graduação em Direito (já formados em Direito): bolsa de R$ 1.850,00. Inscrições de 16 a 23/11 e prova em 26/11.',
      link: 'estagio-mpmg.html',
      textoLink: 'ver quem pode participar'
    },
    {
      tipo: 'atencao',
      de: '2026-11-09',
      ate: '2026-11-13',
      texto: 'Transferência e obtenção de novo título 2027.1: 3 vagas em Direito e 10 em Engenharia Civil. Inscrições até as 17h de 13/11, pela internet.',
      link: 'transferencia.html',
      textoLink: 'ver como se inscrever'
    },
    {
      tipo: 'novidade',
      de: '2026-11-09',
      ate: '2026-11-13',
      texto: '28º Seminário de Pesquisa e Extensão: a programação de Guanhães, dia a dia, e a lista das apresentações de resumos de quarta (11/11) estão no site.',
      link: 'seminario.html#programacao',
      textoLink: 'ver a programação'
    },
    {
      tipo: 'novidade',
      de: '2026-11-09',
      ate: '2026-11-23',
      texto: 'Estágio no INSS Guanhães para estudantes de Direito: 2 vagas, bolsa de R$ 1.508,42. A entrega do currículo é presencial, na agência.',
      link: 'estagio-inss.html',
      textoLink: 'como me candidatar'
    },
    {
      tipo: 'novidade',
      de: '2026-11-03',
      ate: '2026-11-17',
      texto: 'Secretaria Acadêmica: declarações são entregues em até 3 dias e históricos em até 7 dias. Peça com antecedência.',
      link: 'secretaria.html#prazos-entrega',
      textoLink: 'ver os prazos'
    },
    {
      tipo: 'atencao',
      de: '2026-11-03',
      ate: '2026-11-11',
      texto: 'UEMG + Permanência: R$ 500,00 extra para quem já teve benefício deferido no PEAES. Adesão pelo formulário até 11/11, sem nova análise socioeconômica.',
      link: 'permanencia.html',
      textoLink: 'ver se posso participar'
    },
    {
      tipo: 'novidade',
      de: '2026-11-19',
      ate: '2026-12-04',
      texto: 'VI Conecta Mente: Medo de fracassar e síndrome do impostor. Sexta, 04/12, das 17h às 18h30, ao vivo pela TV UEMG, com certificado de participação.',
      link: 'apoio.html#conecta-mente',
      textoLink: 'inscreva-se'
    },
    {
      tipo: 'novidade',
      de: '2026-10-28',
      ate: '2026-11-06',
      texto: 'V Conecta Mente: Procrastinação Acadêmica. Sexta, 06/11, das 17h às 18h30, ao vivo pela TV UEMG, com certificado de participação.',
      link: 'apoio.html#conecta-mente',
      textoLink: 'inscreva-se'
    },
    {
      tipo: 'atencao',
      de: '2026-10-27',
      ate: '2026-11-09',
      texto: 'Estágio Institucional na UEMG: inscrições até 09/11, às 23h30. Bolsa de R$ 910,59 mais R$ 275,00 de transporte, 20 horas por semana.',
      link: 'estagio-inclua.html',
      textoLink: 'ver como se inscrever'
    },
    {
      tipo: 'atencao',
      de: '2026-10-27',
      ate: '2026-12-04',
      texto: 'PEAES Veteranos 2027: inscrições prorrogadas até 04/12, às 23h59, no Sistema PEAES. Quem já recebeu antes precisa se inscrever de novo.',
      link: 'peaes.html',
      textoLink: 'ver o passo a passo'
    },
    {
      tipo: 'atencao',
      de: '2026-11-23',
      ate: '2026-12-11',
      texto: 'Direito: provas finais de 30/11 a 11/12. Quem fechar o semestre com 40 a 59 pontos e 75% de presença faz o exame especial, de 14 a 17/12.',
      link: 'calculadora.html#exame-especial',
      textoLink: 'fazer a conta'
    },
    {
      tipo: 'atencao',
      de: '2026-12-12',
      ate: '2026-12-17',
      texto: 'Exame especial de 14 a 17/12, para quem fechou com 40 a 59 pontos e 75% de presença. Tirando 60 na prova, o professor lança 60.',
      link: 'calculadora.html#exame-especial',
      textoLink: 'como funciona'
    },
    {
      tipo: 'atencao',
      de: '2026-10-21',
      ate: '2026-10-26',
      texto: 'Sem aula na sexta, 23/10, e na segunda, 26/10: suspensão das atividades de ensino (Ofício Circular UEMG/PROGRAD nº 1/2026). Domingo, 25/10, é feriado municipal, aniversário de Guanhães.',
      link: 'calendario.html',
      textoLink: 'ver o calendário'
    },
    {
      tipo: 'atencao',
      de: '2026-10-21',
      ate: '2026-10-29',
      texto: '28º Seminário: a inscrição nas atividades foi prorrogada até 29/10, por formulário. Escolha as que combinam com você, não todas, e faça também a inscrição como ouvinte.',
      link: 'seminario.html',
      textoLink: 'ver o passo a passo'
    },
    {
      tipo: 'novidade',
      de: '2026-10-21',
      ate: '2026-11-13',
      texto: 'Vai apresentar trabalho no 28º Seminário de Pesquisa e Extensão? As logos do evento e os modelos de apresentação oral e de banner já estão disponíveis.',
      link: 'seminario.html',
      textoLink: 'ver onde baixar'
    },
    {
      tipo: 'atencao',
      de: '2026-09-30',
      ate: '2026-11-29',
      texto: 'ENADE 2026, Engenharia Civil: formandos precisam preencher o Questionário do Estudante até 29/11 e fazer a prova em 29/11 para colar grau.',
      link: 'enade.html',
      textoLink: 'ver o passo a passo'
    },
    {
      tipo: 'novidade',
      de: '2026-09-26',
      ate: '2026-10-09',
      texto: 'A internet da Unidade voltou, com novas credenciais: três redes, a mesma senha para todas. O laboratório de informática também está disponível.',
      link: 'wifi.html',
      textoLink: 'ver as redes e a senha'
    },
    {
      tipo: 'atencao',
      de: '2026-09-15',
      ate: '2026-09-21',
      texto: 'Prazo prorrogado: a submissão de trabalhos do 28º Seminário de Pesquisa e Extensão vai até 21 de setembro. Lembre que é preciso ter Currículo Lattes.',
      link: 'seminario.html',
      textoLink: 'ver os prazos'
    },
    {
      tipo: 'novidade',
      ate: '2026-09-15',
      texto: 'Novo no site: como entrar no AVA Moodle e no Lyceum, com passo a passo do primeiro acesso e da recuperação de senha.',
      link: 'sistemas.html',
      textoLink: 'ver o passo a passo'
    }
  ]
};
