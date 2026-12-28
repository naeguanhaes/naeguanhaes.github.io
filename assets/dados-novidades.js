/* ═══════════════════════════════════════════════════════
   DADOS · Novidades do site
   ───────────────────────────────────────────────────────
   O cartão "Novidades", na página inicial e na página Sobre,
   é montado a partir desta lista. Para anunciar algo novo,
   acrescente um item no TOPO da lista.

   data:      AAAA-MM-DD (aparece formatada para o estudante)
   titulo:    frase curta, o que mudou
   texto:     uma ou duas linhas explicando
   link:      opcional, para onde levar
   textoLink: opcional, o rótulo do link

   Aparecem as 4 mais recentes no quadro da inicial e do Sobre,
   com o link para novidades.html, que mostra todas, mês a mês.
   ═══════════════════════════════════════════════════════ */

window.DADOS_NOVIDADES = {
  atualizadoEm: '2026-11-03',
  itens: [
    {
      data: '2026-12-28',
      titulo: 'UEMG + Permanência: aviso sobre o pagamento',
      texto: 'O auxílio de R$ 500 ainda não foi pago. O recurso do Estado só foi liberado para a UEMG em 22/12, e a expectativa é de pagamento no início de 2027. As parcelas regulares do PEAES já foram pagas.',
      link: 'permanencia.html#pagamento',
      textoLink: 'ler o comunicado'
    },
    {
      data: '2026-12-28',
      titulo: 'Estágio na UEMG: saiu o resultado final',
      texto: 'A UEMG publicou o resultado final do cadastro de reserva, com 4 classificados em Guanhães. A convocação pode começar em 04/01/2027, conforme as vagas da Unidade.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver o resultado'
    },
    {
      data: '2026-12-16',
      titulo: 'Estágio na UEMG: saiu o resultado preliminar',
      texto: 'A UEMG publicou o resultado preliminar do cadastro de reserva, com 4 classificados em Guanhães. Recurso em 16 e 17/12 e resultado final em 23/12.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver o resultado'
    },
    {
      data: '2026-12-10',
      titulo: 'Estágio na UEMG: novo cronograma',
      texto: 'A UEMG retificou o cronograma do cadastro de reserva: resultado preliminar em 15/12, recurso em 16 e 17/12 e resultado final em 23/12. A convocação começa em 04/01/2027.',
      link: 'estagio-inclua.html#cronograma',
      textoLink: 'ver o cronograma'
    },
    {
      data: '2026-12-08',
      titulo: 'Estágio na UEMG: resultados atrasados',
      texto: 'O resultado preliminar do cadastro de reserva, previsto para 04/12, ainda não saiu. Os resultados serão informados no site assim que forem divulgados e a situação se regularizar.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver a situação'
    },
    {
      data: '2026-12-08',
      titulo: 'Encontro Acadêmico do DA: 08/12, no intervalo',
      texto: 'O Diretório Acadêmico convida docentes, discentes e demais colaboradores para um momento de partilha, integração e confraternização. Cada um traz uma coisa para compartilhar.',
      link: 'diretorio-academico.html#acoes',
      textoLink: 'ver as ações do DA'
    },
    {
      data: '2026-12-04',
      titulo: 'Vestibular UEMG 2027: inscrições abertas',
      texto: 'As inscrições abriram hoje e vão até as 23h59 de 29/12, pela página do vestibular no site da MSCONCURSOS. A página do Vestibular tem o botão de inscrição e o passo a passo.',
      link: 'vestibular.html#inscricao',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-12-03',
      titulo: 'Estágio no MPMG, Promotoria de Virginópolis',
      texto: 'Seleção de estagiários de Direito a partir do 5º período (Edital nº 1635/2026): bolsa de R$ 1.250 mais transporte, presencial ou remoto. Inscrições até 08/12 e prova em 11/12, às 14h.',
      link: 'estagio-mpmg-virginopolis.html',
      textoLink: 'ver quem pode e como se inscrever'
    },
    {
      data: '2026-11-27',
      titulo: '28º Seminário: certificado da palestra de abertura',
      texto: 'A organização do Seminário disponibilizou o certificado de participação na palestra de abertura numa pasta do Google Drive. O link fica no ar até 27/02/2027.',
      link: 'seminario.html#certificado',
      textoLink: 'ver como baixar'
    },
    {
      data: '2026-11-27',
      titulo: 'Vestibular UEMG 2027: saiu o edital',
      texto: 'Inscrições de 04 a 29/12, em vestibular.uemg.br, prova em 17/01, às 14h, também em Guanhães, e 30 vagas pelo Vestibular em cada curso da Unidade. A página tem o cronograma, o passo a passo e a divisão das vagas.',
      link: 'vestibular.html',
      textoLink: 'ver datas, vagas e passo a passo'
    },
    {
      data: '2026-11-26',
      titulo: 'Convite: 1º Fórum Municipal de Letramento Racial, em 27/11',
      texto: 'A Prefeitura de Guanhães convida para a palestra da Profa. Dra. Adna Cândido de Paula (UFVJM) e uma oficina sobre racismo no atendimento e nos serviços públicos, na sexta, das 13h às 17h, na Câmara Municipal.',
      link: 'letramento-racial.html',
      textoLink: 'ver a programação'
    },
    {
      data: '2026-11-26',
      titulo: 'Trabalhe no Vestibular UEMG 2027: atendente e fiscal',
      texto: 'A MSCONCURSOS abriu seleção de estudantes da UEMG para atender candidatos durante as inscrições (R$ 700 líquidos, inscrições até 30/11) e fiscalizar a prova de 17/01 (R$ 100, inscrições de 03/12 a 03/01).',
      link: 'vestibular-colaborador.html',
      textoLink: 'ver quem pode e como se inscrever'
    },
    {
      data: '2026-11-25',
      titulo: 'COVID-19: medidas de prevenção do Diretório Acadêmico',
      texto: 'Com o aumento dos casos na cidade e na região, o DA pede que quem tiver sintomas gripais fique em casa e apresente o atestado, recomenda máscara em ambientes fechados e evitar aglomerações.',
      link: 'diretorio-academico.html#prevencao',
      textoLink: 'ver o comunicado'
    },
    {
      data: '2026-11-25',
      titulo: 'Confraternização do DA em 08/12, no intervalo',
      texto: 'O Diretório Acadêmico confirmou a data da confraternização do Natal que nos Une. Quem for pode levar algo para partilhar e confirmar a presença no formulário do DA.',
      link: 'diretorio-academico.html#natal',
      textoLink: 'confirmar presença'
    },
    {
      data: '2026-11-25',
      titulo: 'Estágio na UEMG: inscrições homologadas de Guanhães',
      texto: 'A lista dos 14 estudantes de Guanhães com inscrição homologada está na página do Estágio na UEMG. A prova é na sexta, 27/11, às 17h, na sala do 7º período de Direito.',
      link: 'estagio-inclua.html#resultados',
      textoLink: 'ver a lista'
    },
    {
      data: '2026-11-24',
      titulo: 'Estágio no Fórum de Guanhães (TJMG)',
      texto: 'Página da seleção de estagiários de Direito do Edital nº 05/2026 da Comarca de Guanhães: quem pode (a partir do 5º período), a inscrição por e-mail de 25/11 a 09/12 e a prova de 15/12.',
      link: 'estagio-tjmg.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-24',
      titulo: 'Estágio no INSS: entrevistas em 25/11',
      texto: 'O prazo para entregar currículos terminou. As entrevistas são em 25/11, a partir das 14h, na agência do INSS, e quem entregou no prazo já foi convocado por e-mail.',
      link: 'estagio-inss.html#entrevistas',
      textoLink: 'ver detalhes'
    },
    {
      data: '2026-11-24',
      titulo: 'Estágio na UEMG: prova em 27/11, às 17h',
      texto: 'A convocação foi enviada pelo e-mail institucional. A prova escrita do Estágio Institucional é na sexta, 27/11, às 17h, na sala do 7º período de Direito.',
      link: 'estagio-inclua.html#prova',
      textoLink: 'ver a prova'
    },
    {
      data: '2026-11-19',
      titulo: 'VI Conecta Mente: Medo de fracassar e síndrome do impostor',
      texto: 'Webinário da UEMG sobre saúde mental e cuidado acadêmico, com a psicóloga Isadora Louise, na sexta, 04/12, das 17h às 18h30, ao vivo pela TV UEMG. Com certificado de participação.',
      link: 'apoio.html#conecta-mente',
      textoLink: 'ver e se inscrever'
    },
    {
      data: '2026-11-18',
      titulo: 'Estágio no Cartório Eleitoral de São João Evangelista (TRE-MG)',
      texto: 'Página da seleção de estagiários de Direito do Edital nº 22/2026 do TRE-MG, divulgada a pedido do cartório: a vaga, quem pode, os documentos e a inscrição até 24/11.',
      link: 'estagio-tre.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-18',
      titulo: 'Estágio no INSS: estudantes dos primeiros períodos também podem concorrer',
      texto: 'O INSS retificou o ofício: a vaga é para quem tem previsão de concluir o curso em 31/12/2028 ou depois, para caberem os 2 anos de estágio. Quem está no 2º período, por exemplo, pode participar.',
      link: 'estagio-inss.html#quem-pode',
      textoLink: 'ver quem pode'
    },
    {
      data: '2026-11-17',
      titulo: 'Convite: sessões do Tribunal do Júri em 18, 19 e 26/11',
      texto: 'A UEMG convida os estudantes de Direito a acompanhar as sessões, sempre às 9h. Com a declaração de participação assinada, cada sessão pode valer 2 horas de atividade complementar.',
      link: 'tribunal-do-juri.html',
      textoLink: 'ver as sessões'
    },
    {
      data: '2026-11-17',
      titulo: 'O portal em números: 1.469 visitas',
      texto: 'Nova página dentro do status do projeto, com as páginas mais vistas, as visitas que chegam pelo WhatsApp, o uso no celular e o crescimento desde 20 de agosto.',
      link: 'acessos.html',
      textoLink: 'ver os acessos'
    },
    {
      data: '2026-11-17',
      titulo: 'Natal que nos Une: proposta do Diretório Acadêmico',
      texto: 'Leve um enfeite ou uma decoração natalina para o espaço de convivência da Unidade até 08/12. Nos últimos dias de aula, uma confraternização para partilhar com os colegas, com data a confirmar.',
      link: 'diretorio-academico.html#natal',
      textoLink: 'ver a proposta'
    },
    {
      data: '2026-11-16',
      titulo: 'Aula magna com Djonga: saiu a lista de inscritos',
      texto: 'As inscrições foram encerradas e a lista da UEMG ficou na página do evento até o dia do encontro (18/11), quando saiu do site.',
      link: 'aula-magna-djonga.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-16',
      titulo: 'PEAES Veteranos 2027: inscrições prorrogadas até 4 de dezembro',
      texto: 'A PROEX retificou o cronograma. As inscrições no Sistema PEAES vão até 04/12, às 23h59, e o resultado final passou para 11 de janeiro de 2027. A previsão de pagamentos continua em março.',
      link: 'peaes.html#cronograma',
      textoLink: 'ver o cronograma novo'
    },
    {
      data: '2026-11-13',
      titulo: 'Vestibular UEMG 2027: provas em 17 de janeiro',
      texto: 'Inscrições de novembro a dezembro, taxa de R$ 30 com isenção para quem estudou em escola pública e metade das vagas do vestibular reservada pelo PROCAN. A página reúne o que já saiu e os cursos de Guanhães.',
      link: 'vestibular.html',
      textoLink: 'ver o Vestibular 2027'
    },
    {
      data: '2026-11-13',
      titulo: 'Saiu o calendário acadêmico de 2027',
      texto: 'Aulas a partir de 1º de março para os veteranos, renovação de matrícula de 1 a 5 de fevereiro e Carnaval de 8 a 10/02. Na página do calendário, escolha o ano de 2027.',
      link: 'calendario.html?ano=2027',
      textoLink: 'ver o calendário de 2027'
    },
    {
      data: '2026-11-12',
      titulo: 'Seminário: sessão extra de cinema hoje, às 20h10',
      texto: 'Cinema comentado com Narradores de Javé, na sala 11 (3º período de Engenharia), com a Profa. Paula e o Prof. Vinícius. Sem inscrição prévia.',
      link: 'seminario.html#cartazes',
      textoLink: 'ver o cartaz'
    },
    {
      data: '2026-11-12',
      titulo: 'Seminário: minicurso do Código Civil cancelado hoje',
      texto: 'Por motivo de saúde. Quem ia participar vai para as palestras do dia, no auditório, ou para o minicurso Cartografia Cidadã, aberto aos dois cursos.',
      link: 'seminario.html#cartazes',
      textoLink: 'ver a programação de hoje'
    },
    {
      data: '2026-11-12',
      titulo: 'Aula magna com Djonga: 30 vagas para a UEMG',
      texto: 'Convite aos estudantes: 18/11, às 10h, no Ginásio Poliesportivo de Guanhães. Manifeste interesse pelo formulário e aguarde a confirmação da vaga.',
      link: 'aula-magna-djonga.html',
      textoLink: 'ver como participar'
    },
    {
      data: '2026-11-11',
      titulo: 'Estatuto do DA aprovado',
      texto: 'O Estatuto Social do Diretório Acadêmico Sapientia et Justitia foi aprovado na Assembleia Geral de 28/10/2026. A página do DA traz o resumo em 6 pontos e o texto completo.',
      link: 'da-estatuto.html',
      textoLink: 'ver na página do DA'
    },
    {
      data: '2026-11-11',
      titulo: 'Envie a sua demanda ao Diretório Acadêmico',
      texto: 'O DA tem agora um canal oficial para solicitações, reclamações e sugestões: preencha o modelo em PDF e mande para o e-mail da ouvidoria do DA.',
      link: 'diretorio-academico.html#demandas',
      textoLink: 'ver como encaminhar'
    },
    {
      data: '2026-11-10',
      titulo: 'Nova organização das apresentações de quarta',
      texto: 'A Unidade reorganizou as apresentações de resumos de 11/11: agora são 31 trabalhos, com horários e avaliadores atualizados e a sala de cada Grupo de Trabalho. Confira o seu grupo de novo.',
      link: 'seminario.html#apresentacoes',
      textoLink: 'buscar a minha apresentação'
    },
    {
      data: '2026-11-10',
      titulo: 'Estágio no MPMG para pós-graduação em Direito',
      texto: 'Página da seleção de estagiário de pós-graduação em Direito da 2ª Promotoria de Justiça de Guanhães, para quem já é formado em Direito: a vaga, quem pode, a inscrição de 16 a 23/11 e a prova de 26/11.',
      link: 'estagio-mpmg.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-09',
      titulo: 'Busca das apresentações de resumos',
      texto: 'Vai apresentar na quarta (11/11)? Digite o seu nome ou parte do título, na página inicial ou na do Seminário, e veja o seu Grupo de Trabalho, o horário e quem avalia.',
      link: 'seminario.html#apresentacoes',
      textoLink: 'buscar a minha apresentação'
    },
    {
      data: '2026-11-09',
      titulo: 'Semana do Seminário nos horários',
      texto: 'Nesta semana, a página de horários e a aula de hoje, na inicial, mostram a programação do 28º Seminário no lugar das disciplinas. A grade inteira da semana pode ser baixada em imagem ou em PDF. Os cartazes de cada atividade, inclusive o novo das apresentações de resumos, estão na página do Seminário.',
      link: 'horarios.html',
      textoLink: 'ver a grade da semana'
    },
    {
      data: '2026-11-09',
      titulo: 'Transferência e novo título 2027.1',
      texto: 'Página do processo seletivo de transferência e obtenção de novo título, só com as vagas de Guanhães: quem pode, documentos, cálculo da média (CRA), cronograma e matrícula.',
      link: 'transferencia.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-09',
      titulo: 'Programação do 28º Seminário',
      texto: 'A programação da semana na Unidade Guanhães, dia a dia, e as apresentações de resumos de quarta (11/11), por grupo de trabalho, com busca por nome ou título.',
      link: 'seminario.html#programacao',
      textoLink: 'ver a programação'
    },
    {
      data: '2026-11-09',
      titulo: 'Estágio no INSS Guanhães',
      texto: 'Página da seleção de estagiários de Direito da Agência do INSS em Guanhães: a vaga, quem pode, o que colocar no currículo e onde entregar.',
      link: 'estagio-inss.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-11-05',
      titulo: 'Guia de neurodiversidade',
      texto: 'As 7 páginas do guia "Neurodiversidade: valorize as capacidades, respeite os limites", com o texto de cada página e o PDF para baixar. Também na página de Apoio psicológico.',
      link: 'neurodiversidade.html',
      textoLink: 'ler o guia'
    },
    {
      data: '2026-11-03',
      titulo: 'Prazos de entrega da Secretaria',
      texto: 'Informativo da Secretaria Acadêmica: declarações em até 3 dias e históricos em até 7 dias. Os prazos estão na página da Secretaria e no gerador de requerimentos.',
      link: 'secretaria.html#prazos-entrega',
      textoLink: 'ver os prazos'
    },
    {
      data: '2026-11-03',
      titulo: 'UEMG + Permanência 2026',
      texto: 'Página da ação que paga R$ 500,00 a quem já teve PEAES deferido: quem pode, qual modalidade você recebe (com um teste de dois cliques), passo a passo da adesão até 11/11, cronograma e edital.',
      link: 'permanencia.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-10-27',
      titulo: 'Estágio Institucional na UEMG',
      texto: 'Página do Estágio Institucional 2027: quem pode, passo a passo, a prova escrita, o cronograma e o edital para baixar.',
      link: 'estagio-inclua.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-10-27',
      titulo: 'Menu: a seção aberta fica ao lado do Início',
      texto: 'Ao entrar em uma página, o grupo dela no menu do topo passa a aparecer logo depois de "Início", sem precisar rolar a faixa.'
    },
    {
      data: '2026-10-27',
      titulo: 'Matriz curricular: marcar várias de uma vez',
      texto: 'Marque de uma vez tudo do 1º período até onde você já chegou, ou um período inteiro com um toque. Depois é só desmarcar o que ficou para trás.',
      link: 'matriz.html',
      textoLink: 'abrir a matriz'
    },
    {
      data: '2026-10-27',
      titulo: 'PEAES Veteranos 2027: página completa',
      texto: 'Quem pode, os 10 auxílios e as vagas de Guanhães, passo a passo da inscrição, checklist dos documentos, modelos de declaração e o edital para baixar.',
      link: 'peaes.html',
      textoLink: 'ver a página'
    },
    {
      data: '2026-10-23',
      titulo: '28º Seminário: atividades prorrogadas até 29/10',
      texto: 'O prazo de inscrição nas atividades integradoras do Seminário foi prorrogado até 29 de outubro. Não esqueça também a inscrição como ouvinte, até 10/11.',
      link: 'seminario.html',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-10-22',
      titulo: 'Somador confere o teto de cada atividade',
      texto: 'Escolha a modalidade do PPC e o semestre: o somador avisa quando uma atividade passa do teto ou do limite por semestre, e mostra só as horas que contam.',
      link: 'atividades.html',
      textoLink: 'conferir as minhas horas'
    },
    {
      data: '2026-10-22',
      titulo: 'Todas as novidades numa página',
      texto: 'O que entrou no site desde agosto, mês a mês.',
      link: 'novidades.html',
      textoLink: 'ver as novidades'
    },
    {
      data: '2026-10-22',
      titulo: 'Mapa do curso e checklist da formatura',
      texto: 'Veja, período a período, quando entram o estágio, o TCC e o ENADE, e marque o que já está em dia para colar grau.',
      link: 'formatura.html',
      textoLink: 'abrir o checklist'
    },
    {
      data: '2026-10-22',
      titulo: 'Guias em papel e imagens para os Stories',
      texto: 'Os guias do e-mail, do Moodle e do Lyceum viram uma apostila A4 com o botão "Versão para imprimir". E todo "Compartilhar" no Instagram agora manda uma imagem pronta para os Stories.',
      link: 'email.html',
      textoLink: 'ver o guia do e-mail'
    },
    {
      data: '2026-10-22',
      titulo: 'Como chegar à Unidade',
      texto: 'Toque no mapa e o GPS do celular abre com a rota até a UEMG Guanhães, na BR-259.',
      link: 'mapa.html#como-chegar',
      textoLink: 'ver o mapa'
    },
    {
      data: '2026-10-22',
      titulo: 'Compartilhar no WhatsApp ou no Instagram',
      texto: 'O botão "Compartilhar" agora abre as duas opções. No Instagram, quando há imagem pronta, ela vai direto para os Stories.',
      link: 'mostra-profissoes.html',
      textoLink: 'experimentar'
    },
    {
      data: '2026-10-21',
      titulo: 'Glossário e perguntas frequentes',
      texto: 'O que é crédito, ementa, trancamento? E quanto preciso para passar? Duas páginas novas respondem em poucas linhas.',
      link: 'perguntas-frequentes.html',
      textoLink: 'ver as perguntas'
    },
    {
      data: '2026-10-21',
      titulo: 'Ouça qualquer página do site',
      texto: 'Na engrenagem ao lado da busca, o botão "Ouvir esta página" lê o conteúdo em voz alta, com a voz do próprio celular.',
      link: 'sobre.html',
      textoLink: 'saber mais'
    },
    {
      data: '2026-10-21',
      titulo: 'Calculadora do exame especial',
      texto: 'Coloque a nota final e a presença e veja se você está aprovado, se vai para o exame especial (14 a 17/12) ou o que fazer.',
      link: 'calculadora.html#exame-especial',
      textoLink: 'fazer a conta'
    },
    {
      data: '2026-10-21',
      titulo: '1ª Mostra de Profissões ganhou página própria',
      texto: 'Tudo sobre a Mostra de 13/11 e as oito frentes em que os voluntários podem ajudar: recepção, oficinas, stands, tour pela universidade e mais.',
      link: 'mostra-profissoes.html',
      textoLink: 'ver a página da Mostra'
    },
    {
      data: '2026-10-21',
      titulo: 'Página do Diretório Acadêmico',
      texto: 'O DA Sapientia et Justitia ganhou página própria, com a identidade dele: convocação da Assembleia Geral de 28/10, às 19h, no Auditório, e a proposta do Estatuto para ler e baixar.',
      link: 'diretorio-academico.html',
      textoLink: 'ver a página do DA'
    },
    {
      data: '2026-10-21',
      titulo: 'Calendário atualizado até dezembro',
      texto: 'Entraram as suspensões de aula de 23 e 26/10, o feriado municipal de 25/10, a Semana de Pesquisa e Extensão (09 a 13/11) e as datas do TCC e das provas finais de Direito.',
      link: 'calendario.html',
      textoLink: 'ver o calendário'
    },
    {
      data: '2026-10-21',
      titulo: '28º Seminário: atividades só até 23/10',
      texto: 'A inscrição nas atividades da programação de Guanhães vai até 23 de outubro, pelo formulário da Unidade. Escolha as que mais combinam com você e não esqueça a inscrição como ouvinte.',
      link: 'seminario.html',
      textoLink: 'abrir o formulário'
    },
    {
      data: '2026-10-21',
      titulo: '28º Seminário: logos e modelos de apresentação',
      texto: 'Quem vai apresentar trabalho já encontra o pacote de logotipos de 2026 e os modelos oficiais de apresentação oral e de banner.',
      link: 'seminario.html',
      textoLink: 'ver onde baixar'
    },
    {
      data: '2026-10-21',
      titulo: '1ª Mostra de Profissões: o DA procura voluntários',
      texto: 'A Mostra apresenta os cursos de Direito e Engenharia Civil na sexta, 13 de novembro, a partir das 13h, na Unidade. A inscrição de voluntários é pelo formulário do Diretório Acadêmico.',
      link: 'mostra-profissoes.html',
      textoLink: 'ver e se inscrever'
    },
    {
      data: '2026-10-09',
      titulo: 'Atividades complementares: salve a sua lista e monte o requerimento',
      texto: 'O somador agora baixa a sua lista em arquivo, para não perder ao trocar de celular, e no curso de Direito monta o requerimento para a Coordenação já com as atividades e as horas.',
      link: 'atividades.html',
      textoLink: 'abrir o somador'
    },
    {
      data: '2026-10-09',
      titulo: 'O que já aconteceu',
      texto: 'Os editais e eventos que já terminaram saem da página inicial, mas ficam registrados numa página própria. Nos eventos, o botão "Adicionar à agenda" salva a data no celular com lembrete.',
      link: 'eventos-passados.html',
      textoLink: 'ver o arquivo'
    },
    {
      data: '2026-10-07',
      titulo: 'Assembleia Geral do Diretório Acadêmico',
      texto: 'Todos os estudantes estão convocados para discutir e votar o Estatuto Social do DA Sapientia et Justitia. Sexta, 9 de outubro, às 19h, na Unidade.',
      link: 'da-estatuto.html',
      textoLink: 'ver o resultado'
    },
    {
      data: '2026-10-06',
      titulo: 'Audiência Pública sobre o Plano Diretor',
      texto: 'O Diretório Acadêmico levará 15 alunos, com participação certificada. Segunda, 19 de outubro, às 14h, no Salão do Tribunal do Júri do Fórum de Guanhães.',
      link: 'diretorio-academico.html',
      textoLink: 'ver a página do DA'
    },
    {
      data: '2026-09-30',
      titulo: 'ENADE 2026: Engenharia Civil',
      texto: 'Formandos precisam do Questionário do Estudante e da prova, em 29 de novembro, para colar grau. Ingressantes preenchem o questionário de 01/10 a 18/12.',
      link: 'enade.html',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-09-30',
      titulo: 'Yoga na ESMU: inscrições abertas',
      texto: 'Na Escola de Música da UEMG (ESMU), às quintas, das 11h20 às 12h10, com a professora Sônia Assis, a partir de outubro. Uma ação em parceria com o NAE-ESMU, para discentes, docentes, técnicos e servidores.',
      link: 'apoio.html#yoga-esmu',
      textoLink: 'ver e se inscrever'
    },
    {
      data: '2026-09-26',
      titulo: 'Acompanhe o projeto de extensão Conexão Universitária',
      texto: 'Página nova com as etapas do projeto. A Fase 1 é este site, no ar desde 20 de agosto. A Fase 2, também em andamento, é a parceria com a Secretaria Municipal de Educação sobre TEA e neurodivergências.',
      link: 'status-projeto.html',
      textoLink: 'ver o status'
    },
    {
      data: '2026-09-26',
      titulo: 'Wi-Fi da Unidade de volta, com nova senha',
      texto: 'São três redes, uma perto da cantina, outra do auditório e outra das salas do fundo, todas com a mesma senha. O laboratório de informática também está liberado.',
      link: 'wifi.html',
      textoLink: 'ver as redes'
    },
    {
      data: '2026-09-24',
      titulo: 'PILA 2027-1: intercâmbio com inscrição até 1º de outubro',
      texto: 'Um semestre em universidade da Argentina, Colômbia, México ou Paraguai, com alojamento e alimentação. Há vagas para Direito e Engenharia Civil. Veja os requisitos e os documentos que precisam de assinatura.',
      link: 'pila.html',
      textoLink: 'ver vagas e documentos'
    },
    {
      data: '2026-09-21',
      titulo: 'Achar professor ficou mais fácil',
      texto: 'Nos horários, basta começar a digitar o nome do professor: o site sugere na hora, sem acento e sem precisar do nome inteiro, e acende as aulas dele na grade. A busca do topo também encontra professores agora.',
      link: 'horarios.html',
      textoLink: 'experimentar'
    },
    {
      data: '2026-09-21',
      titulo: 'Bolsa PROPCTs: cadastro aberto até 5 de outubro',
      texto: 'Estudantes de povos e comunidades tradicionais podem receber R$ 1.400 por mês. A Unidade Guanhães está no edital. Atenção à conta: precisa ser corrente e no seu nome.',
      link: 'propcts.html',
      textoLink: 'ver quem pode'
    },
    {
      data: '2026-09-21',
      titulo: 'V Conecta Mente: Procrastinação Acadêmica',
      texto: 'Webinário sobre saúde mental e cuidado acadêmico, com a psicóloga Giselli Oliveira. Sexta, 6 de novembro, das 17h às 18h30, ao vivo pela TV UEMG.',
      link: 'apoio.html#conecta-mente',
      textoLink: 'ver e se inscrever'
    },
    {
      data: '2026-09-15',
      titulo: 'Seminário: prazo do resumo prorrogado até 21 de setembro',
      texto: 'A Comissão Central do 28º Seminário de Pesquisa e Extensão prorrogou a submissão de trabalhos, que terminaria hoje, para 21 de setembro. Os outros prazos seguem iguais. Lembre do Currículo Lattes.',
      link: 'seminario.html',
      textoLink: 'ver os prazos'
    },
    {
      data: '2026-09-11',
      titulo: 'Vai submeter resumo no Seminário? Faça o Lattes hoje',
      texto: 'A submissão exige Currículo Lattes, e ele pode levar até 24 horas para ser gerado. Mesmo com o prazo prorrogado para 21 de setembro, quem deixar para a véspera perde a apresentação.',
      link: 'seminario.html',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-09-09',
      titulo: 'Inscrições abertas: 28º Seminário de Pesquisa e Extensão',
      texto: 'A programação em Guanhães é de 09 a 13 de novembro. São quatro prazos diferentes, e o mais curto, o da submissão de resumo, foi prorrogado para 21 de setembro. Atenção à ordem: todos precisam se inscrever como ouvinte, inclusive quem vai apresentar trabalho.',
      link: 'seminario.html',
      textoLink: 'ver todos os prazos'
    },
    {
      data: '2026-08-13',
      titulo: 'A senha do primeiro acesso ao e-mail',
      texto: 'Quem nunca entrou no e-mail institucional agora encontra no site como a senha inicial é montada, com exemplo, e o aviso de que os pedaços vão colados, sem o sinal de mais.',
      link: 'email.html#primeira-senha',
      textoLink: 'ver como montar'
    },
    {
      data: '2026-08-13',
      titulo: 'Declaração de uso de IA nos trabalhos',
      texto: 'Uma resolução nova exige declarar se e como você usou Inteligência Artificial no trabalho entregue. O modelo oficial está no site, pronto para imprimir ou copiar.',
      link: 'declaracao-ia.html',
      textoLink: 'ver o modelo'
    },
    {
      data: '2026-08-13',
      titulo: 'Guia de bolso para imprimir',
      texto: 'Uma folha A4 com dois guias iguais, para cortar ao meio e levar no bolso: contatos, padrão do e-mail e do Lyceum, regra de aprovação e os prazos do semestre, sempre atualizados na hora de imprimir.',
      link: 'guia.html',
      textoLink: 'abrir o guia'
    },
    {
      data: '2026-08-13',
      titulo: 'A busca perdoa erro de digitação',
      texto: 'Digitou "matrcula" ou "psicolgico"? A busca entende e mostra o resultado certo. Ela também passou a procurar nas datas do calendário e nos avisos do NAE.',
      link: 'index.html',
      textoLink: 'experimentar'
    },
    {
      data: '2026-08-13',
      titulo: 'A busca agora procura dentro das ementas',
      texto: 'Digite um assunto, como "ressalto hidráulico" ou "herança digital", e a busca mostra em quais disciplinas ele aparece. Clicando, a matriz abre já na disciplina certa.',
      link: 'matriz.html',
      textoLink: 'abrir a matriz'
    },
    {
      data: '2026-08-13',
      titulo: 'Aviso no celular três dias antes do prazo',
      texto: 'Na página do calendário dá para ligar um aviso que aparece quando falta pouco para matrícula, trancamento ou exame especial. Sem propaganda, só prazo.',
      link: 'calendario.html',
      textoLink: 'ligar os avisos'
    },
    {
      data: '2026-08-13',
      titulo: 'Não recebi o auxílio. E agora?',
      texto: 'Página nova sobre auxílios, INCLUA, monitoria e estágio na UEMG, com o passo a passo de quando o pagamento não cai: o que conferir no edital, para quem escrever e o que informar no e-mail.',
      link: 'auxilios.html#nao-recebi',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-08-13',
      titulo: 'Quem procurar para cada assunto',
      texto: 'Um roteiro de para quem escrever conforme o problema. Acesso ao AVA Moodle vai para a Coordenadoria de EaD, sempre com cópia para o NAE, que assim acompanha o seu caso de perto.',
      link: 'contato.html#quem-procurar',
      textoLink: 'ver o roteiro'
    },
    {
      data: '2026-08-12',
      titulo: 'Atividades complementares: a partir de quando cada uma conta',
      texto: 'O Colegiado aprovou a regulamentação aditiva do Quadro 02. A regra é que só conta o que tem data posterior à sua matrícula no curso de Direito. A tabela agora mostra isso modalidade por modalidade, com as exceções.',
      link: 'atividades.html',
      textoLink: 'ver a tabela'
    },
    {
      data: '2026-08-12',
      titulo: 'Períodos que abrem ao clicar, na matriz',
      texto: 'Cada período virou uma caixa que abre e fecha, mostrando quantas disciplinas tem e quantas você já cursou. Fica bem mais fácil achar o seu.',
      link: 'matriz.html',
      textoLink: 'ver a matriz'
    },
    {
      data: '2026-08-12',
      titulo: 'Editais e bolsas no menu',
      texto: 'A página de editais entrou no ar: assistência estudantil, monitoria, extensão e pesquisa, sempre com o prazo em destaque e o link oficial.',
      link: 'editais.html',
      textoLink: 'ver os editais'
    },
    {
      data: '2026-08-12',
      titulo: 'Ementa e bibliografia de todas as disciplinas',
      texto: 'Em cada disciplina da matriz, um link abre o que ela cobre e a lista de livros do PPC. São 190 disciplinas e mais de 1.500 referências, incluindo todas as optativas.',
      link: 'matriz.html',
      textoLink: 'abrir a matriz'
    },
    {
      data: '2026-08-12',
      titulo: 'Perfil do egresso e onde se trabalha',
      texto: 'O que se espera de quem se forma em cada curso e os campos de atuação da profissão, direto do PPC.',
      link: 'curso.html',
      textoLink: 'ver no meu curso'
    },
    {
      data: '2026-08-07',
      titulo: 'Gerador de requerimentos para a secretaria',
      texto: 'Aproveitamento de estudos, trancamento e adaptação curricular: o site monta o pedido com a resolução certa, pronto para imprimir e entregar.',
      link: 'requerimentos.html',
      textoLink: 'montar o meu requerimento'
    },
    {
      data: '2026-08-07',
      titulo: 'Menu novo e cada ferramenta na sua página',
      texto: 'O topo do site foi reorganizado em oito seções, e a calculadora, o cronômetro e o planner ganharam páginas próprias.',
      link: 'calculadora.html',
      textoLink: 'ver as ferramentas'
    },
    {
      data: '2026-08-07',
      titulo: 'AVA Moodle e Lyceum, cada um na sua página',
      texto: 'O passo a passo de cada sistema ficou separado, e o aplicativo UEMG+ Estudante agora fica junto do Lyceum.',
      link: 'sistemas.html',
      textoLink: 'ver os sistemas'
    },
    {
      data: '2026-08-07',
      titulo: 'Meu curso: o que o PPC exige de você',
      texto: 'Matriz curricular com pré-requisitos, contador de atividades complementares, estágio, TCC e as regras da secretaria, incluindo o exame especial de 40 a 59 pontos.',
      link: 'curso.html',
      textoLink: 'ver o meu curso'
    },
    {
      data: '2026-08-06',
      titulo: 'Busca que funciona no teclado',
      texto: 'A tecla / abre a busca, as setas percorrem os resultados e quem usa leitor de tela ouve quantos foram encontrados.',
      link: 'index.html',
      textoLink: 'experimentar a busca'
    },
    {
      data: '2026-08-06',
      titulo: 'Planner, cronômetro e mural de avisos',
      texto: 'Folha do semestre para imprimir, blocos de estudo cronometrados e o histórico de todos os comunicados do NAE.',
      link: 'calculadora.html',
      textoLink: 'ver as ferramentas'
    },
    {
      data: '2026-08-06',
      titulo: 'Alto contraste para quem precisa',
      texto: 'Ao lado do A+ no topo, um botão deixa o site com cores bem mais fortes, sem sair do modo claro.',
      link: 'privacidade.html',
      textoLink: 'ver também a privacidade'
    },
    {
      data: '2026-08-06',
      titulo: 'Página de apoio psicológico',
      texto: 'CAPS gratuito em Guanhães, plataformas com preço social e o CVV 188, tudo reunido em um lugar só.',
      link: 'apoio.html',
      textoLink: 'conhecer a página'
    },
    {
      data: '2026-08-06',
      titulo: 'Busca em todo o site',
      texto: 'Toque na lupa no topo de qualquer página e digite o que procura. No computador, a tecla de barra também abre a busca.',
      link: 'index.html',
      textoLink: 'experimentar'
    },
    {
      data: '2026-08-06',
      titulo: 'Calculadora de média e faltas',
      texto: 'Descubra quantos pontos ainda precisa para os 60 e quantas faltas cabem sem reprovar. Agora em uma aba própria.',
      link: 'calculadora.html',
      textoLink: 'usar a calculadora'
    },
    {
      data: '2026-08-06',
      titulo: 'Sistemas acadêmicos no site',
      texto: 'AVA Moodle, Lyceum e o aplicativo UEMG+ Estudante, com o passo a passo do primeiro acesso e da recuperação de senha.',
      link: 'sistemas.html',
      textoLink: 'ver o passo a passo'
    },
    {
      data: '2026-08-05',
      titulo: 'Calendário acadêmico 2026',
      texto: 'Todas as datas do ano: início e fim de semestre, matrículas, trancamento, exames, feriados e recessos.',
      link: 'calendario.html',
      textoLink: 'abrir o calendário'
    },
    {
      data: '2026-08-05',
      titulo: 'A sua aula de hoje na tela inicial',
      texto: 'Escolha a sua turma uma vez e o site passa a mostrar a aula em andamento, o horário e a sala.',
      link: 'horarios.html',
      textoLink: 'escolher a minha turma'
    },
    {
      data: '2026-08-05',
      titulo: 'O site funciona sem internet',
      texto: 'Depois da primeira visita, horários, calendário e mapa continuam disponíveis mesmo sem sinal. Dá para instalar no celular.',
      link: 'index.html',
      textoLink: 'como instalar'
    }
  ]
};
