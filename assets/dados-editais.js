/* ═══════════════════════════════════════════════════════
   DADOS · Editais e bolsas
   ───────────────────────────────────────────────────────
   A página editais.html é montada a partir desta lista.
   Enquanto a lista estiver vazia, a página mostra uma
   mensagem simpática de "nenhum edital aberto".

   Para publicar um edital, acrescente um item no TOPO:

   {
     titulo:   'Edital 01/2026 · Bolsa de Assistência Estudantil',
     resumo:   'Auxílio mensal para estudantes em vulnerabilidade. Uma ou duas linhas.',
     tipo:     'assistencia',            // assistencia | monitoria | extensao | pesquisa | outro
     abre:     '2026-09-01',             // quando as inscrições abrem (AAAA-MM-DD)
     encerra:  '2026-09-20',             // último dia de inscrição
     link:     'https://www.uemg.br/...' // página oficial do edital
   },

   publicado: dia em que o aviso entrou no site (AAAA-MM-DD). Nos 10 dias
             seguintes ele abre o painel da página inicial, na frente de
             todos; depois volta para o seu lugar pelo prazo. Ao publicar
             um aviso novo, preencha com a data de hoje.

   O selo (em breve, aberto, encerra em X dias, encerrado)
   é calculado sozinho a partir das datas. Editais encerrados
   continuam na página por 30 dias, depois somem.
   ═══════════════════════════════════════════════════════ */

window.DADOS_EDITAIS = {
  atualizadoEm: '2026-11-03',
  itens: [
    {
      titulo: 'Encontro Acadêmico do DA · partilha, integração e confraternização',
      org: 'da',
      resumo: 'O Diretório Acadêmico convida docentes, discentes e demais colaboradores da UEMG Guanhães para a confraternização de terça, 08/12, no horário do intervalo. Cada um traz uma coisa para compartilhar.',
      tipo: 'outro',
      abre: '2026-12-08',
      encerra: '2026-12-08',
      link: 'diretorio-academico.html#encontro',
      publicado: '2026-12-08',
      naLista: false,

      destaque: {
        tema: 'da',
        imagem: 'assets/da/encontro-academico-560.webp',
        imagemAlt: 'Cartaz do Encontro Acadêmico do DA: 08/12, terça-feira, no intervalo. Cada um traz uma coisa para compartilhar.',
        fixoPosicao: 'center 22%',
        eyebrow: 'Diretório Acadêmico · convite a toda a Unidade',
        titulo: 'Encontro Acadêmico: é hoje, no intervalo',
        texto: 'Partilha, integração e confraternização com <b>docentes, discentes e demais colaboradores</b>. <b>Cada um traz uma coisa para compartilhar:</b> salgado, doce, bebida, petisco ou o que puder.',
        fixoTexto: 'Confraternização do DA no intervalo. Cada um traz algo para compartilhar.',
        numeros: [
          { n: '08/12', r: 'terça-feira' },
          { n: 'Intervalo', r: 'horário' },
          { n: 'Todos', r: 'docentes, discentes e colaboradores' }
        ],
        rotuloPrazo: 'para o Encontro',
        textoUltimoDia: 'É hoje, no horário do intervalo',
        acao: 'Ver o convite',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AEncontro%20Acad%C3%AAmico%20%C2%B7%20Partilha%2C%20Integra%C3%A7%C3%A3o%20e%20Confraterniza%C3%A7%C3%A3o%2A%0AO%20Diret%C3%B3rio%20Acad%C3%AAmico%20convida%20docentes%2C%20discentes%20e%20demais%20colaboradores%20da%20UEMG%20Guanh%C3%A3es%20para%20um%20momento%20de%20partilha%20e%20integra%C3%A7%C3%A3o.%0A%0A%E2%80%A2%20Ter%C3%A7a%2C%2008%2F12%2C%20no%20hor%C3%A1rio%20do%20intervalo%0A%E2%80%A2%20Cada%20um%20traz%20uma%20coisa%20para%20compartilhar%3A%20salgado%2C%20doce%2C%20bebida%2C%20petisco%20ou%20o%20que%20puder%0A%0A%2AVeja%20o%20convite%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fdiretorio-academico.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dencontro%23encontro'
      }
    },
    {
      titulo: 'Estágio no MPMG · Promotoria de Justiça de Virginópolis',
      resumo: 'Edital nº 1635/2026: 1 vaga e cadastro de reserva para estudantes de Direito a partir do 5º período. Bolsa de R$ 1.250,00 + R$ 18,00 por dia presencial, 30 h semanais, presencial ou remoto. Inscrições pelo formulário do MPMG até 08/12; prova em 11/12, às 14h, no Fórum de Virginópolis.',
      tipo: 'outro',
      abre: '2026-11-26',
      encerra: '2026-12-08',
      link: 'estagio-mpmg-virginopolis.html',
      publicado: '2026-12-03',
      marcos: [
        { data: '2026-12-08', rotulo: 'para o fim das inscrições', hoje: 'Último dia de inscrição' }
      ],

      destaque: {
        tema: 'mpmg',
        imagem: 'assets/mpmg/cartao-mpmg.webp',
        imagemAlt: 'MPMG, Ministério Público do Estado de Minas Gerais',
        fixoPosicao: 'center center',
        eyebrow: 'Ministério Público de MG · Edital nº 1635/2026',
        titulo: 'Estágio no MPMG em Virginópolis, a partir do 5º período',
        texto: 'Bolsa de <b>R$ 1.250</b> mais transporte, 30 horas por semana, <b>presencial ou remoto</b>. Inscrições pelo formulário do MPMG <b>até 08/12</b> e prova em <b>11/12, às 14h</b>, no Fórum de Virginópolis.',
        fixoTexto: 'Direito a partir do 5º período: bolsa de R$ 1.250, inscrições até 08/12 e prova em 11/12.',
        numeros: [
          { n: 'R$ 1.250', r: 'de bolsa por mês' },
          { n: '08/12', r: 'fim das inscrições' },
          { n: '11/12', r: 'prova, às 14h' }
        ],
        rotuloPrazo: 'para o fim das inscrições',
        textoUltimoDia: 'Último dia de inscrição',
        textoLonge: 'Inscrições até 08/12',
        acao: 'Ver quem pode e como se inscrever',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AEst%C3%A1gio%20no%20MPMG%20%C2%B7%20Promotoria%20de%20Virgin%C3%B3polis%2A%0AO%20Minist%C3%A9rio%20P%C3%BAblico%20de%20Minas%20Gerais%20abriu%20sele%C3%A7%C3%A3o%20de%20estagi%C3%A1rios%20de%20Direito%20%28Edital%20n%C2%BA%201635%2F2026%29%3A%201%20vaga%20e%20cadastro%20de%20reserva.%0A%0A%E2%80%A2%20A%20partir%20do%205%C2%BA%20per%C3%ADodo%0A%E2%80%A2%20Bolsa%20de%20R%24%201.250%20%2B%20R%24%2018%20por%20dia%20de%20transporte%0A%E2%80%A2%2030%20horas%20por%20semana%2C%20presencial%20ou%20remoto%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20at%C3%A9%2008%2F12%2C%20pelo%20formul%C3%A1rio%20do%20MPMG%0A%E2%80%A2%20Prova%20em%2011%2F12%2C%20%C3%A0s%2014h%2C%20no%20F%C3%B3rum%20de%20Virgin%C3%B3polis%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Festagio-mpmg-virginopolis.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Destagio-mpmg-virginopolis'
      }
    },
    {
      titulo: '28º Seminário de Pesquisa e Extensão · certificado da palestra de abertura',
      logo: 'assets/seminario/logo.webp',
      resumo: 'A ETOS disponibilizou o certificado de participação na palestra de abertura do 28º Seminário numa pasta do Google Drive. Baixe o seu até 27/02/2027: depois disso, o link sai do ar.',
      tipo: 'pesquisa',
      abre: '2026-11-27',
      encerra: '2027-02-27',
      link: 'seminario.html#certificado',
      publicado: '2026-11-27',
      naLista: false,

      destaque: {
        tema: 'roxo',
        imagem: 'assets/seminario/logo-branca-arabesco.webp',
        imagemCelular: 'assets/seminario/logo-branca.webp',
        imagemLogo: true,
        imagemAlt: 'Logo do 28º Seminário de Pesquisa e Extensão: Universidade do futuro e o futuro da Universidade, alicerces e perspectivas',
        eyebrow: '28º Seminário de Pesquisa e Extensão',
        titulo: 'Saiu o certificado da palestra de abertura',
        texto: 'Procure o arquivo com o seu nome na pasta dos certificados e baixe o seu. <b>O link fica no ar até 27/02/2027.</b> Para quem é de Direito, vale como atividade complementar.',
        fixoTexto: 'Baixe o certificado da palestra de abertura do Seminário até 27/02/2027.',
        numeros: [
          { n: '27/02', r: 'último dia para baixar' },
          { n: '1 arquivo', r: 'com o seu nome' }
        ],
        rotuloPrazo: 'para baixar o certificado',
        textoUltimoDia: 'Último dia para baixar o certificado',
        textoLonge: 'Baixe até 27/02/2027',
        acao: 'Ver como baixar',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2A28%C2%BA%20Semin%C3%A1rio%20de%20Pesquisa%20e%20Extens%C3%A3o%20%C2%B7%20certificados%2A%0ASaiu%20o%20certificado%20de%20participa%C3%A7%C3%A3o%20na%20palestra%20de%20abertura%20do%2028%C2%BA%20Semin%C3%A1rio%20da%20UEMG.%20Baixe%20o%20seu%20at%C3%A9%2027%2F02%2F2027%3A%20depois%20disso%2C%20o%20link%20sai%20do%20ar.%0A%0A%2AComo%20baixar%2C%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fseminario.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dcertificado-seminario%23certificado'
      }
    },
    {
      titulo: '1º Fórum Municipal de Letramento Racial',
      resumo: 'Convite da Prefeitura de Guanhães: sexta, 27/11, das 13h às 17h, na Câmara Municipal. Palestra com a Profa. Dra. Adna Cândido de Paula (UFVJM) e oficina sobre situações de racismo no atendimento e nos serviços públicos.',
      tipo: 'outro',
      abre: '2026-11-26',
      encerra: '2026-11-27',
      link: 'letramento-racial.html',
      publicado: '2026-11-26',
      /* convite, nao edital: so nos paineis; no dia do evento desce para os cartoes fixos */
      naLista: false,

      destaque: {
        tema: 'letramento',
        imagem: 'assets/eventos/letramento-racial-programacao-560.webp',
        imagemAlt: 'Cartaz do 1º Fórum Municipal de Letramento Racial: programação de 27 de novembro, das 13h às 17h, na Câmara Municipal.',
        fixoPosicao: 'center 12%',
        eyebrow: 'Prefeitura de Guanhães · convite aos estudantes',
        titulo: '1º Fórum Municipal de Letramento Racial',
        texto: 'Palestra com a <b>Profa. Dra. Adna Cândido de Paula</b> (UFVJM) e oficina sobre situações de racismo no atendimento e nos serviços públicos. <b>Sexta, 27/11, das 13h às 17h</b>, na Câmara Municipal.',
        fixoTexto: 'Palestra e oficina sobre racismo e serviços públicos, na Câmara Municipal de Guanhães.',
        numeros: [
          { n: '27/11', r: 'sexta-feira' },
          { n: '13h às 17h', r: 'palestra e oficina' },
          { n: 'Câmara', r: 'Municipal de Guanhães' }
        ],
        rotuloPrazo: 'para o Fórum',
        textoUltimoDia: 'É hoje, das 13h às 17h',
        textoLonge: 'Sexta, 27/11, das 13h às 17h',
        acao: 'Ver a programação',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2A1%C2%BA%20F%C3%B3rum%20Municipal%20de%20Letramento%20Racial%20%C2%B7%20Guanh%C3%A3es%2A%0AA%20Prefeitura%20de%20Guanh%C3%A3es%20convida%20para%20uma%20tarde%20de%20palestra%20e%20oficina%20sobre%20racismo%2C%20pol%C3%ADticas%20p%C3%BAblicas%20e%20atendimento%20nos%20servi%C3%A7os%20p%C3%BAblicos.%0A%0A%E2%80%A2%20Sexta%2C%2027%2F11%2C%20das%2013h%20%C3%A0s%2017h%0A%E2%80%A2%20C%C3%A2mara%20Municipal%20de%20Guanh%C3%A3es%0A%E2%80%A2%20Palestra%20com%20a%20Profa.%20Dra.%20Adna%20C%C3%A2ndido%20de%20Paula%20%28UFVJM%29%0A%E2%80%A2%20Oficina%20pr%C3%A1tica%20sobre%20situa%C3%A7%C3%B5es%20de%20racismo%20no%20atendimento%0A%0A%2APrograma%C3%A7%C3%A3o%20completa%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fletramento-racial.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dletramento-racial'
      }
    },
    {
      titulo: 'Trabalhe no Vestibular UEMG 2027 · atendente presencial',
      resumo: 'A MSCONCURSOS seleciona estudantes da UEMG, maiores de 18 anos, para atender candidatos durante as inscrições do vestibular (04 a 29/12): R$ 700 líquidos. Inscrições de 26 a 30/11, pelo cadastro de colaboradores, com o comprovante de matrícula; escolha por sorteio.',
      tipo: 'outro',
      abre: '2026-11-26',
      encerra: '2026-11-30',
      link: 'vestibular-colaborador.html#atendente',
      publicado: '2026-11-26',
      grupo: 'vestibular-colaborador',
      naLista: true,

      destaque: {
        tema: 'vestibular',
        imagem: 'assets/eventos/vestibular-colaborador-560.webp',
        imagemAlt: 'Arte do NAE: Trabalhe no Vestibular. Atendente, R$ 700 líquidos; fiscal, R$ 100 líquidos. Para estudantes da UEMG maiores de 18 anos.',
        fixoPosicao: 'center 62%',
        eyebrow: 'Vestibular UEMG 2027 · para estudantes da UEMG',
        titulo: 'Trabalhe no Vestibular: atendente, R$ 700',
        texto: 'Estudante da UEMG, maior de 18 anos: atenda os candidatos do vestibular de <b>04 a 29/12</b>, 4 horas por dia. <b>Inscrições até 30/11</b>, com o comprovante de matrícula. Para fiscal no dia da prova, inscrições de 03/12 a 03/01.',
        fixoTexto: 'Atendente do vestibular: R$ 700 líquidos. Inscrições até 30/11, para estudantes da UEMG.',
        numeros: [
          { n: 'R$ 700', r: 'atendente, líquidos' },
          { n: '30/11', r: 'fim das inscrições' },
          { n: '01/12', r: 'treinamento virtual' }
        ],
        rotuloPrazo: 'para a inscrição de atendente',
        textoUltimoDia: 'Último dia para se inscrever como atendente',
        textoLonge: 'Inscrições de atendente até 30/11',
        acao: 'Ver quem pode e como se inscrever',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2ATrabalhe%20no%20Vestibular%20UEMG%202027%20%C2%B7%20para%20estudantes%20da%20UEMG%2A%0AA%20MSCONCURSOS%20abriu%20sele%C3%A7%C3%A3o%20de%20estudantes%20da%20UEMG%2C%20maiores%20de%2018%20anos%2C%20para%20trabalhar%20no%20vestibular%2C%20com%20escolha%20por%20sorteio%20eletr%C3%B4nico%3A%0A%0A%E2%80%A2%20Atendente%20presencial%3A%20R%24%20700%20l%C3%ADquidos%2C%20inscri%C3%A7%C3%B5es%20de%2026%20a%2030%2F11%2C%20atendimento%20de%2004%20a%2029%2F12%0A%E2%80%A2%20Fiscal%20no%20dia%20da%20prova%20%2817%2F01%2F2027%29%3A%20R%24%20100%20l%C3%ADquidos%2C%20inscri%C3%A7%C3%B5es%20de%2003%2F12%20a%2003%2F01%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fvestibular-colaborador.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dvestibular-colaborador'
      }
    },
    {
      titulo: 'Trabalhe no Vestibular UEMG 2027 · fiscal de prova',
      resumo: 'A MSCONCURSOS seleciona estudantes da UEMG, maiores de 18 anos, para fiscalizar a prova do vestibular em 17/01/2027: R$ 100 líquidos. Inscrições de 03/12 a 03/01, pelo cadastro de colaboradores, com o comprovante de matrícula; escolha por sorteio.',
      tipo: 'outro',
      abre: '2026-12-03',
      encerra: '2027-01-03',
      link: 'vestibular-colaborador.html#fiscal',
      publicado: '2026-11-26',
      grupo: 'vestibular-colaborador',
      naLista: true,

      destaque: {
        tema: 'vestibular',
        imagem: 'assets/eventos/vestibular-colaborador-560.webp',
        imagemAlt: 'Arte do NAE: Trabalhe no Vestibular. Atendente, R$ 700 líquidos; fiscal, R$ 100 líquidos. Para estudantes da UEMG maiores de 18 anos.',
        fixoPosicao: 'center 62%',
        eyebrow: 'Vestibular UEMG 2027 · para estudantes da UEMG',
        titulo: 'Trabalhe no Vestibular: fiscal, R$ 100',
        texto: 'Estudante da UEMG, maior de 18 anos: seja fiscal da prova do vestibular em <b>17/01/2027</b>, turno de até 8 horas. <b>Inscrições até 03/01</b>, com o comprovante de matrícula.',
        fixoTexto: 'Fiscal da prova do vestibular (17/01): R$ 100 líquidos. Inscrições até 03/01.',
        numeros: [
          { n: 'R$ 100', r: 'fiscal, líquidos' },
          { n: '03/01', r: 'fim das inscrições' },
          { n: '17/01', r: 'dia da prova' }
        ],
        rotuloPrazo: 'para a inscrição de fiscal',
        textoUltimoDia: 'Último dia para se inscrever como fiscal',
        textoLonge: 'Inscrições de fiscal até 03/01',
        acao: 'Ver quem pode e como se inscrever',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2ATrabalhe%20no%20Vestibular%20UEMG%202027%20%C2%B7%20para%20estudantes%20da%20UEMG%2A%0AA%20MSCONCURSOS%20abriu%20sele%C3%A7%C3%A3o%20de%20estudantes%20da%20UEMG%2C%20maiores%20de%2018%20anos%2C%20para%20trabalhar%20no%20vestibular%2C%20com%20escolha%20por%20sorteio%20eletr%C3%B4nico%3A%0A%0A%E2%80%A2%20Atendente%20presencial%3A%20R%24%20700%20l%C3%ADquidos%2C%20inscri%C3%A7%C3%B5es%20de%2026%20a%2030%2F11%2C%20atendimento%20de%2004%20a%2029%2F12%0A%E2%80%A2%20Fiscal%20no%20dia%20da%20prova%20%2817%2F01%2F2027%29%3A%20R%24%20100%20l%C3%ADquidos%2C%20inscri%C3%A7%C3%B5es%20de%2003%2F12%20a%2003%2F01%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fvestibular-colaborador.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dvestibular-colaborador'
      }
    },
    {
      titulo: 'Prevenção à COVID-19 · comunicado do Diretório Acadêmico',
      /* sem org: 'da' de propósito: vai só para o painel da inicial do NAE; na página do DA o
         painel fica com o Natal logo abaixo do banner (pedido do coordenador em 25/11/2026) */
      resumo: 'Com o aumento dos casos na cidade e na região, o DA pede que quem tiver sintomas gripais não venha à Unidade e apresente o atestado, recomenda máscara em ambientes fechados e evitar aglomerações.',
      tipo: 'outro',
      abre: '2026-11-25',
      encerra: '2026-12-12',
      link: 'diretorio-academico.html#prevencao',
      publicado: '2026-11-25',
      fixo: false,
      naLista: false,

      destaque: {
        tema: 'da',
        imagem: 'assets/da/prevencao-covid-560.webp',
        imagemAlt: 'Arte do Diretório Acadêmico sobre a COVID-19: com sintoma gripal, não compareça à unidade e apresente o atestado; use máscara nas instalações; evite aglomerações na área de convivência.',
        fixoPosicao: 'center 40%',
        eyebrow: 'Comunicado · Diretório Acadêmico',
        titulo: 'COVID-19: medidas de prevenção na Unidade',
        texto: 'Diante do <b>aumento dos casos em Guanhães e na região</b>, o DA reforça: com sintomas gripais, fique em casa, procure atendimento e apresente o atestado.',
        numeros: [
          { n: 'Sintomas', r: 'não venha à Unidade' },
          { n: 'Máscara', r: 'em ambientes fechados' },
          { n: 'Mãos', r: 'sempre higienizadas' }
        ],
        semContagem: true,
        acao: 'Ver as medidas',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2APreven%C3%A7%C3%A3o%20%C3%A0%20COVID-19%20%C2%B7%20Diret%C3%B3rio%20Acad%C3%AAmico%20da%20UEMG%20Guanh%C3%A3es%2A%0ADiante%20do%20aumento%20dos%20casos%20na%20cidade%20e%20na%20regi%C3%A3o%2C%20o%20DA%20refor%C3%A7a%20as%20medidas%20de%20preven%C3%A7%C3%A3o%20na%20Unidade%3A%0A%0A%E2%80%A2%20Com%20sintomas%20gripais%20%28febre%2C%20tosse%2C%20coriza%2C%20dor%20de%20garganta%29%2C%20n%C3%A3o%20compare%C3%A7a%3A%20procure%20atendimento%20m%C3%A9dico%20e%20apresente%20o%20atestado%0A%E2%80%A2%20Use%20m%C3%A1scara%20nas%20depend%C3%AAncias%20da%20Universidade%2C%20principalmente%20em%20ambientes%20fechados%0A%E2%80%A2%20Evite%20aglomera%C3%A7%C3%B5es%20na%20%C3%A1rea%20de%20conviv%C3%AAncia%0A%E2%80%A2%20Mantenha%20as%20m%C3%A3os%20higienizadas%0A%0A%2AVeja%20o%20comunicado%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fdiretorio-academico.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dprevencao%23prevencao'
      }
    },
    {
      titulo: 'Tribunal do Júri · convite aos estudantes de Direito',
      resumo: 'A UEMG convida os estudantes de Direito a acompanhar as sessões do Tribunal do Júri em 18/11, 19/11 e 26/11, sempre às 9h. Cada sessão pode valer 2 horas de atividade complementar.',
      tipo: 'outro',
      abre: '2026-11-17',
      encerra: '2026-11-26',
      link: 'tribunal-do-juri.html',
      publicado: '2026-11-17',
      /* sessão de 26/11 já começou: saiu da inicial (pedido do coordenador em 26/11/2026) */
      naInicial: false,
      fixo: false,
      naLista: false,

      destaque: {
        tema: 'juri',
        imagem: 'assets/juri/convite-juri-480.webp',
        imagemAlt: 'Convite da UEMG aos estudantes de Direito: Tribunal do Júri, sessões em 18/11, 19/11 e 26/11, às 9h.',
        eyebrow: 'Convite aos estudantes de Direito da UEMG',
        titulo: 'Tribunal do Júri: três sessões, sempre às 9h',
        texto: 'Acompanhe de perto a prática jurídica. Cada sessão pode valer <b>2 horas de atividade complementar</b>, com a declaração de participação assinada.',
        numeros: [
          { n: '18/11', r: 'quarta, às 9h' },
          { n: '19/11', r: 'quinta, às 9h' },
          { n: '26/11', r: 'quinta, às 9h' }
        ],
        semContagem: true,
        acao: 'Ver as sessões e as horas',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2ATribunal%20do%20J%C3%BAri%20%C2%B7%20convite%20aos%20estudantes%20de%20Direito%20da%20UEMG%20Guanh%C3%A3es%2A%0AA%20UEMG%20convida%20todos%20os%20estudantes%20do%20curso%20de%20Direito%20a%20acompanhar%20as%20sess%C3%B5es%20do%20Tribunal%20do%20J%C3%BAri.%0A%0A%E2%80%A2%20Quarta%2C%2018%2F11%2C%20%C3%A0s%209h%0A%E2%80%A2%20Quinta%2C%2019%2F11%2C%20%C3%A0s%209h%0A%E2%80%A2%20Quinta%2C%2026%2F11%2C%20%C3%A0s%209h%0A%E2%80%A2%20Cada%20sess%C3%A3o%20pode%20valer%202%20horas%20de%20atividade%20complementar%2C%20com%20a%20declara%C3%A7%C3%A3o%20de%20participa%C3%A7%C3%A3o%0A%0A%2ASess%C3%B5es%20e%20como%20contar%20as%20horas%2C%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Ftribunal-do-juri.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dtribunal-do-juri'
      }
    },
    {
      titulo: 'Natal que nos Une · Projeto Natal Compartilhado do DA',
      org: 'da',
      resumo: 'O Diretório Acadêmico convida cada estudante a levar um enfeite ou uma decoração natalina para o espaço de convivência da Unidade, de 17/11 até 08/12. A confraternização do DA é em 08/12, no horário do intervalo.',
      tipo: 'outro',
      abre: '2026-11-17',
      encerra: '2026-12-08',
      link: 'diretorio-academico.html#natal',
      publicado: '2026-11-17',
      /* e evento, nao edital: so nos paineis */
      naLista: false,

      destaque: {
        tema: 'natal',
        imagem: 'assets/da/natal-2026-560.webp',
        imagemAlt: 'Cartaz do Diretório Acadêmico: Natal que nos Une, um gesto de cada um, um Natal de todos. Prazo para levar as decorações de 17 de novembro até 08 de dezembro de 2026.',
        fixoPosicao: 'center 24%',
        eyebrow: 'Diretório Acadêmico · Projeto Natal Compartilhado',
        titulo: 'Natal que nos Une: leve um enfeite até 08/12',
        texto: '<b>Um gesto de cada um, um Natal de todos!</b> Leve um enfeite ou uma decoração natalina para o espaço de convivência da Unidade. E em 08/12, no intervalo, a confraternização do DA: confirme a sua presença.',
        fixoTexto: 'Leve um enfeite ou uma decoração natalina para o espaço de convivência da Unidade.',
        numeros: [
          { n: '08/12', r: 'prazo das decorações' },
          { n: '1 enfeite', r: 'de cada estudante' },
          { n: 'Intervalo', r: 'confraternização em 08/12' }
        ],
        rotuloPrazo: 'para levar as decorações',
        textoUltimoDia: 'Último dia para levar as decorações',
        textoLonge: 'Decorações até 08/12',
        acao: 'Ver como vai funcionar',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2ANatal%20que%20nos%20Une%20%C2%B7%20Diret%C3%B3rio%20Acad%C3%AAmico%20da%20UEMG%20Guanh%C3%A3es%2A%0AUm%20gesto%20de%20cada%20um%2C%20um%20Natal%20de%20todos%21%20O%20DA%20prop%C3%B5e%20o%20Projeto%20Natal%20Compartilhado%3A%0A%0A%E2%80%A2%20Decora%C3%A7%C3%A3o%20coletiva%3A%20leve%20um%20enfeite%20ou%20uma%20decora%C3%A7%C3%A3o%20natalina%20para%20o%20espa%C3%A7o%20de%20conviv%C3%AAncia%20da%20Unidade%2C%20at%C3%A9%2008%2F12%0A%E2%80%A2%20Confraterniza%C3%A7%C3%A3o%20do%20DA%3A%2008%2F12%2C%20no%20hor%C3%A1rio%20do%20intervalo.%20Cada%20um%20pode%20levar%20algo%20para%20partilhar%0A%0A%2AConfirme%20a%20sua%20presen%C3%A7a%20pelo%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fdiretorio-academico.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dnatal%23natal'
      }
    },
    {
      titulo: 'Vestibular UEMG 2027',
      resumo: 'Inscrições abertas de 04 a 29/12/2026, pela página do vestibular no site da MSCONCURSOS; prova em 17/01/2027, às 14h, também em Guanhães. Taxa de R$ 30, com isenção para quem fez o último ano do ensino médio em escola pública ou está no CadÚnico. 30 vagas pelo Vestibular em Direito e 30 em Engenharia Civil.',
      tipo: 'outro',
      encerra: '2027-01-17',
      link: 'vestibular.html',
      abre: '2026-12-04',
      publicado: '2026-12-04',
      /* edital de 27/11: nos cartões fixos, conta o fim das inscrições e depois a prova */
      marcos: [
        { data: '2026-12-29', rotulo: 'para o fim das inscrições', hoje: 'Último dia de inscrição, até 23h59' },
        { data: '2027-01-17', rotulo: 'para a prova', hoje: 'Prova hoje, às 14h' }
      ],

      destaque: {
        tema: 'vestibular',
        imagem: 'assets/eventos/vestibular-2027-560.webp',
        imagemAlt: 'Cartaz do Vestibular UEMG 2027: provas em 17 de janeiro, inscrições em vestibular.uemg.br',
        eyebrow: 'Vestibular UEMG 2027',
        titulo: 'Vestibular 2027: inscrições abertas até 29/12',
        texto: 'Universidade <b>pública e gratuita</b>, com Direito e Engenharia Civil à noite, aqui em Guanhães. <b>Inscrições de 04 a 29/12</b>, taxa de R$ 30 com isenção para escola pública, e <b>prova em 17/01, às 14h</b>, também em Guanhães.',
        numeros: [
          { n: '04 a 29/12', r: 'inscrições' },
          { n: '17/01', r: 'prova, às 14h' },
          { n: '30 + 30', r: 'vagas em Guanhães' }
        ],
        rotuloPrazo: 'para a prova',
        textoLonge: 'Inscrições de 04 a 29/12',
        acao: 'Ver datas, vagas e passo a passo',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AVestibular%20UEMG%202027%2A%0AQuer%20estudar%20numa%20universidade%20p%C3%BAblica%20e%20gratuita%2C%20aqui%20em%20Guanh%C3%A3es%3F%20A%20UEMG%20Guanh%C3%A3es%20tem%20Direito%20e%20Engenharia%20Civil%2C%20%C3%A0%20noite.%20O%20edital%20saiu%3A%0A%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20de%2004%20a%2029%2F12%2C%20em%20vestibular.uemg.br%0A%E2%80%A2%20Taxa%20de%20R%24%2030%2C%20com%20isen%C3%A7%C3%A3o%20para%20quem%20fez%20o%20%C3%BAltimo%20ano%20do%20ensino%20m%C3%A9dio%20em%20escola%20p%C3%BAblica%20ou%20est%C3%A1%20no%20Cad%C3%9Anico%0A%E2%80%A2%20Prova%20em%2017%2F01%2F2027%2C%20%C3%A0s%2014h%2C%20tamb%C3%A9m%20em%20Guanh%C3%A3es%0A%E2%80%A2%2030%20vagas%20pelo%20Vestibular%20em%20cada%20curso%0A%0A%2ADatas%2C%20vagas%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fvestibular.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dvestibular'
      }
    },
    {
      titulo: 'Transferência e obtenção de novo título 2027.1',
      resumo: 'Para quem estuda em outra instituição ou já tem diploma: 3 vagas em Direito e 10 em Engenharia Civil na UEMG Guanhães. Inscrição pelo formulário até as 17h de 13/11; seleção pela média do histórico (CRA).',
      tipo: 'outro',
      abre: '2026-11-09',
      encerra: '2026-11-13',
      link: 'transferencia.html',
      publicado: '2026-11-09',

      destaque: {
        tema: 'transf',
        fixoPosicao: 'center 12%',
        imagem: 'assets/eventos/transferencia-2027-1-560.webp',
        imagemAlt: 'Arte da Transferência e Obtenção de Novo Título, Edital 2027.1: Direito, 3 vagas; Engenharia Civil, 10 vagas; inscrições de 9 a 13 de novembro',
        eyebrow: 'Edital PROGRAD · 1º semestre de 2027',
        titulo: 'Transferência e novo título: inscrições até 13/11',
        texto: 'Estuda em outra faculdade ou já tem diploma? Venha cursar <b>Direito</b> ou <b>Engenharia Civil</b> na UEMG Guanhães. A seleção é pela <b>média das notas do histórico</b>, sem prova.',
        numeros: [
          { n: '13/11', r: 'até as 17h' },
          { n: '3', r: 'vagas em Direito' },
          { n: '10', r: 'vagas em Engenharia Civil' }
        ],
        acao: 'Ver quem pode e como se inscrever',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2ATransfer%C3%AAncia%20e%20obten%C3%A7%C3%A3o%20de%20novo%20t%C3%ADtulo%20%C2%B7%20UEMG%20Guanh%C3%A3es%2A%0APara%20quem%20estuda%20em%20outra%20faculdade%20ou%20j%C3%A1%20tem%20diploma%20e%20quer%20cursar%20Direito%20ou%20Engenharia%20Civil%20na%20UEMG%20Guanh%C3%A3es%20%281%C2%BA%20semestre%20de%202027%29.%0A%0A%E2%80%A2%20Direito%3A%203%20vagas%0A%E2%80%A2%20Engenharia%20Civil%3A%2010%20vagas%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20de%209%20a%2013%2F11%2C%20at%C3%A9%20as%2017h%2C%20pela%20internet%0A%E2%80%A2%20Sele%C3%A7%C3%A3o%20pela%20m%C3%A9dia%20das%20notas%20do%20hist%C3%B3rico%2C%20sem%20prova%0A%0A%2AQuem%20pode%2C%20documentos%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Ftransferencia.html'
      }
    },
    {
      titulo: 'Estágio no INSS Guanhães · Direito',
      resumo: 'A Agência da Previdência Social de Guanhães vai selecionar estagiários de Direito com previsão de conclusão do curso em 31/12/2028 ou depois (inclusive o 2º período): 2 vagas, bolsa de R$ 1.508,42 mais R$ 13,40 de transporte por dia, 30 horas por semana. Seleção por currículo e entrevista; o currículo é entregue na agência.',
      tipo: 'outro',
      abre: '2026-11-09',
      encerra: '2026-11-25',
      link: 'estagio-inss.html#entrevistas',
      publicado: '2026-11-24',

      destaque: {
        tema: 'inss',
        imagem: 'assets/inss/cartao-inss.webp',
        imagemAlt: 'INSS, Instituto Nacional do Seguro Social',
        eyebrow: 'Agência da Previdência Social de Guanhães',
        titulo: 'Estágio no INSS para estudantes de Direito',
        fixoTexto: 'Currículos encerrados: entrevistas em 25/11, a partir das 14h, na agência.',
        texto: 'O prazo para entregar currículos <b>terminou</b>. As entrevistas são na <b>quarta, 25/11, a partir das 14h</b>, na agência de Guanhães, e quem entregou no prazo <b>já foi convocado por e-mail</b>.',
        numeros: [
          { n: 'R$ 1.508', r: 'de bolsa por mês' },
          { n: '2', r: 'vagas' },
          { n: '30 h', r: 'por semana' }
        ],
        semContagem: true,
        acao: 'Ver as entrevistas',
        extraTexto: 'Ver a vaga',
        extraLink: 'estagio-inss.html#vaga'
      }
    },
    {
      titulo: 'Estágio no MPMG em Guanhães · pós-graduação em Direito',
      resumo: 'Seleção da 2ª Promotoria de Justiça de Guanhães para estudantes de pós-graduação em Direito (quem já é bacharel em Direito): 1 vaga e cadastro de reserva, bolsa de R$ 1.850,00 mais R$ 18,00 de transporte por dia, 30 horas por semana, presencial. Inscrições de 16 a 23/11; prova escrita em 26/11, às 9h.',
      tipo: 'outro',
      abre: '2026-11-16',
      encerra: '2026-11-23',
      link: 'estagio-mpmg.html',
      publicado: '2026-11-10',

      destaque: {
        tema: 'mpmg',
        imagem: 'assets/mpmg/arte-estagio-pos.webp',
        imagemAlt: 'Arte de divulgação do MPMG: Faça estágio no Ministério Público, pós-graduação em Direito. Inscrições de 16 a 23/11/2026 e prova em 26/11/2026, às 9h, em Guanhães.',
        eyebrow: 'Ministério Público de Minas Gerais · Edital nº 1606/2026',
        titulo: 'Estágio no MPMG para estudantes de pós-graduação em Direito',
        texto: 'Para quem <b>já é formado em Direito</b> e está numa <b>pós-graduação em Direito</b>: 1 vaga na 2ª Promotoria de Justiça de Guanhães, com prova escrita em <b>26/11</b>. Estudante da graduação não pode participar.',
        numeros: [
          { n: 'R$ 1.850', r: 'de bolsa por mês' },
          { n: '16 a 23/11', r: 'inscrições' },
          { n: '26/11', r: 'prova escrita' }
        ],
        acao: 'Ver quem pode participar',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AEst%C3%A1gio%20no%20MPMG%20em%20Guanh%C3%A3es%20%C2%B7%20p%C3%B3s-gradua%C3%A7%C3%A3o%20em%20Direito%2A%0ASele%C3%A7%C3%A3o%20para%20estudantes%20de%20p%C3%B3s-gradua%C3%A7%C3%A3o%20em%20Direito%20%28quem%20j%C3%A1%20%C3%A9%20formado%20em%20Direito%29%20na%202%C2%AA%20Promotoria%20de%20Justi%C3%A7a%20de%20Guanh%C3%A3es.%0A%0A%E2%80%A2%201%20vaga%20e%20cadastro%20de%20reserva%0A%E2%80%A2%20Bolsa%20de%20R%24%201.850%2C00%20%2B%20R%24%2018%2C00%20de%20transporte%20por%20dia%0A%E2%80%A2%2030%20horas%20por%20semana%2C%20presencial%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20de%2016%20a%2023%2F11%2C%20pela%20internet%0A%E2%80%A2%20Prova%20escrita%20em%2026%2F11%2C%20%C3%A0s%209h%2C%20em%20Guanh%C3%A3es%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Festagio-mpmg.html'
      }
    },
    {
      titulo: 'Estágio no TJMG · Fórum da Comarca de Guanhães · Direito',
      resumo: 'Seleção de estagiários de Direito para o cadastro de reserva da Comarca de Guanhães, incluído o Juizado Especial (Edital nº 05/2026): a partir do 5º período, bolsa de R$ 2.674,32 mais R$ 359,10 de auxílio-transporte por mês, 30 horas por semana. Inscrições por e-mail de 25/11 a 09/12; prova em 15/12, das 8h às 12h, no Fórum.',
      tipo: 'outro',
      abre: '2026-11-25',
      encerra: '2026-12-09',
      link: 'estagio-tjmg.html',
      publicado: '2026-11-24',

      destaque: {
        tema: 'tjmg',
        imagem: 'assets/tjmg/cartao-tjmg.webp',
        imagemAlt: 'TJMG, Tribunal de Justiça do Estado de Minas Gerais',
        eyebrow: 'Tribunal de Justiça de Minas Gerais · Edital nº 05/2026',
        titulo: 'Estágio no Fórum de Guanhães para estudantes de Direito',
        fixoTexto: 'A partir do 5º período: inscrições por e-mail até 09/12 e prova em 15/12.',
        texto: 'Cadastro de reserva de estagiários de <b>Direito</b> na Comarca de Guanhães, incluído o Juizado Especial, para quem está <b>a partir do 5º período</b>. Inscrição <b>por e-mail</b>, de 25/11 a 09/12, e prova em <b>15/12</b>, no Fórum.',
        numeros: [
          { n: 'R$ 2.674', r: 'de bolsa por mês' },
          { n: '30 h', r: 'por semana' },
          { n: '15/12', r: 'prova' }
        ],
        acao: 'Ver como se inscrever',
        acaoAntes: 'Ver quem pode',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AEst%C3%A1gio%20no%20F%C3%B3rum%20de%20Guanh%C3%A3es%20%28TJMG%29%20%C2%B7%20Direito%2A%0ASele%C3%A7%C3%A3o%20de%20estagi%C3%A1rios%20de%20Direito%20para%20a%20Comarca%20de%20Guanh%C3%A3es%2C%20inclu%C3%ADdo%20o%20Juizado%20Especial%2C%20pelo%20Edital%20n%C2%BA%2005%2F2026.%0A%0A%E2%80%A2%20A%20partir%20do%205%C2%BA%20per%C3%ADodo%0A%E2%80%A2%20Bolsa%20de%20R%24%202.674%2C32%20%2B%20R%24%20359%2C10%20de%20aux%C3%ADlio-transporte%20por%20m%C3%AAs%0A%E2%80%A2%2030%20horas%20por%20semana%20%286%20horas%20por%20dia%29%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20por%20e-mail%2C%20de%2025%2F11%20a%2009%2F12%0A%E2%80%A2%20Prova%20em%2015%2F12%2C%20das%208h%20%C3%A0s%2012h%2C%20no%20F%C3%B3rum%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Festagio-tjmg.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Destagio-tjmg'
      }
    },
    {
      titulo: 'Estágio no TRE-MG em São João Evangelista · Direito',
      resumo: 'Seleção do TRE-MG (Edital nº 22/2026) para o cadastro de reserva de estagiários de Direito do Cartório Eleitoral de São João Evangelista (257ª Zona): bolsa de R$ 1.183,00 mais R$ 21,00 de transporte por dia, 20 horas por semana. Do 2º ao penúltimo período, média global de 70% ou mais; seleção pela média, sem prova. Inscrições até 24/11.',
      tipo: 'outro',
      abre: '2026-11-12',
      encerra: '2026-11-24',
      link: 'estagio-tre.html',
      publicado: '2026-11-18',

      destaque: {
        tema: 'tre',
        imagem: 'assets/tre/cartao-tre.webp',
        imagemAlt: 'TRE-MG, Tribunal Regional Eleitoral de Minas Gerais',
        eyebrow: 'Tribunal Regional Eleitoral de Minas Gerais · Edital nº 22/2026',
        titulo: 'Estágio no Cartório Eleitoral de São João Evangelista',
        fixoTexto: 'Direito, do 2º ao penúltimo período, com média global de 70% ou mais. Sem prova.',
        texto: 'Seleção de estagiários de <b>Direito</b> para a 257ª Zona Eleitoral, do <b>2º ao penúltimo período</b>, com média global de <b>70% ou mais</b>. A classificação é pela <b>média global</b>, sem prova, e a inscrição é pela internet.',
        numeros: [
          { n: 'R$ 1.183', r: 'de bolsa por mês' },
          { n: '20 h', r: 'por semana' },
          { n: 'até 24/11', r: 'inscrições' }
        ],
        acao: 'Ver quem pode e como se inscrever',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AEst%C3%A1gio%20na%20Justi%C3%A7a%20Eleitoral%20%C2%B7%20Direito%2A%0AO%20Cart%C3%B3rio%20Eleitoral%20de%20S%C3%A3o%20Jo%C3%A3o%20Evangelista%20%28257%C2%AA%20Zona%29%20tem%20sele%C3%A7%C3%A3o%20de%20estagi%C3%A1rios%20de%20Direito%2C%20pelo%20Edital%20n%C2%BA%2022%2F2026%20do%20TRE-MG.%0A%0A%E2%80%A2%20Bolsa%20de%20R%24%201.183%2C00%20%2B%20R%24%2021%2C00%20de%20transporte%20por%20dia%0A%E2%80%A2%2020%20horas%20por%20semana%20%284%20horas%20por%20dia%29%2C%20no%20cart%C3%B3rio%0A%E2%80%A2%20Do%202%C2%BA%20ao%20pen%C3%BAltimo%20per%C3%ADodo%2C%20com%20m%C3%A9dia%20global%20de%2070%25%20ou%20mais%0A%E2%80%A2%20Sele%C3%A7%C3%A3o%20pela%20m%C3%A9dia%20global%2C%20sem%20prova%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20at%C3%A9%2024%2F11%2C%20pela%20internet%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Festagio-tre.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Destagio-tre'
      }
    },
    {
      titulo: 'Aula magna com Djonga · convite aos estudantes',
      resumo: 'Aula magna com Djonga, um diálogo entre rap, literatura e educação, em 18/11, às 10h, no Ginásio Poliesportivo de Guanhães, com estudantes da UEMG entre os convidados.',
      naInicial: false,
      tipo: 'outro',
      abre: '2026-11-12',
      encerra: '2026-11-18',
      link: 'aula-magna-djonga.html',
      publicado: '2026-11-12',

      destaque: {
        tema: 'djonga',
        imagem: 'assets/eventos/aula-magna-djonga-quadrado.webp',
        imagemAlt: 'Cartaz: Convite aos estudantes da UEMG Guanhães. Aula magna com Djonga, um diálogo entre rap, literatura e educação.',
        eyebrow: 'Convite aos estudantes da UEMG Guanhães',
        titulo: 'Aula magna com Djonga',
        texto: 'Um diálogo entre rap, literatura e educação, com o tema <b>“O que nos move? A fome como experiência social, existencial e política”</b>. Evento para convidados: <b>a lista de inscritos está fechada</b>. Confira o seu nome na página.',
        rotuloPrazo: 'para o encontro',
        textoUltimoDia: 'É hoje, às 10h',
        numeros: [
          { n: '18/11', r: 'quarta, às 10h' },
          { n: 'Lista', r: 'de inscritos fechada' },
          { n: 'Ginásio', r: 'Poliesportivo de Guanhães' }
        ],
        acao: 'Ver a lista de inscritos'
      }
    },
    {
      titulo: 'Prazos de entrega da Secretaria Acadêmica',
      resumo: 'Informativo da Secretaria Acadêmica: declarações são entregues em até 3 dias e históricos em até 7 dias.',
      tipo: 'outro',
      abre: '2026-11-03',
      encerra: '2026-11-17',
      link: 'secretaria.html#prazos-entrega',
      publicado: '2026-11-03',
      /* e aviso, nao edital. Desde 09/11 fica num cartao ao lado das
         Novidades, la embaixo na inicial: fora do painel e da lista */
      naLista: false,
      naInicial: false,

      destaque: {
        tema: 'secretaria',
        eyebrow: 'Informativo da Secretaria Acadêmica',
        titulo: 'Prazos de entrega dos requerimentos',
        texto: 'Pediu uma <b>declaração</b>? Ela fica pronta em até <b>3 dias</b>. O <b>histórico</b> leva até <b>7 dias</b>. Precisa do documento para uma data certa? Peça com antecedência.',
        numeros: [
          { n: '3 dias', r: 'declarações' },
          { n: '7 dias', r: 'históricos' }
        ],
        semContagem: true,
        acao: 'Ver os prazos',
        imagem: 'assets/secretaria/prazos-entrega.webp',
        imagemAlt: 'Informativo da Secretaria Acadêmica da UEMG Guanhães, prazos de entrega dos requerimentos: declarações, prazo máximo de 3 dias; históricos, prazo máximo de 7 dias.'
      }
    },
    {
      titulo: 'UEMG + Permanência · aviso sobre o pagamento',
      resumo: 'O auxílio de R$ 500,00 ainda não foi pago: o recurso do Estado só foi liberado para a UEMG em 22/12, e a expectativa é de pagamento no início de 2027, sem data confirmada.',
      tipo: 'assistencia',
      abre: '2026-12-28',
      encerra: '2027-01-31',
      link: 'permanencia.html#pagamento',
      publicado: '2026-12-28',
      /* comunicado, nao edital: so no painel da inicial. Tirar quando o pagamento cair */
      naLista: false,

      destaque: {
        tema: 'permanencia',
        imagem: 'assets/eventos/uemg-permanencia-2026-pessoas.webp',
        imagemAlt: 'Ilustração de três estudantes olhando para o alto, sobre formas em amarelo, laranja e verde',
        eyebrow: 'Comunicado · Edital PROEX/COAC nº 09/2026',
        titulo: 'UEMG + Permanência: pagamento atrasado',
        texto: 'O auxílio de R$ 500 <b>ainda não foi pago</b>. O recurso do Estado só foi liberado para a UEMG em 22/12, e a <b>expectativa é de pagamento no início de 2027</b>, ainda sem data confirmada.',
        numeros: [
          { n: 'R$ 500', r: 'em parcela única' },
          { n: 'Início de 2027', r: 'expectativa de pagamento' }
        ],
        semContagem: true,
        acao: 'Ler o comunicado',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AUEMG%20%2B%20Perman%C3%AAncia%202026%3A%20aviso%20sobre%20o%20pagamento%2A%0AO%20aux%C3%ADlio%20de%20R%24%20500%2C00%20ainda%20n%C3%A3o%20foi%20pago.%20A%20UEMG%20informou%20que%20o%20recurso%20do%20Estado%20s%C3%B3%20foi%20liberado%20no%20fim%20de%20dezembro%20e%20que%20a%20expectativa%20%C3%A9%20pagar%20no%20in%C3%ADcio%20de%202027%2C%20ainda%20sem%20data%20confirmada.%0A%0A%E2%80%A2%20As%20parcelas%20regulares%20do%20PEAES%20j%C3%A1%20foram%20pagas%20no%20in%C3%ADcio%20de%20dezembro%0A%E2%80%A2%20O%20aux%C3%ADlio%20ser%C3%A1%20pago%20em%20parcela%20%C3%BAnica%0A%0A%2AComunicado%20completo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fpermanencia.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dpagamento-permanencia%23pagamento'
      }
    },
    {
      titulo: 'UEMG + Permanência · Apoio à Formação 2026',
      resumo: 'Auxílio extra de R$ 500,00, em parcela única, para quem já teve benefício deferido no PEAES (editais de 2025 e 2026). Sem nova análise socioeconômica e sem disputa por vagas. Adesão pelo formulário até 11/11.',
      tipo: 'assistencia',
      abre: '2026-10-29',
      encerra: '2026-11-11',
      link: 'permanencia.html',
      publicado: '2026-11-03',

      destaque: {
        tema: 'permanencia',
        imagem: 'assets/eventos/uemg-permanencia-2026-pessoas.webp',
        imagemAlt: 'Ilustração de três estudantes olhando para o alto, sobre formas em amarelo, laranja e verde',
        eyebrow: 'Edital PROEX/COAC nº 09/2026',
        titulo: 'UEMG + Permanência: R$ 500 para quem já teve PEAES',
        texto: 'Auxílio extra, pago <b>de uma vez</b>, sem nova análise socioeconômica. Basta ter tido benefício deferido no PEAES e <b>fazer a adesão até 11/11</b>. Veja se você pode e qual modalidade recebe.',
        numeros: [
          { n: '11/11', r: 'fim da adesão' },
          { n: 'R$ 500', r: 'em parcela única' },
          { n: 'Sem', r: 'disputa por vagas' }
        ],
        acao: 'Ver se posso participar',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AUEMG%20%2B%20Perman%C3%AAncia%20%C2%B7%20Apoio%20%C3%A0%20Forma%C3%A7%C3%A3o%202026%2A%0AAux%C3%ADlio%20extra%20da%20UEMG%20para%20quem%20j%C3%A1%20teve%20benef%C3%ADcio%20deferido%20no%20PEAES.%0A%0A%E2%80%A2%20R%24%20500%2C00%2C%20pagos%20de%20uma%20vez%0A%E2%80%A2%20Sem%20nova%20an%C3%A1lise%20socioecon%C3%B4mica%20e%20sem%20mandar%20documentos%20de%20novo%0A%E2%80%A2%20Ades%C3%A3o%20at%C3%A9%2011%2F11%2C%20pelo%20formul%C3%A1rio%20do%20edital%0A%E2%80%A2%20N%C3%A3o%20tem%20disputa%20por%20vagas%3A%20recebe%20quem%20cumpre%20os%20requisitos%0A%0A%2AQuem%20pode%20e%20passo%20a%20passo%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fpermanencia.html'
      }
    },
    {
      titulo: 'Estágio Institucional na UEMG · Seleção 2027',
      resumo: 'Estágio remunerado dentro da UEMG, com bolsa de R$ 910,59 e R$ 275,00 de auxílio-transporte, 20 horas por semana. Prova realizada em 27/11. Resultado final publicado em dezembro; convocação a partir de 04/01/2027.',
      tipo: 'outro',
      abre: '2026-10-23',
      /* a inscrição fechou em 09/11; o item fica na inicial até o resultado final (pedido do coordenador em 24/11) */
      /* retificação do Anexo I: preliminar em 15/12, recurso em 16 e 17/12, final em 23/12 */
      encerra: '2026-12-23',
      link: 'estagio-inclua.html#resultados',
      publicado: '2026-12-16',
      naLista: false,
      marcos: [
        { data: '2026-12-15', rotulo: 'para o resultado preliminar', hoje: 'Resultado preliminar previsto para hoje' },
        { data: '2026-12-17', rotulo: 'para o fim do recurso', hoje: 'Último dia do recurso' },
        { data: '2026-12-23', rotulo: 'para o resultado final', hoje: 'Resultado final previsto para hoje' }
      ],

      destaque: {
        tema: 'selecao',
        imagem: 'assets/eventos/selecao-estagio-inclua-2027-pessoas.webp',
        imagemAlt: 'Ilustração de três estudantes conversando em volta de uma mesa com papéis e um notebook',
        eyebrow: 'Estágio Institucional na UEMG · Edital PROEX/COAC nº 07/2026',
        titulo: 'Estágio na UEMG: saiu o resultado preliminar',
        texto: 'A UEMG publicou o resultado preliminar do cadastro de reserva, com 4 classificados em Guanhães. <b>Recurso em 16 e 17/12</b>; o <b>resultado final sai em 23/12</b>.',
        fixoTexto: 'Saiu o resultado preliminar. Recurso em 16 e 17/12; resultado final em 23/12.',
        numeros: [
          { n: '15/12', r: 'resultado preliminar' },
          { n: '16 e 17/12', r: 'recurso' },
          { n: '23/12', r: 'resultado final' }
        ],
        rotuloPrazo: 'para o resultado final',
        textoLonge: 'Resultado final em 23/12',
        textoUltimoDia: 'Resultado final previsto para hoje',
        acao: 'Ver o resultado',
        extraTexto: 'Ver o cronograma',
        extraLink: 'estagio-inclua.html#cronograma'
      }
    },
    {
      titulo: 'PEAES Veteranos 2027 · auxílios de assistência estudantil',
      resumo: 'Moradia, transporte, alimentação, inclusão digital, creche, saúde, cultura, esporte e mais, para estudantes de baixa renda de todos os períodos. Inscrição pelo Sistema PEAES até 04/12, às 23h59 (prazo prorrogado).',
      tipo: 'assistencia',
      abre: '2026-10-23',
      encerra: '2026-12-04',
      link: 'peaes.html',
      publicado: '2026-10-27',

      destaque: {
        tema: 'peaes',
        imagem: 'assets/eventos/peaes-veteranos-2027.webp',
        imagemAlt: 'Arte do PEAES Veteranos: três estudantes sorrindo em volta de uma mesa com livros e notebook, com o texto Apoio para você permanecer na universidade',
        eyebrow: 'Edital PROEX/COAC nº 06/2026',
        titulo: 'PEAES Veteranos 2027: inscrições prorrogadas até 04/12',
        texto: 'Auxílio em dinheiro para você <b>permanecer na universidade</b>, em todos os períodos. Quem já recebeu antes precisa <b>se inscrever de novo</b>. Veja o passo a passo, os documentos e os modelos de declaração.',
        numeros: [
          { n: '04/12', r: 'fim das inscrições' },
          { n: 'até 3', r: 'auxílios por estudante' },
          { n: '1,5', r: 'salário mínimo por pessoa' }
        ],
        acao: 'Ver o passo a passo',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2APEAES%20Veteranos%202027%20%C2%B7%20UEMG%2A%0AAux%C3%ADlio%20para%20voc%C3%AA%20permanecer%20na%20universidade%3A%20moradia%2C%20transporte%2C%20alimenta%C3%A7%C3%A3o%2C%20inclus%C3%A3o%20digital%20e%20mais.%0A%0A%E2%80%A2%20Inscri%C3%A7%C3%B5es%20de%2023%2F10%20a%2004%2F12%2C%20at%C3%A9%2023h59%2C%20no%20Sistema%20PEAES%0A%E2%80%A2%20Para%20todos%20os%20per%C3%ADodos%20da%20gradua%C3%A7%C3%A3o%2C%20com%20renda%20de%20at%C3%A9%201%2C5%20sal%C3%A1rio%20m%C3%ADnimo%20por%20pessoa%0A%E2%80%A2%20J%C3%A1%20recebeu%20antes%3F%20Precisa%20se%20inscrever%20de%20novo%0A%0A%2APasso%20a%20passo%2C%20documentos%20e%20modelos%20no%20site%20do%20NAE%3A%2A%0Ahttps%3A%2F%2Fnaeguanhaes.github.io%2Fpeaes.html'
      }
    },
    {
      titulo: '1ª Mostra de Profissões · voluntários',
      org: 'da',
      resumo: 'O Diretório Acadêmico convida estudantes para serem voluntários na 1ª Mostra de Profissões, que apresenta os cursos de Direito e Engenharia Civil. Sexta, 13 de novembro, a partir das 13h, na Unidade.',
      tipo: 'outro',
      abre: '2026-10-21',
      encerra: '2026-11-13',
      link: 'mostra-profissoes.html',
      publicado: '2026-10-21',
      /* e evento, nao edital: so no painel da inicial */
      naLista: false,

      destaque: {
        tema: 'mostra',
        eyebrow: 'Diretório Acadêmico · chamada de voluntários',
        titulo: '1ª Mostra de Profissões: seja voluntário',
        texto: 'A Mostra apresenta os cursos de <b>Direito e Engenharia Civil</b>: áreas de atuação, atividades práticas e espaço para perguntas. O Diretório Acadêmico convida estudantes da Unidade para serem <b>voluntários</b>.',
        numeros: [
          { n: '13/11', r: 'sexta-feira' },
          { n: '13h', r: 'a partir das' },
          { n: 'UEMG', r: 'Unidade Guanhães' }
        ],
        semContagem: true,
        acao: 'Quero ser voluntário',
        acaoLink: 'https://forms.gle/DXUdKstRHQMz7xhm7',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2A1%C2%AA%20Mostra%20de%20Profiss%C3%B5es%20UEMG%2A%0AO%20Diret%C3%B3rio%20Acad%C3%AAmico%20est%C3%A1%20formando%20uma%20equipe%20de%20estudantes%20volunt%C3%A1rios%20para%20organizar%20a%20Mostra%2C%20que%20apresenta%20os%20cursos%20de%20Direito%20e%20Engenharia%20Civil%20para%20estudantes%20do%20Ensino%20M%C3%A9dio.%0A%0A%E2%80%A2%20Sexta%2C%2013%20de%20novembro%20de%202026%2C%20a%20partir%20das%2013h%0A%E2%80%A2%20UEMG%20Unidade%20Guanh%C3%A3es%0A%0AD%C3%A1%20para%20ajudar%20na%20recep%C3%A7%C3%A3o%2C%20nas%20oficinas%20e%20apresenta%C3%A7%C3%B5es%2C%20nos%20stands%2C%20no%20tour%20pela%20universidade%2C%20no%20coffee%20break%20e%20mais.%0A%0A%2AFa%C3%A7a%20parte%20da%20equipe.%20Informa%C3%A7%C3%B5es%20e%20inscri%C3%A7%C3%A3o%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/mostra-profissoes.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dmostra-profissoes',
        imagem: 'assets/eventos/mostra-profissoes-2026.webp',
        imagemAlt: 'Cartaz da 1ª Mostra de Profissões da UEMG Unidade Guanhães, Direito e Engenharia Civil: 13 de novembro de 2026, a partir das 13h, realização do Diretório Acadêmico.'
      }
    },
    {
      titulo: 'Assembleia Geral do Diretório Acadêmico · votação do Estatuto',
      org: 'da',
      resumo: 'O Diretório Acadêmico Sapientia et Justitia convoca todos os estudantes para apresentar, discutir e votar o Estatuto Social. Quarta, 28 de outubro, às 19h, no Auditório da Unidade.',
      tipo: 'outro',
      abre: '2026-10-21',
      encerra: '2026-10-28',
      link: 'diretorio-academico.html#assembleia',
      publicado: '2026-10-21',
      /* e convocacao, nao edital: so no painel da inicial */
      naLista: false,

      destaque: {
        tema: 'da',
        imagem: 'assets/da/logo.webp',
        imagemLogo: true,
        imagemAlt: 'Brasão do Diretório Acadêmico Sapientia et Justitia',
        eyebrow: 'Diretório Acadêmico · convocação',
        titulo: 'Assembleia Geral: vamos votar o Estatuto do DA',
        texto: 'Todos os estudantes da UEMG Guanhães estão convocados. Pauta única: <b>apresentação, discussão e votação do Estatuto Social</b> do Diretório Acadêmico Sapientia et Justitia. Leia a proposta antes de ir.',
        numeros: [
          { n: '28/10', r: 'quarta-feira' },
          { n: '19h', r: 'início' },
          { n: 'Auditório', r: 'da Unidade' }
        ],
        semContagem: true,
        acao: 'Ver a convocação e o Estatuto',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AAssembleia%20Geral%20do%20Diret%C3%B3rio%20Acad%C3%AAmico%20Sapientia%20et%20Justitia%2A%0ATodos%20os%20estudantes%20da%20UEMG%20Unidade%20Guanh%C3%A3es%20est%C3%A3o%20convocados.%0A%0APauta%20%C3%BAnica:%20o%20Estatuto%20Social%20do%20Diret%C3%B3rio%20Acad%C3%AAmico%0A%E2%80%A2%20Apresenta%C3%A7%C3%A3o%20do%20Estatuto%0A%E2%80%A2%20Discuss%C3%A3o%20e%20sugest%C3%B5es%20de%20altera%C3%A7%C3%A3o%0A%E2%80%A2%20Vota%C3%A7%C3%A3o%20para%20aprova%C3%A7%C3%A3o%0A%0A%E2%80%A2%20Quarta%2C%2028%20de%20outubro%20de%202026%2C%20%C3%A0s%2019h%0A%E2%80%A2%20Audit%C3%B3rio%20da%20UEMG%20Unidade%20Guanh%C3%A3es%0A%0ASua%20participa%C3%A7%C3%A3o%20garante%20legitimidade%20e%20transpar%C3%AAncia%20%C3%A0s%20regras%20da%20entidade%20que%20representa%20os%20estudantes.%0A%0A%2AConvoca%C3%A7%C3%A3o%20e%20link%20do%20Estatuto%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/diretorio-academico.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dassembleia-da%23assembleia'
      }
    },
    {
      titulo: 'Assembleia Geral do Diretório Acadêmico · Estatuto Social',
      org: 'da',
      resumo: 'O Diretório Acadêmico Sapientia et Justitia convoca todos os estudantes para apresentar, discutir e votar o Estatuto Social. Sexta, 9 de outubro, às 19h, na Unidade.',
      tipo: 'outro',
      abre: '2026-10-07',
      encerra: '2026-10-09',
      link: 'da-estatuto.html',
      publicado: '2026-10-07',
      /* e convocacao, nao edital: so no painel da inicial */
      naLista: false,

      destaque: {
        tema: 'coral',
        eyebrow: 'Diretório Acadêmico · convocação',
        titulo: 'Assembleia Geral: vamos votar o Estatuto do DA',
        texto: 'Todos os estudantes da UEMG Guanhães estão convocados. Pauta única: <b>apresentação, discussão e votação do Estatuto Social</b> do Diretório Acadêmico Sapientia et Justitia.',
        numeros: [
          { n: '09/10', r: 'sexta-feira' },
          { n: '19h', r: 'início' },
          { n: 'UEMG', r: 'Unidade Guanhães' }
        ],
        semContagem: true,
        acao: 'Ver o edital e o Estatuto',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AAssembleia%20Geral%20do%20Diret%C3%B3rio%20Acad%C3%AAmico%20Sapientia%20et%20Justitia%2A%0ATodos%20os%20estudantes%20da%20UEMG%20Unidade%20Guanh%C3%A3es%20est%C3%A3o%20convocados.%0A%0APauta%20%C3%BAnica:%20o%20Estatuto%20Social%20do%20Diret%C3%B3rio%20Acad%C3%AAmico%0A%E2%80%A2%20Apresenta%C3%A7%C3%A3o%20do%20Estatuto%0A%E2%80%A2%20Discuss%C3%A3o%20e%20sugest%C3%B5es%20de%20altera%C3%A7%C3%A3o%0A%E2%80%A2%20Vota%C3%A7%C3%A3o%20para%20aprova%C3%A7%C3%A3o%0A%0A%E2%80%A2%20Sexta%2C%209%20de%20outubro%20de%202026%2C%20%C3%A0s%2019h%0A%E2%80%A2%20UEMG%20Unidade%20Guanh%C3%A3es%0A%0ASua%20participa%C3%A7%C3%A3o%20garante%20legitimidade%20e%20transpar%C3%AAncia%20%C3%A0s%20regras%20da%20entidade%20que%20representa%20os%20estudantes.%0A%0A%2AEdital%20e%20link%20do%20Estatuto%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/%3Futm_source%3Dwhatsapp%26utm_campaign%3Dassembleia-da%23assembleia-da'
      }
    },
    {
      titulo: 'Audiência Pública sobre o Plano Diretor de Guanhães',
      org: 'da',
      resumo: 'O Diretório Acadêmico leva 15 alunos, com participação certificada, à audiência sobre o Plano Diretor do Município. Segunda, 19 de outubro, às 14h, no Fórum da Comarca de Guanhães.',
      tipo: 'outro',
      abre: '2026-10-06',
      encerra: '2026-10-19',
      link: 'diretorio-academico.html',
      publicado: '2026-10-06',
      /* e evento, nao edital: so no painel da inicial */
      naLista: false,

      destaque: {
        tema: 'forum',
        eyebrow: 'Diretório Acadêmico · participação certificada',
        titulo: 'Audiência Pública sobre o Plano Diretor de Guanhães',
        texto: 'O Diretório Acadêmico da UEMG Guanhães levará <b>15 alunos</b> para debater o planejamento e o futuro da cidade. A participação será <b>certificada</b>, conforme as regras da instituição.',
        numeros: [
          { n: '19/10', r: 'segunda-feira' },
          { n: '14h', r: 'início' },
          { n: '15', r: 'alunos com certificado' }
        ],
        semContagem: true,
        acao: 'Ver local e detalhes',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AAudi%C3%AAncia%20P%C3%BAblica%20sobre%20o%20Plano%20Diretor%20de%20Guanh%C3%A3es%2A%0AO%20Diret%C3%B3rio%20Acad%C3%AAmico%20da%20UEMG%20Unidade%20Guanh%C3%A3es%20vai%20participar%20e%20levar%C3%A1%2015%20alunos%2C%20com%20participa%C3%A7%C3%A3o%20certificada.%0A%0A%E2%80%A2%20Segunda%2C%2019%20de%20outubro%20de%202026%2C%20%C3%A0s%2014h%0A%E2%80%A2%20Sal%C3%A3o%20do%20Tribunal%20do%20J%C3%BAri%20do%20F%C3%B3rum%20da%20Comarca%20de%20Guanh%C3%A3es%0A%E2%80%A2%20Rua%20Artur%20Luiz%20de%20Aguiar%2C%20n%C2%BA%20100%2C%20Bairro%20Acr%C3%B3pole%0A%0AParticipar%20tamb%C3%A9m%20%C3%A9%20construir%20a%20cidade%20que%20queremos.%0A%0A%2AInforma%C3%A7%C3%B5es%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/%3Futm_source%3Dwhatsapp%26utm_campaign%3Dplano-diretor%23plano-diretor'
      }
    },
    {
      titulo: 'ENADE 2026 · Engenharia Civil',
      resumo: 'Formandos de Engenharia Civil precisam do Questionário do Estudante e da prova, em 29/11, para colar grau. Ingressantes preenchem o questionário de 01/10 a 18/12.',
      tipo: 'outro',
      abre: '2026-09-30',
      encerra: '2026-12-18',
      link: 'enade.html',
      publicado: '2026-09-30',
      naLista: false,
      /* fora da inicial desde 16/12/2026, pedido do coordenador; a pagina enade.html continua no menu ate 18/12 */
      naInicial: false,

      destaque: {
        tema: 'enade',
        eyebrow: 'Engenharia Civil · formandos e ingressantes',
        titulo: 'ENADE 2026: sem ele, não tem colação de grau',
        texto: 'Formando de Engenharia Civil: preencha o <b>Questionário do Estudante</b> no Sistema Enade <b>até 29/11</b> e faça a <b>prova em 29 de novembro</b>. Ingressantes preenchem o questionário de <b>01/10 a 18/12</b>.',
        numeros: [
          { n: '29/11', r: 'dia da prova' },
          { n: '09/11', r: 'local da prova' },
          { n: '18/12', r: 'questionário dos ingressantes' }
        ],
        semContagem: true,
        acao: 'Ver o passo a passo',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AENADE%202026:%20Engenharia%20Civil%2A%0A%0AFormando:%20sem%20o%20Question%C3%A1rio%20do%20Estudante%20e%20sem%20a%20prova%2C%20n%C3%A3o%20tem%20cola%C3%A7%C3%A3o%20de%20grau.%0A%0A%E2%80%A2%20Concluintes:%20question%C3%A1rio%20no%20Sistema%20Enade%20at%C3%A9%2029/11%20e%20prova%20em%2029/11/2026%0A%E2%80%A2%20Local%20da%20prova:%20no%20Cart%C3%A3o%20de%20Confirma%C3%A7%C3%A3o%2C%20a%20partir%20de%2009/11%0A%E2%80%A2%20Ingressantes:%20question%C3%A1rio%20de%2001/10%20a%2018/12/2026%0A%0A%2APasso%20a%20passo%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/enade.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Denade'
      }
    },
    {
      titulo: 'Yoga na ESMU · Pausa no dia para reconectar',
      resumo: 'Aulas de yoga na Escola de Música da UEMG (ESMU), às quintas, das 11h20 às 12h10, com a professora Sônia Assis. Ação em parceria com o NAE-ESMU. Início em outubro.',
      tipo: 'outro',
      abre: '2026-09-30',
      encerra: '2026-10-31',
      link: 'apoio.html#yoga-esmu',
      publicado: '2026-09-30',
      /* e atividade, nao edital: aparece no painel da inicial, nao na lista */
      naLista: false,

      destaque: {
        tema: 'salvia',
        eyebrow: 'Na Escola de Música da UEMG · parceria com o NAE-ESMU',
        titulo: 'Yoga na ESMU: pausa no dia para reconectar',
        texto: 'Um convite para <b>equilibrar corpo e mente</b>, relaxar e renovar as energias. Na <b>Escola de Música da UEMG (ESMU)</b>, às <b>quintas, das 11h20 às 12h10</b>, com a professora <b>Sônia Assis</b>. Para discentes, docentes, técnicos e servidores.',
        numeros: [
          { n: 'ESMU', r: 'Escola de Música' },
          { n: 'Quintas', r: '11h20 às 12h10' },
          { n: 'Outubro', r: 'início da turma' }
        ],
        semContagem: true,
        acao: 'Garanta sua vaga',
        acaoLink: 'https://forms.gle/ar9BFpTNwtG3p79fA',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2AYoga%20na%20ESMU%2A%0APausa%20no%20dia%20para%20reconectar.%20Uma%20a%C3%A7%C3%A3o%20em%20parceria%20com%20o%20NAE-ESMU.%0A%0AUm%20convite%20para%20equilibrar%20corpo%20e%20mente%2C%20relaxar%20e%20renovar%20as%20energias.%0A%0A%E2%80%A2%20Onde:%20Escola%20de%20M%C3%BAsica%20da%20UEMG%20%28ESMU%29%0A%E2%80%A2%20Quintas-feiras%2C%20das%2011h20%20%C3%A0s%2012h10%0A%E2%80%A2%20Professora%20S%C3%B4nia%20Assis%0A%E2%80%A2%20In%C3%ADcio%20em%20outubro%0A%0APara%20discentes%2C%20docentes%2C%20t%C3%A9cnicos%20e%20servidores.%0A%0A%2AInforma%C3%A7%C3%B5es%20e%20inscri%C3%A7%C3%A3o%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/apoio.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dyoga-esmu%23yoga-esmu',
        imagem: 'assets/eventos/yoga-esmu.webp',
        imagemAlt: 'Cartaz do Yoga na ESMU: uma tigela tibetana e uma mão em gesto de meditação. Quintas às 11h20, inscrição pelo link.'
      }
    },
    {
      titulo: 'Wi-Fi da Unidade de volta · redes e senha',
      resumo: 'A internet da Unidade voltou com novas credenciais: três redes, a mesma senha para todas. O laboratório de informática também está disponível.',
      tipo: 'outro',
      abre: '2026-09-26',
      encerra: '2026-10-09',
      link: 'wifi.html',
      publicado: '2026-09-26',
      /* e aviso, nao edital. Desde 09/11 fica num cartao ao lado das
         Novidades, la embaixo na inicial: fora do painel e da lista */
      naLista: false,
      naInicial: false,

      destaque: {
        tema: 'wifi',
        eyebrow: 'Internet na Unidade',
        titulo: 'O Wi-Fi da Unidade voltou',
        texto: 'São <b>três redes</b> pelo prédio, perto da cantina, do auditório e das salas do fundo, e <b>a mesma senha para todas</b>. O <b>laboratório de informática</b> também está disponível.',
        numeros: [
          { n: '3', r: 'redes' },
          { n: '1', r: 'senha para todas' }
        ],
        semContagem: true,
        acao: 'Ver as redes e a senha',
        imagem: 'assets/eventos/wifi-quadrado.webp',
        imagemAlt: 'O Wi-Fi da Unidade voltou. Três redes, a mesma senha para todas: Guanhaes@2026. UEMG - AP 01 perto da cantina, UEMG - AP 02 perto do auditório, UEMG - AP 03 perto das salas do fundo.'
      }
    },
    {
      titulo: 'PILA Presencial 2027-1 · intercâmbio na América Latina',
      resumo: 'Um semestre de graduação em universidades da Argentina, Colômbia, México e Paraguai, com alojamento e alimentação pela universidade de destino. 11 vagas. Exige de 40% a 90% do curso feito e coeficiente de 70. Inscrição até 01/10.',
      tipo: 'outro',
      abre: '2026-09-17',
      encerra: '2026-10-01',
      link: 'pila.html',
      publicado: '2026-09-24',

      destaque: {
        tema: 'musgo',
        eyebrow: 'Intercâmbio · Edital AICI/UEMG nº 02/2026',
        titulo: 'PILA 2027-1: um semestre na América Latina',
        texto: 'São <b>11 vagas de graduação</b> na Argentina, Colômbia, México e Paraguai, com <b>alojamento e alimentação</b> pela universidade que recebe. Há opções para <b>Direito e Engenharia Civil</b>. Peça já a assinatura da coordenação e o histórico assinado pela secretaria.',
        numeros: [
          { n: '11', r: 'vagas na graduação' },
          { n: '40% a 90%', r: 'do curso feito' },
          { n: '01/10', r: 'fim da inscrição' }
        ],
        acao: 'Ver vagas e documentos',
        extraTexto: 'Formulário de inscrição',
        extraLink: 'https://forms.cloud.microsoft/r/FKVFxVyM8T'
      }
    },
    {
      titulo: 'PROPCTs · Bolsa para Povos e Comunidades Tradicionais',
      resumo: 'Bolsa de R$ 1.400 por mês para estudantes pertencentes a povos e comunidades tradicionais, com a Unidade Guanhães incluída no edital. Cadastro de 21/09 a 05/10, pelo sistema do programa.',
      tipo: 'assistencia',
      abre: '2026-09-21',
      encerra: '2026-10-05',
      link: 'propcts.html',
      publicado: '2026-09-21',

      destaque: {
        tema: 'coral',
        eyebrow: 'Assistência estudantil · Edital PROEX/COAC nº 05/2026',
        titulo: 'Bolsa para Povos e Comunidades Tradicionais',
        texto: 'Bolsa de <b>R$ 1.400 por mês</b> para estudantes indígenas, quilombolas, ciganos e de outros povos e comunidades tradicionais. O cadastro vai de <b>21 de setembro a 5 de outubro</b>, e a Unidade Guanhães está no edital.',
        numeros: [
          { n: 'R$ 1.400', r: 'por mês' },
          { n: '05/10', r: 'fim do cadastro' },
          { n: 'Guanhães', r: 'incluída' }
        ],
        acao: 'Ver quem pode e como se cadastrar',
        extraTexto: 'Ir para o cadastro',
        extraLink: 'http://propcts.uemg.br'
      }
    },
    {
      titulo: 'VI Conecta Mente · Medo de fracassar e síndrome do impostor',
      resumo: 'Webinário sobre saúde mental e cuidado acadêmico, com a psicóloga Isadora Louise. Sexta, 04/12, das 17h às 18h30, ao vivo pela TV UEMG, com certificado de participação.',
      tipo: 'outro',
      abre: '2026-11-19',
      encerra: '2026-12-04',
      link: 'apoio.html#conecta-mente',
      publicado: '2026-11-19',
      grupo: 'conecta-mente-vi',
      /* e evento, nao edital: fica fora da lista; perto do dia desce para os cartoes fixos (pedido de 26/11/2026) */
      naLista: false,

      destaque: {
        tema: 'vinho',
        eyebrow: 'Webinário sobre Saúde Mental e Cuidado Acadêmico',
        titulo: 'VI Conecta Mente: Medo de fracassar e síndrome do impostor',
        texto: 'Um espaço de reflexão e acolhimento sobre o medo de fracassar, a insegurança e o sentimento de não pertencimento na universidade. Com a psicóloga <b>Isadora Louise</b>, ao vivo pela <b>TV UEMG</b>, na <b>sexta, 4 de dezembro, das 17h às 18h30</b>. Com <b>certificado de participação</b>.',
        numeros: [
          { n: '04/12', r: 'sexta-feira' },
          { n: '17h', r: 'às 18h30' },
          { n: 'TV UEMG', r: 'ao vivo' }
        ],
        rotuloPrazo: 'para o webinário',
        textoLonge: 'Ao vivo em 04/12, às 17h',
        textoUltimoDia: 'É hoje, às 17h, na TV UEMG',
        acao: 'Inscreva-se',
        acaoLink: 'https://lets.events/e/vi-conecta-mente-webinario-sobre-saude-mental-e-cuidado-academico/',
        extraTexto: 'Ver o cartaz',
        extraLink: 'apoio.html#conecta-mente',
        imagem: 'assets/eventos/conecta-mente-vi-800.webp',
        imagemAlt: 'Cartaz do VI Conecta Mente, webinário sobre saúde mental e cuidado acadêmico da UEMG, PROEX/COAC e NAEs: Medo de fracassar e síndrome do impostor, em 4 de dezembro, das 17h às 18h30. Palestrante: psicóloga Isadora Louise. Apresentadora: Carla Paiva.'
      }
    },
    {
      titulo: 'V Conecta Mente · Procrastinação Acadêmica',
      resumo: 'Webinário sobre saúde mental e cuidado acadêmico, com a psicóloga Giselli Oliveira. Sexta, 06/11, das 17h às 18h30, ao vivo pela TV UEMG.',
      tipo: 'outro',
      abre: '2026-09-18',
      encerra: '2026-11-06',
      link: 'apoio.html#conecta-mente',
      publicado: '2026-10-28',
      grupo: 'conecta-mente-v',
      /* e evento, nao edital: aparece no painel da inicial, nao na lista */
      naLista: false,

      destaque: {
        tema: 'vinho',
        eyebrow: 'Webinário sobre Saúde Mental e Cuidado Acadêmico',
        titulo: 'V Conecta Mente: Procrastinação Acadêmica',
        texto: 'Por que adiamos aquilo que sabemos que precisamos fazer? Com a psicóloga <b>Giselli Oliveira</b>, ao vivo pela <b>TV UEMG</b>, na <b>sexta, 6 de novembro, das 17h às 18h30</b>. Com <b>certificado de participação</b>.',
        numeros: [
          { n: '06/11', r: 'sexta-feira' },
          { n: '17h', r: 'às 18h30' },
          { n: 'TV UEMG', r: 'ao vivo' }
        ],
        rotuloPrazo: 'para o webinário',
        textoLonge: 'Ao vivo em 06/11, às 17h',
        textoUltimoDia: 'É hoje, às 17h, na TV UEMG',
        acao: 'Inscreva-se',
        acaoLink: 'https://lets.events/e/v-conecta-mente-webinario-sobre-saude-mental-e-cuidado-academico-2/',
        extraTexto: 'Ver o cartaz',
        extraLink: 'apoio.html#conecta-mente',
        imagem: 'assets/eventos/conecta-mente-v.webp',
        imagemAlt: 'Cartaz do V Conecta Mente, com a psicóloga Giselli Oliveira: Procrastinação Acadêmica, em 6 de novembro de 2026, das 17h às 18h30, ao vivo pela TV UEMG.'
      }
    },
    {
      titulo: '28º Seminário de Pesquisa e Extensão · apresentação de trabalho',
      grupo: 'seminario-28',
      logo: 'assets/seminario/logo.webp',
      resumo: 'Prazo prorrogado de 15 para 21 de setembro. Inscrição com apresentação e submissão do resumo. Exige Currículo Lattes, que leva até 24 horas para ser gerado. É o prazo mais curto do Seminário e não se repete.',
      tipo: 'pesquisa',
      abre: '2026-08-28',
      encerra: '2026-09-21',
      link: 'seminario.html',
      publicado: '2026-08-28',

      /* Como aparece no retângulo do topo da página inicial.
         Para tirar da vitrine sem tirar da lista, use naInicial: false.
         ATENÇÃO: o campo texto entra como HTML, para permitir o negrito.
         Só escreva aqui conteúdo do próprio repositório. */
      destaque: {
        tema: 'roxo',
        imagem: 'assets/seminario/logo-branca-arabesco.webp',
        imagemCelular: 'assets/seminario/logo-branca.webp',
        imagemLogo: true,
        imagemAlt: 'Logo do 28º Seminário de Pesquisa e Extensão: Universidade do futuro e o futuro da Universidade, alicerces e perspectivas',
        eyebrow: 'Prazo prorrogado · submissão até 21/09',
        titulo: '28º Seminário de Pesquisa e Extensão',
        texto: 'Na Unidade Guanhães, a programação acontece de <b>09 a 13 de novembro</b>. Para submeter resumo é preciso ter <b>Currículo Lattes</b>, e ele pode levar <b>até 24 horas</b> para ficar pronto: se ainda não tem, faça hoje.',
        numeros: [
          { n: '09 a 13/11', r: 'na Unidade' },
          { n: '21/09', r: 'resumo, prorrogado' },
          { n: 'Lattes', r: 'exigido no resumo' }
        ],
        acao: 'Ver todos os prazos',
        extraTexto: 'Página de inscrições',
        extraLink: 'https://www.uemg.br/28ed-seminario-pe-inscricao'
      }
    },
    {
      titulo: '28º Seminário de Pesquisa e Extensão · escolha das atividades',
      grupo: 'seminario-28',
      logo: 'assets/seminario/logo.webp',
      resumo: 'Inscrição nas atividades da programação de Guanhães, por formulário próprio, com prazo prorrogado até 29/10. Escolha só as que combinam com os seus interesses. Quem ainda não fez a inscrição como ouvinte precisa fazer também.',
      tipo: 'pesquisa',
      abre: '2026-10-09',
      encerra: '2026-10-29',
      link: 'seminario.html',
      publicado: '2026-10-21',

      destaque: {
        tema: 'roxo',
        imagem: 'assets/seminario/logo-branca-arabesco.webp',
        imagemCelular: 'assets/seminario/logo-branca.webp',
        imagemLogo: true,
        imagemAlt: 'Logo do 28º Seminário de Pesquisa e Extensão: Universidade do futuro e o futuro da Universidade, alicerces e perspectivas',
        eyebrow: 'Pesquisa e extensão · UEMG',
        titulo: '28º Seminário: atividades prorrogadas até 29/10',
        texto: 'A inscrição nas atividades da programação de Guanhães foi <b>prorrogada até 29 de outubro</b>. Escolha as que mais combinam com os seus interesses, não todas, e lembre: é preciso também a inscrição <b>como ouvinte</b>.',
        numeros: [
          { n: '29/10', r: 'fim da escolha das atividades' },
          { n: '10/11', r: 'prazo do ouvinte' },
          { n: '09 a 13/11', r: 'na Unidade' }
        ],
        acao: 'Inscrever-me nas atividades',
        acaoLink: 'https://docs.google.com/forms/d/e/1FAIpQLSfRoORC9C_8fj7DJU_-0DgQ3uF3NsIf-gr9UEIwBN14jTHJoQ/viewform',
        extraTexto: 'Compartilhar no WhatsApp',
        extraLink: 'https://wa.me/?text=%2A28%C2%BA%20Semin%C3%A1rio%20de%20Pesquisa%20e%20Extens%C3%A3o%20da%20UEMG%2A%0A%0ANa%20Unidade%20Guanh%C3%A3es%2C%20de%2009%20a%2013%20de%20novembro%20de%202026.%0A%0A%E2%80%A2%20Inscri%C3%A7%C3%A3o%20nas%20atividades:%20prorrogada%20at%C3%A9%2029%20de%20outubro.%20Escolha%20as%20que%20mais%20combinam%20com%20os%20seus%20interesses%2C%20n%C3%A3o%20todas%0A%E2%80%A2%20Para%20participar%20da%20atividade%2C%20%C3%A9%20preciso%20ter%20tamb%C3%A9m%20a%20inscri%C3%A7%C3%A3o%20como%20ouvinte%2C%20at%C3%A9%2010%20de%20novembro%0A%E2%80%A2%20Os%20docentes%20de%20cada%20atividade%20est%C3%A3o%20no%20Instagram%20do%20Semin%C3%A1rio%0A%0A%2AFormul%C3%A1rio%2C%20prazos%20e%20passo%20a%20passo%20no%20site%20do%20NAE:%2A%0Ahttps://naeguanhaes.github.io/seminario.html%3Futm_source%3Dwhatsapp%26utm_campaign%3Dseminario'
      }
    },
    {
      titulo: '28º Seminário de Pesquisa e Extensão · inscrição como ouvinte',
      grupo: 'seminario-28',
      logo: 'assets/seminario/logo.webp',
      resumo: 'Obrigatória para TODOS que forem participar, inclusive quem vai apresentar trabalho. Faça esta primeiro, antes de qualquer outra inscrição do Seminário.',
      tipo: 'pesquisa',
      abre: '2026-08-28',
      encerra: '2026-11-10',
      link: 'seminario.html',
      publicado: '2026-08-28',

      destaque: {
        tema: 'roxo',
        imagem: 'assets/seminario/logo-branca-arabesco.webp',
        imagemCelular: 'assets/seminario/logo-branca.webp',
        imagemLogo: true,
        imagemAlt: 'Logo do 28º Seminário de Pesquisa e Extensão: Universidade do futuro e o futuro da Universidade, alicerces e perspectivas',
        eyebrow: 'Pesquisa e extensão · UEMG',
        titulo: '28º Seminário de Pesquisa e Extensão',
        texto: 'A programação em Guanhães é de <b>09 a 13 de novembro</b>. Ainda dá tempo: a inscrição <b>como ouvinte</b> vai até 10 de novembro e é obrigatória para todos que forem participar.',
        numeros: [
          { n: '09 a 13/11', r: 'na Unidade' },
          { n: '10/11', r: 'prazo do ouvinte' },
          { n: 'Livre', r: 'para toda a Unidade' }
        ],
        acao: 'Ver Programação',
        acaoLink: 'seminario.html#programacao',
        extraTexto: 'Página de inscrições',
        extraLink: 'https://www.uemg.br/28ed-seminario-pe-inscricao'
      }
    },
    {
      titulo: '28º Seminário de Pesquisa e Extensão · programação em Guanhães',
      grupo: 'seminario-28',
      logo: 'assets/seminario/logo.webp',
      resumo: 'A semana do Seminário na Unidade Guanhães. Quem se inscreveu participa das atividades da programação.',
      tipo: 'pesquisa',
      abre: '2026-11-09',
      encerra: '2026-11-13',
      link: 'seminario.html',
      publicado: '2026-08-28',
      /* programação do evento, não é prazo: fica fora dos dois cartões fixos */
      fixo: false,

      destaque: {
        tema: 'roxo',
        imagem: 'assets/seminario/logo-branca-arabesco.webp',
        imagemCelular: 'assets/seminario/logo-branca.webp',
        imagemLogo: true,
        imagemAlt: 'Logo do 28º Seminário de Pesquisa e Extensão: Universidade do futuro e o futuro da Universidade, alicerces e perspectivas',
        eyebrow: 'Pesquisa e extensão · UEMG',
        titulo: 'É esta semana: 28º Seminário de Pesquisa e Extensão',
        texto: 'A programação da Unidade Guanhães acontece de <b>09 a 13 de novembro</b>. Confira os horários e participe.',
        numeros: [
          { n: '09 a 13/11', r: 'esta semana' },
          { n: 'Guanhães', r: 'na Unidade' }
        ],
        acao: 'Ver Programação',
        acaoLink: 'seminario.html#programacao',
        extraTexto: 'Regulamento',
        extraLink: 'https://www.uemg.br/normas/regulamento'
      }
    }
  ]
};
