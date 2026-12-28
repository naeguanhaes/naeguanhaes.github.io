# Site do NAE Guanhães · guia para o Claude

Este repositório é o site do **NAE · Núcleo de Apoio ao Estudante** da
**UEMG Unidade Guanhães**, mantido pelo coordenador **Jonatan Barbosa Silva**.
Leia este arquivo antes de qualquer alteração. O contexto completo e o diário
de mudanças estão na pasta [`historico/`](historico/CONTEXTO.md).

## Regras permanentes, definidas pelo coordenador

1. **Nunca use travessões** (os caracteres de traço longo) em nenhum arquivo do
   site. Reescreva com vírgula, dois-pontos, ponto final ou o ponto médio `·`.
   Antes de publicar, confira que a contagem é zero em todo o repositório.
2. **O site é sempre em modo claro.** Nada de tema escuro, nem media query de
   esquema de cor escuro. `color-scheme: light` em tudo.
3. O nome oficial é **"Núcleo de Apoio ao Estudante"**, sempre e para tudo,
   como está na logo.
4. Todo rodapé leva **"Site desenvolvido por Jonatan Barbosa Silva"** (texto pedido pelo coordenador em 26/09/2026).
5. As cores derivam da marca: azul `#40688B` e vermelho `#D91F35`
   (tokens em `assets/estilo.css`).
6. Linguagem clara e acolhedora, voltada ao estudante. Tutoriais com passos
   numerados e títulos em negrito.
7. **Todo botão de compartilhar (WhatsApp) leva para uma página do site do NAE**
   (`https://naeguanhaes.github.io/...`), nunca direto para formulário, Google
   Forms ou site de terceiros. O link externo de inscrição fica na página do site,
   no botão de inscrição. Pedido do coordenador em 30/09/2026, para trazer
   movimento ao site. Desde 09/10/2026 o endereço vai marcado com a origem,
   `?utm_source=whatsapp&utm_campaign=<evento>` (antes do `#`), para o
   GoatCounter mostrar quais divulgações trazem visitas.
8. **Mensagens de compartilhar sem emoji.** Pelo link wa.me, os emojis chegam no
   WhatsApp como "�" (visto pelo coordenador em 30/09/2026). Use texto e, para
   listas, o marcador `•`.
9. **Nada com data fica no ar depois da hora** (pedido em 09/10/2026). Todo
   evento, prazo ou divulgação tem como sair ou mudar sozinho: veja a seção
   "Eventos e prazos: o sistema que não deixa nada envelhecer".
10. **Título de banner, aviso ou divulgação é clicável** quando o evento tem
    página no site (pedido em 09/10/2026).
11. A senha do Wi-Fi na página `wifi.html` é pública de propósito: a rede é
    para os alunos e não alcança longe do prédio (decisão do coordenador em
    09/10/2026).

## Antes de publicar qualquer mudança (checklist)

1. Se mexeu em `assets/dados-*.js`: rode `node ferramentas/checar-dados.js`
   e só siga com "Nenhum erro encontrado".
2. Se mexeu em qualquer `.js` ou `.css` de `assets/` (menos `dados-*.js`):
   rode `node ferramentas/minificar.js`. As páginas carregam `assets/min/`.
3. **Troque a `VERSAO` no topo de `sw.js`** (nae-v14 vira nae-v15, e assim
   por diante). Sem isso, quem já visitou continua na versão antiga.
   **Exceção:** mexer só em `assets/dados-*.js` não exige troca. Desde a
   nae-v14 esses arquivos vão pela rede primeiro, então um aviso novo chega
   ao estudante no mesmo dia. O `checar-versao.js` sabe dessa diferença e
   não cobra à toa.
4. A data do rodapé "Site conferido e atualizado em ..." é **automática** desde 18/11/2026:
   o workflow roda `node ferramentas/carimbar-rodape.js` antes de empacotar, e o que vai ao ar
   tem sempre a data do envio. Rodar o script à mão antes do commit deixa o repositório igual
   ao que está no ar (o `checar-consistencia.js` exige a mesma data em todas as páginas).
4b. Evento, prazo ou divulgação nova? Siga a seção "Eventos e prazos" abaixo:
   `data-ate` em tudo que vence, `publicado` no item de `dados-editais.js` e,
   se o evento tiver página, `<meta name="nae:revisar-em">` com as datas em
   que o texto vai precisar mudar.
5. Mudança visível para o aluno? Acrescente um item no TOPO de
   `assets/dados-novidades.js`.
5b. **Atualize também o Relatório de Extensão** (pedido do coordenador em 18/11/2026: "sempre atualizado à medida
   que vamos colocando novas funcionalidades, oportunidades e mudanças no site"). Ele fica fora do repositório, na
   pasta `DRIVE DO NAE/Relatório de Extensão/` (texto em `fontes/corpo.py`, figuras em `fontes/jpg/`, passo a passo
   em `fontes/LEIA-ME.txt`). Nunca publicar o relatório no site.
6. Página ou seção nova? Inclua no índice `assets/dados-busca.js`, no menu de
   todas as páginas, na lista `ESSENCIAIS` do `sw.js` e rode
   `node ferramentas/gerar-sitemap.js`. Página que não deve ocupar o celular
   do aluno (arquivo, rascunho oculto) vai em `FORA_DO_CACHE`, no topo do
   `sw.js`, em vez de `ESSENCIAIS`.
7. Mexeu em pergunta do FAQ (`email.html`, `sistemas.html`, `moodle.html`,
   `lyceum.html`) ou no endereço,
   telefone e horário de atendimento? Rode
   `node ferramentas/gerar-dados-estruturados.js`, que reescreve o que o
   Google lê. As perguntas saem do próprio HTML, então não se digita nada
   duas vezes.
8. Rode as oito inspeções. O workflow roda todas de novo e
   **bloqueia a publicação** se qualquer uma falhar:
   ```bash
   node ferramentas/checar-eventos.js
   node ferramentas/checar-dados.js
   node ferramentas/checar-site.js
   node ferramentas/checar-acessibilidade.js
   node ferramentas/checar-consistencia.js
   node ferramentas/checar-minificados.js
   node ferramentas/checar-versao.js
   node ferramentas/checar-ementas.js
   ```
9. Commit e push na branch `main`, **sem perguntar**: o coordenador autorizou
   a publicação automática em 07/08/2026, porque o workflow já barra o deploy
   quando um inspetor falha. Depois do push, confira a conclusão do workflow e
   o site publicado, e relate. Isso não vale para ação destrutiva (apagar
   arquivo, reescrever histórico, mexer em conta ou domínio): essas continuam
   pedindo confirmação. A publicação é feita pelo workflow
   `.github/workflows/publicar.yml` (GitHub Actions).

## O repositório mora no OneDrive, e há mais de um computador

O coordenador edita o site em máquinas diferentes, e a pasta é sincronizada
pelo OneDrive. Isso já causou confusão uma vez, então:

**Sempre comece a sessão com `git pull`, e dê `git push` antes de sair.**
A publicação é feita pelo GitHub, não pelo OneDrive. O OneDrive só carrega os
arquivos de um lado para o outro, sem entender de merge.

Dois sintomas conhecidos, os dois já resolvidos e que não devem assustar:

1. **Todos os arquivos aparecem modificados de uma vez**, com o mesmo número
   de linhas inseridas e removidas. É troca de fim de linha, não conteúdo.
   Confirme com `git diff --ignore-all-space --stat`: se vier vazio, é só isso.
   O `.gitattributes` na raiz fixa tudo em LF para impedir a recaída.
   Para limpar, `git checkout -- .`.
2. **Arquivos com o nome da máquina no fim**, como
   `index-MacBook Air de Jonatan.html`. São cópias que o OneDrive cria quando o
   mesmo arquivo foi editado nos dois lados antes de sincronizar. **Nunca são
   trabalho novo**, e o conteúdo delas está no histórico do git. Podem ser
   apagadas. O `.gitignore` as esconde e o `ferramentas/conflitos.js` faz os
   inspetores pularem elas, senão o `checar-consistencia` cobra menu, busca e
   sitemap de páginas fantasma e trava a publicação.

Em 13/08/2026 apareceram 40 dessas cópias de uma vez. Todas conferidas uma a
uma, todas idênticas ao commit `7fc3afc`, que já estava mesclado em `e7c74d9`.
Foram apagadas com autorização do coordenador. Se algum dia precisar do que
havia nelas, `git show 7fc3afc:<arquivo>` devolve.

## "No meu navegador aparece a versão antiga"

Páginas e `assets/dados-*.js` vão pela rede primeiro. Scripts e estilos saem do cache
do service worker. Por isso a primeira visita depois de uma publicação pode misturar
página nova com script antigo: já fez o painel da inicial mostrar um destaque só e
abrir no slide errado. Antes de caçar defeito, confira o site publicado direto
(`curl` ou o navegador limpo). Desde a `nae-v51`, o `site.js` recarrega a página uma vez
quando a versão nova assume o controle, o que resolve sozinho a partir da publicação
seguinte. Para o usuário que viu a versão velha, basta recarregar a página.

O GitHub Pages manda o navegador guardar cada arquivo por 10 minutos
(`max-age=600`). Até a `nae-v54` o `sw.js` buscava "pela rede" passando por essa cópia,
e o PILA sumiu do painel para quem abriu o site logo depois de publicar. Desde a
`nae-v55` a instalação usa `cache: 'reload'` e páginas e dados usam `cache: 'no-cache'`.
Não tire esses parâmetros.

## Páginas prontas porém OCULTAS (decisão do coordenador)

Existe um lembrete agendado para **11 de janeiro de 2027** trazendo estas três
de volta à mesa. Para ativar qualquer uma: tirar o `<meta name="robots"
content="noindex">` e o comentário de página oculta, incluir o link no menu de
todas as páginas, acrescentar ao índice da busca (`assets/dados-busca.js`),
conferir que já está no `sw.js` e anunciar em `assets/dados-novidades.js`.

- **`calouro.html`** (guia "Comece por aqui"): aguardando a chegada de
  calouros, já que não entra turma nova em 2026.2.
- **`semestres.html`** (com `historico/semestres/indice.js`): arquivo das
  grades de semestres encerrados. Aguardando existir mais de um semestre.
  As instruções de como arquivar estão dentro do próprio arquivo de índice.

- ~~`vestibular.html`~~: **no ar desde 13/11/2026**, ver a seção "Vestibular UEMG 2027".
Todas já funcionam por endereço direto, para o coordenador revisar.

Rascunhos ocultos criados em 21/10/2026 (todos em `FORA_DO_CACHE`, com `noindex`):
- ~~`transferencia.html`~~: **no ar desde 09/11/2026**, ver a seção "Transferência e novo título 2027.1".
- **`rematricula.html`**: renovação de matrícula 2027/1. Datas "a confirmar" até
  sair o calendário de 2027; o passo a passo com telas entra quando o Lyceum abrir.
- **`mural.html`**: mural de oportunidades. Vai ao ar com o primeiro item; o
  modelo de item está em `ferramentas/modelos/mural-item.html.modelo`.
- **`kit-vestibular.html`**: material interno da Fase 3 (QR da página do
  vestibular, mensagem pronta e roteiro de fala).
No `status-projeto.html`, a Fase 3 tem o contador de escolas visitadas e de
estudantes alcançados (30 na ação de 09/10/2026, informado pelo coordenador):
somar a cada nova ação.

**Glossário e perguntas frequentes** (no ar desde 21/10/2026): `glossario.html`
(grupo "Meu curso" do menu, com filtro próprio) e `perguntas-frequentes.html`
(grupo "Sobre o NAE", com JSON-LD de FAQ). Cada resposta leva à página que
explica em detalhe: se uma regra mudar na página de origem, mudar aqui também.

**Versão para imprimir** (e-mail, Moodle e Lyceum, `body.pg-guia`, botão `data-imprimir`):
refeita em 22/10/2026, porque a primeira saía com folhas em branco. O WebKit (Safari,
iPhone) não quebra página dentro de flex e grid, nem mostra um `.reveal` que ainda está
aparecendo; a folha de impressão transforma as caixas do guia em blocos e desliga as
transições. O `site.js` monta o cabeçalho da apostila (marca, endereço e QR da página).
Para conferir sem impressora: imprimir em PDF pelo navegador. **QR de outra página:** `data-qr="pagina.html"` no `qr.js`.

## Página do Diretório Acadêmico (no ar desde 21/10/2026)

`diretorio-academico.html` é de propósito uma **página com a cara do DA**, pedido do
coordenador: não tem a barra nem o menu do NAE. No alto fica a faixa "Voltar ao site
do NAE"; depois o cabeçalho próprio do DA (brasão, nome e as seções da página) e um
rodapé azul que mantém as duas linhas obrigatórias ("Site desenvolvido por..." e a
data). Como não tem `<nav class="nav">`, o `checar-consistencia` não cobra o menu
dela; ela continua no índice da busca, no `ESSENCIAIS` do `sw.js` e no sitemap. O
link "Diretório Acadêmico" do menu de todas as outras páginas leva para lá.

Identidade, tirada do brasão e do Instagram @diretoriouemgghs: azul royal
`--da-azul` (#0A2D6D), ouro mostarda `--da-mostarda` (#C8963D), verde do Direito
`--da-verde`, amarelo `--da-amarelo` e as formas orgânicas em ouro. Arquivos em
`assets/da/`: `logo.webp` (brasão), `simbolo.webp` (menu), `favicon-da.png` e os
emblemas dos cursos tirados das artes do DA. No painel da inicial, `tema: 'da'`.
A página do DA tem o seu próprio painel em movimento: o mesmo `edital-hero.js`, com
`data-filtro="da"` no trilho, mostra só os itens de `dados-editais.js` que têm
`org: 'da'` (Assembleia, Mostra de Profissões e os eventos do DA já encerrados). Evento
novo do DA: ponha `org: 'da'` no item e ele aparece nos dois painéis.

A 1ª Mostra de Profissões (13/11/2026) tem página própria, `mostra-profissoes.html`,
que faz parte do espaço do DA (pedido do coordenador): mesmo cabeçalho, "Voltar ao site
do NAE" e rodapé da página do DA, sem o menu do NAE, com a aba "Mostra de Profissões" na
navegação do DA. Conteúdo nas cores do cartaz (azul-marinho e amarelo), com a chamada de voluntários e as oito
frentes de trabalho; o formulário de voluntários sai em 12/11 pelo `data-ate`.

**Reorganização de 25/11/2026** (pedido do coordenador): a abertura da página do DA virou um **banner retangular baixo**,
no formato das boas-vindas da inicial do NAE (`.hero-compacto.da-hero`), e logo abaixo vem o painel em movimento (hoje com
o Natal). O destaque "Estatuto Social aprovado" e "O Estatuto em 6 pontos" foram para **`da-estatuto.html`**; "Como o DA
se organiza" foi para **`da-organizacao.html`**. As duas páginas têm o cabeçalho, a navegação e o rodapé do DA, sem o menu
do NAE (como a Mostra), e estão na busca, no `ESSENCIAIS` e no sitemap. Na navegação do DA, "Estatuto" e "Organização"
levam às páginas novas, em todas as páginas do DA. O **contato do DA fica no fim da página**, depois de "Avise a sua
turma". Ordem atual (o banner só tem o botão das demandas): banner, painel, Natal, Prevenção (até 12/12), Demandas, Os cursos, Ações, Avise a sua turma, Contato.

**O Estatuto foi aprovado na Assembleia Geral de 28/10/2026** (informado pelo coordenador em
11/11/2026): a seção `#resultado` está no ar e a seção do Estatuto virou "O Estatuto em 6 pontos".
O PDF em `documentos/estatuto-da-proposta-2026.pdf` é o texto levado à Assembleia; se o DA mandar
a versão final (registrada), trocar o arquivo. Presentes e placar da votação não foram informados.

## Rodas de Conversa sobre IA: RETIRADA do site em 27/08/2026

O Edital NAE 01/2026 e a pagina do projeto **sairam do site inteiro**, por decisao
do coordenador, que vai reformular o projeto. Nada foi apagado: tudo continua no
repositorio e no historico do git, pronto para voltar.

O que foi feito, e o que desfazer para trazer de volta:

| Onde | Como esta | Para reativar |
| --- | --- | --- |
| `assets/dados-editais.js` | lista `itens` vazia | recolocar o item, que esta no commit `58949a6` |
| `extensao.html` | com `noindex` e comentario de pagina oculta | tirar o `noindex` e o comentario |
| Menu de todas as paginas | sem o link | recolocar no grupo "Editais e bolsas" |
| `assets/dados-busca.js` | sem a entrada | recolocar |
| `sitemap.xml` | sem a pagina | sai sozinho do `gerar-sitemap.js` |
| `assets/dados-novidades.js` | sem a novidade | recolocar |
| `documentos/edital-...pdf` | segue no repositorio, sem link | nada a fazer |
| `sw.js` | `extensao.html` segue no cache, como as outras ocultas | nada a fazer |

A pagina continua funcionando por endereco direto, como as demais ocultas, para o
coordenador revisar. O campo `naInicial` em `dados-editais.js`, criado para tirar um
edital so da pagina inicial sem tirar da lista, continua valendo para editais futuros.

**Cuidado ao reativar:** o PDF guardado fala em certificacao de 15 horas, e o site
tinha sido limpo dessa contagem a pedido do coordenador. Alinhar os dois antes de
publicar de novo.

## Links de campanha no menu, com prazo de validade

Um link do menu pode trazer `data-ate="AAAA-MM-DD"`. Passada a data, o `site.js`
retira ele sozinho, em todas as páginas de uma vez. Serve para divulgação de evento,
que por natureza acaba, e evita o item esquecido no menu meses depois.

A classe `nav-destaque` deixa a aba preenchida na cor do `--c`, em vez do link
comum. As duas coisas costumam andar juntas.

**Em uso hoje (desde 21/10/2026), logo depois de Início:**
- `Diretório Acadêmico`, classe `nav-da`, nas cores do brasão, sem data de saída;
- `28º Seminário`, classe `nav-seminario`, no roxo do evento, com `data-ate="2026-11-13"`
  (último dia do Seminário). Ele saiu do grupo "Editais e bolsas"; quando a fase do
  certificado for ao ar, o link volta para o grupo.

**Seção atual ao lado do Início** (pedido do coordenador em 27/10/2026): o `site.js`
(`atualAoLadoDoInicio`, depois dos submenus) move para logo depois de "Início" o item do
menu que contém a página aberta (grupo ou link direto). É só no navegador: no HTML o menu
continua idêntico em todas as páginas, na ordem oficial.

O `wifi.html` foi aba destacada em turquesa até 21/10/2026, quando o coordenador pediu
para levá-lo para dentro do grupo, que passou a se chamar "Sistemas e Wi-Fi".

**Rascunhos ocultos dentro de páginas no ar** (atributo `hidden` + comentário com o passo
a passo para ativar): a seção "Conheça a Diretoria" em `diretorio-academico.html`
(aguarda nomes, cargos e fotos do DA).

**Certificado do 28º Seminário (no ar desde 27/11/2026):** a ETOS liberou o certificado da **palestra de abertura** numa
pasta do Google Drive (link no comunicado enviado pelo coordenador), que fica no ar **até 27/02/2027**. A seção `#certificado`
de `seminario.html` (era o rascunho oculto) mostra o passo a passo, o botão para a pasta e o prazo, com `data-ate="2027-02-27"`;
hero, contagem, menu ("28º Seminário: certificado", em "Editais e bolsas"), painel, aviso, novidade, busca e calendário
acompanham. Se saírem os certificados das outras atividades, acrescentar na mesma seção. **Atenção ao site enxuto de
janeiro:** o Seminário sai, mas o prazo do certificado vai até 27/02; decidir com o coordenador.

Antes, sobre o Seminário: ele saiu do
destaque em 26/09 (fim da submissão) e virou item de "Editais e bolsas", ainda com
`data-ate="2026-11-13"`.

**Página inicial (desde 26/09/2026):** o quadro de boas-vindas é fixo e baixo, a busca
vem logo abaixo e o painel que gira só tem avisos de `assets/dados-editais.js`. Ordem
do painel, pedida pelo coordenador: **aviso novo fica em primeiro por 10 dias**
(campo `publicado`, a data em que entrou no site; preencha sempre ao criar um item),
os demais pelo prazo. Itens do mesmo `grupo` (as fases do Seminário) aparecem uma
vez só, a de prazo mais próximo. Sem nenhum item vivo o painel fica escondido.

## Atividades complementares: sugestões do Gabriel (05/10/2026), com backup

O commit 8c671c6 aplicou as sugestões do extensionista Gabriel Henriques ao somador
e à tabela de `atividades.html` (código em `assets/curso.js`, links da nota em
`tabelaLinks` de `assets/dados-curso.js`):

- os selos dos grupos (Ensino, Extensão, Pesquisa) levam ao trecho da tabela;
- a coluna "+ adicionar" preenche o formulário, e o estudante confirma em "Lançar";
- os itens lançados têm o botão "editar";
- há um campo opcional "Detalhes";
- a nota da tabela tem links para os PDFs em `documentos/` (PPCs e regulamentação aditiva).

O estado anterior está na tag `backup-atividades-antes-sugestoes` (commit 9bf1316).
Se o coordenador pedir para voltar:

    git checkout backup-atividades-antes-sugestoes -- assets/curso.js assets/estilo.css assets/dados-curso.js
    node ferramentas/minificar.js

Depois disso, suba o `VERSAO` do `sw.js`, rode as inspeções e publique. Os PDFs de
`documentos/` podem ficar no site.

## Eventos e prazos: o sistema que não deixa nada envelhecer

Pedido do coordenador em 09/10/2026: à medida que as datas chegam ou as
inscrições fecham, o site se atualiza sozinho, e isso é conferido a cada
publicação e todo dia de manhã.

**O que muda sozinho no navegador, sem publicar nada:**
- `data-ate="AAAA-MM-DD"`: o elemento some depois desse dia (menu, quadro de
  evento, botão de inscrição, cartão de compartilhar).
- `data-desde="AAAA-MM-DD"`: o elemento só aparece a partir desse dia (o CSS
  esconde e o `site.js` revela). Junto com o `data-ate`, troca "inscrições
  abertas" por "inscrições encerradas" na data certa. Exemplo: `pila.html` e
  `propcts.html`, que ganharam o aviso de encerramento.
- Botão "Adicionar à agenda" (`data-agenda`, com `data-inicio` e `data-fim`)
  sai sozinho depois do último dia do evento.
- Painel da página inicial e lista de editais: `abre`, `encerra` e
  `publicado` em `assets/dados-editais.js`. A página "O que já aconteceu"
  (`eventos-passados.html`) mostra sozinha tudo o que já encerrou ali; por
  isso **não apague** itens encerrados de `dados-editais.js`.
- Faixa de avisos: `de` e `ate` em `assets/dados-avisos.js`.

**O que só uma pessoa reescreve:** o texto de uma página de evento. Para
isso, toda página de evento tem `<meta name="nae:revisar-em" content="...">`
com as datas em que o texto precisa ser relido (fim de uma fase, fim do
evento). Depois de reler e acertar, tire a data da lista.

**O inspetor `ferramentas/checar-eventos.js`** roda em toda publicação
(bloqueia) e todo dia às 07h pelo workflow `eventos.yml` (abre tarefa no
GitHub, que manda e-mail, e fecha sozinha quando tudo estiver em dia). Ele
reprova: quadro de evento sem `data-ate`; link de inscrição ou formulário sem
`data-ate` em volta; mensagem de WhatsApp que só cita datas passadas e ainda
aparece; página de evento sem `nae:revisar-em` ou com data de revisão vencida;
item de editais com destaque sem `publicado`. Para simular outro dia:
`NAE_HOJE=2026-11-20 node ferramentas/checar-eventos.js`.

Se o vigia apontar algo, o pedido ao Claude é: "resolva o que o vigia dos
eventos apontou".

**Prévia no WhatsApp:** as páginas de evento têm imagem própria em
`assets/og/<pagina>.jpg` (1200x630), montada com o tema de cor do painel.
Eventos que moram dentro da página inicial usam a prévia geral do site.

## Rotinas automáticas

- **Publicação**: `.github/workflows/publicar.yml`, a cada push na `main`,
  com as sete inspeções barrando o deploy quando encontram problema.
- **Vigia dos links externos**: `.github/workflows/links-externos.yml`,
  toda segunda-feira às 09h. Se um endereço de fora morrer, abre uma tarefa
  no repositório avisando. Sites que bloqueiam robô ficam na lista
  `TOLERADOS` dentro de `ferramentas/checar-links-externos.js`.
- **Vigia do frescor dos dados**: `.github/workflows/frescor.yml`, dia 1 de
  cada mês às 09h. Abre tarefa quando o semestre da grade não bate mais com o
  mês corrente, quando o calendário vira o ano, quando um carimbo
  "conferido em" passa de 120 dias ou quando avisos vencidos há muito tempo
  continuam na lista. Não bloqueia nada: só lembra.

## Endereços e contas

| O quê | Onde |
| --- | --- |
| Site no ar | https://naeguanhaes.github.io/ |
| Repositório | github.com/naeguanhaes/naeguanhaes.github.io (organização `naeguanhaes`) |
| Conta pessoal dona da organização | `jonbarbosas` |
| Endereço antigo (redireciona, não apagar) | jonbarbosas.github.io/nae-guanhaes |
| Contador de acessos | naeguanhaes.goatcounter.com (sem cookies, script em todas as páginas) |
| E-mail do NAE | nae.guanhaes@uemg.br |

## Fatos que aparecem no site (não inventar, conferir aqui)

- **Aulas no semestre**: cada faixa da grade dura 100 minutos e vale DUAS
  aulas de 50. Os totais oficiais por ritmo semanal ficam na tabela
  `aulasNoSemestre`, dentro de `assets/dados-horarios.js`: 4 aulas por semana
  são 72 no semestre, 3 são 54, 2 são 32 e 1 são 18. O limite de faltas é 25%
  desse total. Números informados pela coordenação, não recalcular pelo
  calendário.
- Sala do NAE: **Prédio do Administrativo**. Atendimento **terças e quintas,
  das 18h às 19h**; quartas somente com agendamento prévio por e-mail.
- UEMG Unidade Guanhães: Rodovia BR-259, nº 2250, Bairro Nova União,
  Guanhães/MG, CEP 39740-000. Telefone (33) 3450-0939.
- E-mail do discente: `prenome.matrícula@discente.uemg.br`.
- Lyceum: usuário é o Registro Acadêmico (`xx-00000`), primeira senha é a data
  de nascimento só com números. A senha trocada vale também no AVA Moodle.
- Regra geral de aprovação UEMG: 60 dos 100 pontos e 75% de frequência.
- CAPS I Guanhães: Praça Néria Coelho Guimarães, 36, Centro. (33) 3421-3345,
  segunda a sexta das 07h às 17h, Instagram @saudementaldeguanhaes.
- Semestre atual dos horários: 2026.2, em `assets/dados-horarios.js`.
- **Aprovação, com a regra completa** (Resolução COEPE/UEMG nº 249/2020):
  60 dos 100 pontos e 75% de frequência. Quem fecha de **40 a 59 pontos** com a
  frequência mínima tem direito ao **exame especial**, prova única de todo o
  conteúdo; tirando 60 nela, o professor lança 60. Revisão de prova: cinco dias
  úteis da divulgação. Atestado de menos de sete dias: justificativa em 48h.
- **Atividades complementares de Direito, termo inicial**: a
  **regulamentação aditiva** aprovada pelo Colegiado na **Reunião nº 3 (2026-1),
  de 11 de março de 2026**, não mexeu em nenhuma hora nem em nenhum teto do
  Quadro 02: as 25 modalidades continuam com os mesmos números do PPC. O que ela
  fez foi fixar **a partir de quando** cada uma conta, no campo `desdeQuando` de
  `assets/dados-curso.js`. A regra geral é a data de ingresso no curso de Direito
  desta unidade. **O critério é sempre a DATA da matrícula do estudante**: o
  documento do Colegiado oscila entre "ano de ingresso" (itens 5 a 8) e "data do
  ingresso" (itens 9 a 25), e o coordenador decidiu em 12/08/2026 que vale a data
  para todas as modalidades, para não conviverem dois critérios no mesmo quadro.
  Não reintroduza a contagem por ano. **Outros dois pontos da minuta foram
  examinados e o coordenador decidiu, em 12/08/2026, manter o site como está.
  Não são pendências e não precisam ser levantados de novo:**
  - **Item 6**, defesa de mestrado ou doutorado: a frase restritiva do documento
    repete por engano "trabalho de conclusão de curso de graduação", copiada do
    item 5. O site publica só a parte operante, o termo inicial, e omite a
    menção equivocada à graduação. Se o Colegiado corrigir a ata, o site não
    muda.
  - **Item 4**, estágio profissional extracurricular: o texto admite leitura
    restritiva (só conta para quem obteve dispensa das práticas reais) e leitura
    ampla (conta para qualquer estágio, jurídico ou não). O site adotou a
    **leitura ampla**, que preserva a última frase da minuta e mantém coerência
    com o PPC e com `estagio.html`. Não estreite isso sem decisão do Colegiado.

  O PDF digitalizado da minuta ficou fora do repositório.
- **Cursos** (fonte: PPCs, em `assets/dados-curso.js`): Direito tem 4.230 horas,
  282 créditos, 10 a 14 semestres e **210 horas** de atividades complementares.
  Engenharia Civil tem 3.750 horas, 250 créditos, 10 a 15 semestres, **30 horas**
  de atividades complementares e estágio de 165 horas a partir do 6º período.
  Os dois têm 40 vagas anuais e funcionam à noite.
- **O campus não tem psicólogos.** O PPC de Direito cita "acompanhamento
  psicológico" como módulo do programa de nivelamento, mas isso é letra morta
  herdada do PPC da Unidade de Diamantina (confirmado pelo coordenador em
  07/08/2026). Não prometa esse atendimento em página nenhuma. O detalhe está
  em `historico/CONTEXTO.md`, na seção de conteúdo sensível.
- **Sistemas acadêmicos em uso: AVA Moodle, Lyceum e o aplicativo UEMG+
  Estudante**, como está em `sistemas.html`. O PPC de Direito cita WebGiz, Giz
  Acadêmico, Athenas e Sophia: trecho desatualizado, não copiar (confirmado
  pelo coordenador em 07/08/2026).
- Regra para usar os PPCs: eles valem como fonte para **regra curricular**
  (carga horária, pré-requisito, prazo, banca). Quando descreverem **serviço,
  sistema ou estrutura da unidade**, confirme com a coordenação antes de
  publicar. A lista dos desvios já conhecidos está em `historico/CONTEXTO.md`.
- O NAE foi criado na UEMG pela **Resolução nº 201/2010**, com base no PNAES e
  no PEAES. O PPC de Engenharia o chama de "Núcleo de Atendimento ao
  Estudante"; o nome que o site usa continua sendo o da logo, "Núcleo de Apoio
  ao Estudante", por decisão do coordenador.

## Estrutura em uma linha cada

Páginas no ar: `index`, `email`, `sistemas` (porta de entrada), `moodle`,
`lyceum` (com o aplicativo UEMG+), `horarios`, `calendario`,
`calculadora`, `cronometro`, `planner`, `requerimentos` (as ferramentas, cada
uma na sua página, reunidas no grupo Ferramentas do menu),
`mapa`, `apoio`, `avisos`, `sobre`, `contato`, `privacidade`,
`cartaz` e `guia` (imprimíveis), `404`, `offline`.

As duas folhas imprimíveis não têm o menu nem o rodapé do site: são peças de
papel, com CSS próprio e medidas em milímetros. O `cartaz` é para parede, o
`guia` é para a mão do estudante, e as duas usam `assets/qr.js`. Ao mexer
nelas, confira **imprimindo**, não só na tela: a regra de tela estreita precisa
do `screen and`, senão vale também no papel, que tem 210 mm.
Seção "Meu curso": `curso` (visão geral), `matriz`, `atividades`, `estagio`,
`tcc`, `secretaria`. Todas alimentadas por `assets/dados-curso.js`.
Páginas ocultas: `editais`, `calouro`, `semestres`.

O menu, na ordem definida pelo coordenador em 13/11/2026: **Início** (uma casinha desenhada em SVG,
`nav-inicio`/`.nav-casa`, com o nome no `aria-label` e no `title`), as abas de campanha
(**Vestibular 2027**, **D.A**, e o Seminário enquanto durar), depois **Aulas e prazos**, **Meu curso**,
**Editais e bolsas**, **Eventos e convites** (desde 18/11/2026: convites e eventos que não são edital, como o
Djonga, o Tribunal do Júri e o Natal do DA, todos com `data-ate`; quando todos vencem, o `site.js` tira o grupo
vazio do menu), **Sistemas e Wi-Fi**, **Ferramentas**, Apoio psicológico, Avisos e Sobre o NAE.
Os grupos abrem submenu; Início, Apoio e Avisos são link direto. O contato
mora dentro de Sobre o NAE. No HTML os links do grupo ficam soltos dentro de um
`<div class="nav-grupo" data-grupo="...">`: sem JavaScript eles aparecem como
links normais, e o `site.js` é que os recolhe no painel. Ao mexer no menu,
troque em todas as páginas de uma vez, porque o `checar-consistencia.js` exige
que o bloco seja idêntico em todas.

Dados editáveis: `assets/dados-horarios.js`, `dados-calendario.js`,
`dados-avisos.js`, `dados-novidades.js`, `dados-busca.js`, `dados-editais.js`,
`dados-curso.js` (transcrição dos PPCs, com a fonte de cada número) e
`historico/semestres/indice.js`.

Ferramentas, todas em `ferramentas/`:

| Arquivo | Para quê |
| --- | --- |
| `checar-dados.js` | choque de sala e de professor, horário e data inválidos |
| `checar-site.js` | travessões, links quebrados, cache offline, divs |
| `checar-acessibilidade.js` | WCAG 2.1 AA: alt, rótulo, contraste, títulos |
| `checar-consistencia.js` | menu, rodapé, sintaxe dos scripts, busca, sitemap |
| `checar-minificados.js` | `assets/min/` em dia com as origens |
| `checar-versao.js` | cobra a troca da `VERSAO` do `sw.js` |
| `checar-ementas.js` | prova que cada ementa e cada referência existem no PPC |
| `checar-frescor.js` | dados envelhecendo (roda todo mês, não bloqueia) |
| `checar-links-externos.js` | endereços de fora que morreram |
| `minificar.js` | recompacta para `assets/min/` e grava `origem.json` |
| `lista-assets.js` | a lista dos `.js` e `.css` compactados, em um lugar só |
| `gerar-ementas.js` | reescreve `dados-ementas.js` a partir de `fontes/` |
| `gerar-sitemap.js` | `sitemap.xml` e `robots.txt` |
| `gerar-dados-estruturados.js` | JSON-LD do NAE e do FAQ, lido do próprio HTML |

### Ementas: como mexer sem estragar

`assets/dados-ementas.js` **não se edita à mão**. Ele sai de
`node ferramentas/gerar-ementas.js`, que lê o texto puro dos dois PPCs em
`fontes/` (extraído com `pdftotext -layout -enc UTF-8`). Depois de gerar,
rode sempre `node ferramentas/checar-ementas.js`: ele confere letra por
letra se cada ementa e cada referência existem mesmo no PPC, e ainda barra
ementa longa demais ou com cabeçalho de outra seção dentro, que é como um
erro de extração aparece. Quando um PPC novo for aprovado, troque o arquivo
em `fontes/` (as instruções estão em `fontes/LEIA-ME.md`) e rode os dois.

Gerados por ferramenta, não editar à mão: `sitemap.xml`, `robots.txt`,
`assets/min/`, `assets/dados-ementas.js`, e os blocos entre "dados
estruturados: inicio" e "fim" no `<head>` de `index`, `contato`, `email`,
`sistemas`, `moodle` e `lyceum`.

O restante está detalhado no `README.md`, em `historico/CONTEXTO.md` e, para
o dia em que a coordenação mudar de mãos, em `historico/CONTINUIDADE.md`.

## Identidade do 28º Seminário de Pesquisa e Extensão

As logos oficiais estão em `assets/seminario/` (recortadas dos PNG do pacote "Logos PE"):
`logo-branca.webp` e `logo-branca-arabesco.webp` para fundo escuro (o retângulo roxo),
`logo.webp` e `logo-arabesco.webp` para fundo claro, e `marca.webp`, o símbolo P&e,
usado como ícone no menu (`.nav-marca`) e no calendário (`marca: 'seminario'`).
Tudo o que falar do Seminário leva a logo: carrossel (`imagemLogo`, `imagemCelular`
no destaque), página do Seminário, arquivo de eventos (`logo` no item), linha do
tempo do projeto e imagem de compartilhamento. Depois de 13/11 o menu sai sozinho
pelo `data-ate`.


## Compartilhar, como chegar, contraste e números do relatório (22/10/2026)

**Botão único "Compartilhar"** (pedido do coordenador): o `site.js` junta, em cada
bloco, o link do WhatsApp (`wa.me`), o botão dos Stories (`data-stories`) e o
`data-compartilhar` em um botão "Compartilhar" que abre **WhatsApp**, **Instagram** e **Copiar link**
(este desde 09/11/2026, pedido do coordenador: copia o endereço da página com `utm_source=link`).
O HTML continua escrito do jeito antigo (link do WhatsApp com a mensagem pronta), e é
isso que as inspeções leem. No Instagram vai sempre uma imagem 1080x1920 para os Stories:
a da página ou do evento (tabela `STORIES` no `site.js`, por âncora ou por página, com
validade) ou, sem nenhuma, a geral do NAE (`assets/stories/geral.jpg`). **Página ou
evento novo que se compartilha ganha imagem própria** (pedido do coordenador): acrescentar
o item em `ferramentas/stories/stories.json`, rodar `node ferramentas/stories/gerar.js`,
capturar (ver o LEIA-ME da pasta) e pôr a linha na tabela `STORIES`.

**Etiquetas de origem (GoatCounter):** todo link do site que sai pelo WhatsApp leva
`utm_source=whatsapp&utm_campaign=<âncora do evento ou página>`; os
QR codes (`qr.js`), `utm_source=qr&utm_campaign=<cartaz|guia|kit-vestibular>`. Todas as
páginas têm `<link rel="canonical">`, para o contador registrar o endereço limpo, sem a
etiqueta. Para o Instagram do NAE e do DA, usar na bio:
`https://naeguanhaes.github.io/?utm_source=instagram&utm_campaign=bio`.

**Como chegar:** mapa (OpenStreetMap, com marcador) em `assets/mapa/` nas páginas
`mapa.html#como-chegar` e `contato.html`; o toque abre a rota no Google Maps até
-18.7581882, -42.9480018 (localização enviada pelo coordenador). Versão própria para
celular (`como-chegar-celular.webp`).

**Teste de leitor de tela (22/10/2026):** axe-core 4.10 em 44 páginas. Corrigido:
contraste do cinza (`--muted`) e das cores de texto sobre o fundo azulado, etiquetas
dos horários, negrito das notas, selo dos avisos, eventos passados do calendário,
âmbar em texto (passa a `--ambar-txt`), ordem dos títulos (horários e planner), o mapa
do campus (`role="group"`) e a faixa "Voltar ao site do NAE" (agora `<nav>`). Ficaram
de fora só o cartaz e o guia de bolso, que são folhas para imprimir.

**Números do relatório:** `node ferramentas/contar-relatorio.js [AAAA-MM-DD]` conta
sozinho o quadro "8.1 Conteúdo disponibilizado" (páginas, publicações, ementas,
referências, disciplinas, atividades, turmas, calendário, novidades, inspeções).


## Mapa do curso, checklist da formatura, tetos das atividades e novidades (22/10/2026)

- **Mapa do curso** (`curso.html#curso-mapa`, montado pelo `curso.js`): do 1º ao 10º
  período, com as etiquetas tiradas das disciplinas da matriz (Estágio, TCC, Extensão,
  Optativa, Atividades complementares) e os textos de `marcos` em `dados-curso.js`, um
  resumo do PPC por período. O ENADE (ingressante no 1º, concluinte no 9º) vem do INEP,
  no próprio `curso.js`. O "Estou no" usa a mesma chave do somador e da matriz.
- **Checklist da formatura** (`formatura.html`, menu "Meu curso"): itens do PPC por curso,
  caixinhas guardadas no aparelho (`formatura-<curso>`), e o que o estudante já marcou na
  matriz e no somador. Os dois últimos itens são recomendação do NAE, não regra do PPC.
- **Tetos das atividades complementares** (pedido do coordenador): cada lançamento do
  somador pode ter a modalidade do quadro do PPC (`mod`) e o semestre (`sem`). O somador
  corta o que passa do teto da modalidade e do limite por semestre ("30 h por semestre"),
  marca em vermelho e mostra as horas que contam. Lançamento antigo com o nome igual ao da
  tabela é reconhecido sozinho. O valor por unidade ("1 h por defesa") não corta, porque um
  lançamento pode juntar várias.
- **Novidades do site** (`novidades.html`, menu "Sobre o NAE"): todas as novidades de
  `dados-novidades.js`, por mês. O quadro da inicial e do Sobre mostra as 4 mais recentes e
  o link "Ver todas as novidades".
- **Marcar em bloco na matriz** (pedido do coordenador, 27/10/2026): o quadro acima do
  progresso marca do 1º até o período escolhido (sugere o anterior ao "Estou no"), e cada
  período tem "Marcar todas deste período" / "Desmarcar este período". Marcar só
  acrescenta; nada some sem o estudante pedir.

## PEAES Veteranos 2027 (no ar desde 27/10/2026)

`peaes.html` (menu "Editais e bolsas", primeiro item, com `data-ate="2027-01-11"`, o dia do
resultado final depois da retificação) explica o Edital PROEX/COAC nº 06/2026: quem pode, simulador de renda
(1,5 salário mínimo por pessoa; mínimo de 2026 = R$ 1.621,00, Decreto nº 12.797/2025, em
`LIMITE` no script da página), os 10 auxílios com as vagas de Guanhães, passo a passo,
dispensa do PROCAN 2025/2026, checklist de documentos (guardado em `peaes-2027-docs`),
os 10 modelos de declaração (links do Forms tirados do Anexo III), cronograma, leitura
do resultado e FAQ. Cores tiradas da arte da PROEX (`.pg-peaes`,
tokens `--pe-*` no `estilo.css`). Os PDFs oficiais estão em `documentos/peaes-2027/`;
se a UEMG publicar retificação, trocar o arquivo e conferir o texto da página.
**O auxílio do PEAES que o estudante já recebe não entra como renda a declarar** (decisão do
coordenador em 03/11/2026: o Anexo III cita a declaração do PEAES pelo NAE, mas não precisa);
o item "Bolsa ou estágio" do checklist fala só de estágio institucional e monitor de acessibilidade.
**Prazo prorrogado** pela Retificação nº 01 do cronograma (PROEX, 13/11/2026, em
`documentos/peaes-2027/retificacao-01-cronograma.pdf`, sem metadados): inscrições até **04/12**, lista em 09/12,
recurso 10 e 11/12, resultado dos recursos 15/12, análise 16 a 23/12, resultado preliminar 30/12, recurso 04 e
05/01/2027 e **resultado final 11/01/2027** (pagamentos seguem previstos para março de 2027). O menu saiu de
`data-ate="2026-12-18"` para `2027-01-11`. Passo a passo e modelos saem em 04/12 pelo `data-ate`; o
`nae:revisar-em` pede releitura em 05/12, 31/12 e 12/01/2027.

## Estágio Institucional na UEMG (no ar desde 27/10/2026)

**Corrigido em 16/12/2026 pelo coordenador: a página é só do Estágio Institucional, o processo não é do INCLUA.** Título, menu,
arte (`assets/eventos/estagio-institucional-2027*.webp`), prévia e textos ficaram sem o INCLUA, e a seção `#inclua` saiu (está no
git). O endereço continua `estagio-inclua.html`, para não quebrar links já enviados. Se sair edital da Monitoria INCLUA, fazer
**página própria**. Na mesma data saiu a lista dos 14 inscritos (`#inscritos`): ficam só os 4 classificados. O texto abaixo é histórico.

`estagio-inclua.html` (menu "Editais e bolsas", depois do PEAES, `data-ate="2026-12-31"`)
explica o Edital PROEX/COAC nº 07/2026, Estágio Institucional Não Obrigatório: bolsa de
R$ 910,59 + R$ 275,00 de transporte, 20 h semanais, cadastro de reserva em Guanhães,
inscrição pelo Forms até 09/11 (23h30), prova escrita de 23 a 27/11, cronograma, recursos
e convocação. Usa as peças `pe-*` do PEAES com a paleta da arte (`.pg-selecao`).
**Pedido do coordenador: só o que diz respeito aos alunos.** Nada de comissões locais,
adendos ou tarefas da Direção; a linha "Comissões Locais e apoio às Unidades Acadêmicas"
foi apagada da arte. PDF em `documentos/estagio-inclua-2027/`.
**Prova marcada** (informado pelo coordenador em 24/11/2026): a convocação foi enviada por e-mail e a prova é em
**27/11, às 17h, na sala do 7º período de Direito** (aviso na seção `#prova`, contagem do topo, cronograma, calendário,
aviso e novidade). **Lista de inscritos de Guanhães** (pedido do coordenador em 24/11, a partir da homologação final da
PROEX/COAC de 17/11): seção `#inscritos`, só os nomes dos 14 estudantes com inscrição homologada, em ordem alfabética,
`data-ate="2026-12-14"`. **Depois do resultado final, apagar a seção** (nome de estudante não fica além do necessário).
A planilha e o PDF da homologação têm CPF, endereço e matrícula: nunca publicar. **Pendências:** (1) a seção `#inclua` espera o Edital nº 08/2026 (Monitoria INCLUA),
"nos próximos dias" segundo a PROEX: trazer datas, valores, link da inscrição, o PDF,
e estender o `data-ate` do menu; (2) turno, setor e atividades da vaga de Guanhães,
quando a Unidade divulgar. O `nae:revisar-em` lembra em 10/11, 19/11 e 15/12 (em 03/11 o edital do INCLUA ainda não tinha saído).

## UEMG + Permanência 2026 (no ar desde 03/11/2026)

`permanencia.html` (menu "Editais e bolsas", depois do Estágio, `data-ate="2026-11-27"`, o dia
do resultado final) explica o Edital PROEX/COAC nº 09/2026: auxílio extraordinário de
R$ 500,00 em parcela única (competências de novembro e dezembro) para quem teve benefício
deferido em um dos quatro editais do PEAES da lista (Veteranos 04/2024 e 05/2025, Calouros
01/2025 e 04/2026), sem nova análise socioeconômica e sem disputa por vagas. Modalidade
definida pela COAC (Apoio Didático-Pedagógico ou Inclusão Digital, item 3), com o teste
"Descubra a sua modalidade" no script da página. Adesão pelo Forms `XTbPNqSrBc` até 11/11;
recurso pelo Forms `VD8uYxyyxU` em 23 e 24/11 (links tirados das anotações do PDF).
Paleta da arte em `.pg-perm`; painel da inicial com `tema: 'permanencia'`. PDFs em
`documentos/uemg-permanencia-2026/`. A página lembra que **não substitui o PEAES Veteranos
2027** (e o `peaes.html` tem uma chamada para cá). O `nae:revisar-em` pede releitura em
12/11, 19/11 e 28/11; depois de 27/11 o processo acabou e a página pode sair do menu.

**Pagamento atrasado (comunicado de 28/12/2026):** a Direção pediu para divulgar o informe da PROEX/COAC aos beneficiários: o
recurso do Estado só foi liberado em 22/12, e a expectativa é pagar no início de 2027, **sem data** (não inventar). Seção
`#pagamento` no topo da página, com o comunicado na íntegra (sem nomes nem e-mails), item do painel (`semContagem`), cartão em
`auxilios.html`, aviso e novidade, tudo até 31/01/2027; o menu voltou com `data-ate="2027-01-31"`. Quando houver data ou o
dinheiro cair, trocar o texto. O `nae:revisar-em` lembra em 15/01 e 31/01.

## Guia de neurodiversidade (no ar desde 05/11/2026)

`neurodiversidade.html` (sem item próprio no menu: fica dentro de "Apoio psicológico", que a
página marca como atual, e tem uma chamada em `apoio.html`) publica o guia
"Neurodiversidade: valorize as capacidades, respeite os limites", material dos NAEs da
Faculdade de Educação e da Faculdade de Políticas Públicas e Gestão de Negócios da UEMG (as
logos estão nas páginas). As 7 páginas viraram imagens em `assets/neurodiversidade/`
(`pagina-N.webp` e `-560.webp`), cada uma com o texto transcrito num "Ler o texto desta
página", para leitor de tela, busca e tela pequena. O PDF para baixar
(`documentos/neurodiversidade/`) foi refeito a partir das imagens, sem os metadados de
autoria do Canva. Não tem data: não leva `data-ate` nem `nae:revisar-em`.


## Estágio no INSS Guanhães (no ar desde 09/11/2026)

`estagio-inss.html` (menu "Editais e bolsas", depois da UEMG + Permanência,
`data-ate="2027-01-04"`, o início da primeira vaga) divulga a seleção de estagiários de
Direito da Agência da Previdência Social de Guanhães, a partir do Ofício nº 094/2026 da APS
(06/11/2026) à coordenação do curso: 2 vagas (início em 04/01 e 10/02/2027), bolsa de
R$ 1.508,42 + R$ 13,40 de transporte por dia, 30 h semanais (7h às 13h ou 12h às 18h),
**previsão de conclusão do curso em, no mínimo, 31/12/2028** (retificação enviada pelo INSS em 18/11/2026: o ofício
dizia "no máximo"; a data serve para caber os 2 anos de estágio antes da formatura, e quem está no 2º período pode
concorrer), currículo entregue na agência (Praça Néria
Coelho Guimarães, 179) e entrevista. **O ofício não traz prazo**: o `nae:revisar-em` pede
releitura em 23/11, 07/12 e 05/01. O PDF do ofício não foi publicado (tem nomes e um
caminho de arquivo de outra pessoa). Logo do INSS em `assets/inss/` (o `cartao-inss.webp`,
logo sobre fundo branco, vai no painel da inicial, `tema: 'inss'`).

## Transferência e novo título 2027.1 (no ar desde 09/11/2026)

`transferencia.html` (era rascunho oculto; menu "Editais e bolsas", depois do INSS,
`data-ate="2026-12-18"`, o fim da matrícula) explica o Edital PROGRAD do Processo Seletivo de
Transferência e Obtenção de Novo Título, 1º semestre de 2027. **Pedido do coordenador: só as
vagas de Guanhães** (Direito, 3; Engenharia Civil, 10; as duas noturnas). Nada das outras
Unidades nem da Escola de Música. Inscrição pelo Forms `ydzjduYjYV8kkcGS6` das 9h de 09/11
às 17h de 13/11; seleção pelo CRA (média das notas do histórico; conceitos A=95 a E=55;
mínimo 60), com calculadora na página; recursos pelos Forms `UiU7jMNnhPXXQyDx8` (lista) e
`9E1b9ZLtQSVGhYTj9` (resultado preliminar); resultado final 11/12; matrícula presencial de
14 a 18/12. Estudante da UEMG não entra por aqui (reopção de curso). Arte da Unidade em
`assets/eventos/transferencia-2027-1*.webp`, cores em `.pg-transf`, painel `tema: 'transf'`.
O PDF do edital (21 páginas, todas as Unidades) não foi copiado para o site: a página leva à
página oficial. O `nae:revisar-em` pede releitura em 14/11, 04/12 e 19/12.


## Semana especial nos horários (09/11/2026)

Pedido do coordenador: na semana do 28º Seminário, a página de horários mostra a
programação no lugar das disciplinas. Fica em `dados-horarios.js`, bloco `especial`
(`ini`, `fim`, `dias['AAAA-MM-DD'] = [{ hora, itens: [{ tipo, titulo, quem, onde, link }] }]`).
O `horarios.js` só usa o bloco entre `ini` e `fim`. Nesses dias:
- a página abre com a grade do evento (`#semana-especial`); no celular ela vira cartões por dia;
- o painel "Aula de hoje" da inicial mostra as atividades do dia, mesmo sem turma escolhida;
- a "Grade da semana" troca as aulas pelas atividades.
Depois de 13/11 pode apagar o bloco (ou trocar pelo próximo evento). Os cartazes de cada
atividade estão em `assets/seminario/cartazes/` e na seção `#cartazes` de seminario.html,
com janela de ampliar (dialog).

Na mesma data, na inicial:
- os dois anúncios fixos (Permanência e PEAES) desceram para logo abaixo do painel que gira;
- o aviso da 1ª Mostra de Profissões abaixo da aula de hoje saiu;
- os prazos da Secretaria saíram do painel (`naInicial: false`) e viraram um cartão ao lado
  das Novidades (`.prazos-inicio`, `data-ate="2026-11-17"`).

Baixar a grade especial (decisão final do coordenador em 09/11/2026, depois de testar o
compartilhar): só dois botões, "Baixar imagem" (`especial.imagem`) e "Baixar PDF" (`especial.pdf`),
SEM compartilhar e sem mencionar WhatsApp. Já tentamos: folha de compartilhar do sistema (no Mac não
abria o WhatsApp; no celular falhava sem aviso) e link wa.me com o link do arquivo (o WhatsApp não
anexa arquivo pelo link). Não voltar a essas opções sem pedido. A imagem e o PDF são uma captura da própria grade, sem o
destaque de "hoje": mudou a programação, gere os dois de novo.
Na grade, a última faixa de cada dia desce até o fim; uma faixa sem hora (on-line) ocupa a coluna. O cartaz da apresentação de resumos (11/11) foi feito pelo NAE no estilo
dos cartazes da Unidade: `assets/seminario/cartazes/resumos*.webp` e o JPG para baixar; o QR leva a
`seminario.html#apresentacoes`.

Menu (09/11/2026): o botão especial do Diretório Acadêmico mostra só "D.A" (com
`aria-label="Diretório Acadêmico (D.A)"` e `title`), para liberar espaço no menu. Vale para
todas as páginas com menu; página nova copia o menu já com "D.A".

Apresentações de resumos (09/11/2026): a seção `#apresentacoes` de seminario.html fica em destaque
(`.sem-resumos`) logo abaixo dos cartazes; o topo da página tem a busca (`#hero-busca`) e a inicial
tem um banner com busca (`.resumos-inicio`, logo abaixo do painel que gira). Todos saem depois de
11/11 pelo `data-ate`. O termo digitado na inicial vai para a página do Seminário pelo
`sessionStorage` (`nae:busca-resumo`), NUNCA pelo endereço: o GoatCounter registra o endereço, e
nome de estudante não pode ir parar lá. A busca procura nome de autor e título (não avaliadores).

Faixa de avisos no topo (09/11/2026): DESLIGADA a pedido do coordenador ("não quero mais que
fique aparecendo a aba lembretes no topo"). `faixaNoTopo: false` em dados-avisos.js; os avisos
continuam no mural (avisos.html). Não religar sem pedido.

## Estágio no MPMG para pós-graduação em Direito (no ar desde 10/11/2026)

`estagio-mpmg.html` (menu "Editais e bolsas", depois do INSS, `data-ate="2026-11-26"`, o dia da
prova) divulga o Edital nº 1606/2026 do MPMG (Ceaf), de 09/11/2026: 1 vaga e cadastro de reserva na
2ª Promotoria de Justiça da Comarca de Guanhães, bolsa de R$ 1.850,00 + R$ 18,00 de transporte por
dia presencial, 6 h por dia (30 h semanais) presencial, inscrição pelo Forms de 16 a 23/11, prova
escrita em 26/11 às 9h (Rua Barão do Rio Branco, 278, Centro; 100 pontos, mínimo 60), cotas (30%
negros, 10% PcD, documentos por e-mail), recurso em 2 dias úteis, convocação por e-mail.
**Pedido do coordenador: deixar claro que é para estudantes de PÓS-GRADUAÇÃO** (bacharéis em Direito
matriculados em pós conveniada com a PGJ); estudante da graduação não pode. Isso está no título, na
faixa logo abaixo do topo (`.mpmg-pos`), no banner da inicial e na mensagem do WhatsApp.
**O link curto da arte (forms.office.com/r/DxgmdhNket) dava "página não encontrada" em 10/11**: a
página usa o link do Forms tirado das anotações do PDF, e a linha do link foi cortada da arte
(`assets/mpmg/arte-estagio-pos*.webp`). O PDF está em `documentos/estagio-mpmg-2026/`, sem os
metadados de autoria. Cores da arte em `.pg-mpmg`; painel `tema: 'mpmg'`. O `nae:revisar-em` pede
releitura em 16/11 (abertura), 24/11 (fim das inscrições) e 27/11 (depois da prova).

**Estágio no MPMG em Virginópolis (no ar desde 03/12/2026):** `estagio-mpmg-virginopolis.html` (menu "Editais e bolsas",
depois do TJMG, `data-ate="2026-12-11"`) divulga o Edital nº 1635/2026 (Ceaf), enviado digitalizado pelo coordenador: estágio de
**graduação** em Direito a partir do 5º período, 1 vaga e cadastro de reserva na Promotoria de Justiça única de Virginópolis, bolsa de
**R$ 1.250,00** + R$ 18,00 por dia presencial, 30 h semanais, **presencial ou remoto** (retificação de 17/11). Inscrições pelo Forms
`vKERugK0DT` (com zero) **até 08/12** (retificação de 02/12; era 30/11); **prova em 11/12, às 14h** (retificação de 01/12), 90 min, 100
pontos, mínimo 60, no salão do júri do Fórum (Rua Padre Félix, 362). Cotas 10% PcD e 30% negros (documentos para
estagio-inscricao@mpmg.mp.br); dúvidas: pjvirginopolis@mpmg.mp.br. O PDF digitalizado (com marcações à mão) não foi publicado; os links
levam ao portal do Ceaf. Logo oficial do MPMG em `assets/mpmg/logo-mpmg.webp` e `cartao-mpmg.webp` (tirada do SVG do portal do MPMG).
Painel `tema: 'mpmg'`, com `marcos`. O `nae:revisar-em` pede releitura em 09/12 e 12/12.

Demandas ao DA (11/11/2026): seção `#demandas` em `diretorio-academico.html` (aba "Demandas" na
navegação do DA e botão no topo), a partir do comunicado do DA: canal oficial
`ouvidoriadiretorioacademico2@gmail.com`, modelo em PDF em `documentos/da/` (sem metadados de
autoria), os campos do formulário e as orientações do próprio modelo. Sem data: é canal permanente.

## Aula magna com Djonga (no ar desde 12/11/2026)

`aula-magna-djonga.html` (menu "Editais e bolsas", depois do MPMG, `data-ate="2026-11-18"`, o dia do
encontro) divulga o convite aos estudantes da UEMG Guanhães: Aula magna com Djonga, "Um diálogo entre
rap, literatura e educação", tema "O que nos move? A fome como experiência social, existencial e
política", 18/11/2026 às 10h no Ginásio Poliesportivo de Guanhães, promovida pela E. E. Odilon
Behrens (projeto "Do Sertão ao Rap"). **30 vagas para a UEMG, evento exclusivo para convidados**:
manifestação de interesse pelo formulário (forms.gle/F4LqAUJbzg5W9E276) e confirmação da vaga.
**Inscrições encerradas em 16/11** (informado pelo coordenador): os links do formulário e o
compartilhar saíram, e a seção `#inscritos` mostra a lista de inscritos enviada pelo coordenador (só nome e
período; 45 estudantes e a juíza da 2ª Vara), em tabela e no PDF `documentos/djonga/lista-de-inscritos.pdf`
(sem metadados). A seção tem `data-ate="2026-11-18"`, mas **depois do evento apague a seção e o PDF**: os
nomes não devem ficar no site além do dia do encontro (pedido: "até o dia dele"). **Removida em 18/11/2026, depois do encontro** (pedido do coordenador: "já foi, pode remover"): a seção `#inscritos` e o PDF
da lista foram apagados, o link saiu do menu, o item do painel ganhou `naInicial: false` (fica em `dados-editais.js` para
"O que já aconteceu") e a página ficou como registro do evento, com `nae:revisar-em` vazio (como `pila.html`). Cartaz em `assets/eventos/aula-magna-djonga*.webp`
(`-quadrado` no painel, `tema: 'djonga'`), cores em `.pg-djonga`. O `nae:revisar-em` pede releitura
em 18/11 e 19/11; depois do evento a página pode sair do menu (já sai sozinha) e ir para o arquivo.

## Cartões fixos da inicial: os dois prazos mais críticos (12/11/2026)

Pedido do coordenador: logo abaixo do painel que gira ficam **sempre os dois acontecimentos com o
encerramento mais crítico**. Não são mais escritos à mão: o `edital-hero.js` preenche `#fixos` em
`index.html` a partir de `dados-editais.js`, escolhendo os itens com inscrição já aberta e o `encerra`
mais próximo. Ficam de fora os avisos sem prazo (`semContagem`), os itens com `naInicial: false` e a
programação de evento marcada com `fixo: false` (o Seminário). Os dois escolhidos saem do painel que
gira, para não aparecerem duas vezes; quando um vence, o próximo sobe sozinho. O cartão usa o tema de
cor do painel (`.fixo.tema-X`, ao lado de cada `.hero-edital.tema-X` no CSS), a `imagem` do destaque
recortada em 3:1 (`fixoPosicao` ajusta o recorte) e, se houver, um `fixoTexto` mais curto. Item novo
com tema novo: escrever as duas regras juntas (`.hero-edital.tema-X, .fixo.tema-X`).

Atividade cancelada na semana especial (12/11/2026): o item de `dados-horarios.js` aceita
`cancelado: 'motivo e para onde ir'`. A grade, os cartões do celular, o painel "Aula de hoje" e a grade
da semana mostram o selo "Cancelado", o título riscado e o motivo. Primeiro uso: o minicurso "A reforma
do Código Civil em debate" (12/11), cancelado por motivo de saúde; as palestras do dia foram para o
auditório. Em seminario.html, o cartaz leva a faixa "CANCELADO" (`.sem-cartaz-cancelado`) e a noite tem
o aviso `.sem-cancelado-aviso`. A imagem e o PDF da grade foram gerados de novo.

## Calendário acadêmico de 2027 (no ar desde 13/11/2026)

Resolução COEPE/UEMG nº 582, de 05/11/2026. Os 47 eventos de 2027 estão na MESMA lista `eventos` de
`dados-calendario.js`, junto com os de 2026; `anos: [2026, 2027]` liga o seletor de ano em
`calendario.html` (`#cal-anos`, montado pelo `calendario.js`; abre no ano corrente, e
`calendario.html?ano=2027` abre direto em 2027) e `resolucoes` dá a fonte de cada ano no rodapé.
Como tudo está numa lista só, a contagem do topo da inicial, os avisos de prazo, a busca, o planner e
o "sem aula" dos horários já atravessam a virada do ano sozinhos. Ficou de fora a reoferta de
disciplinas da UAB (cursos a distância). As datas da Unidade (TCC, provas finais, feriado municipal de
25/10) ainda não existem para 2027: entram quando a Unidade mandar. **Em janeiro de 2027:** passar
`ano` para 2027 e, se quiser, apagar os eventos de 2026 (e tirar 2026 de `anos`). O rascunho oculto
`rematricula.html` já tem as datas de 2027/1; falta o passo a passo com as telas do Lyceum.

## Vestibular UEMG 2027 (no ar desde 13/11/2026)

`vestibular.html` (era rascunho oculto; aba destacada no menu logo depois do D.A, com
`data-ate="2027-01-17"`, o dia das provas) reúne o que a UEMG já divulgou em vestibular.uemg.br
e no cartaz da campanha, enviados pelo coordenador em 13/11: **provas em 17/01/2027**, inscrições
"de novembro a dezembro" (datas exatas só no edital), taxa de **R$ 30** com isenção para quem fez o
último ano do ensino médio em escola pública ou está no CadÚnico com renda de até 1,5 salário mínimo
por pessoa (pedida na inscrição, com termo de compromisso; documentos só na pré-matrícula), e a
divisão das vagas das Resoluções Conun nº 727 e 729/2026: **75% Vestibular e 25% SiSU** (o SiSU é
só ampla concorrência); dentro do Vestibular, 45% ampla concorrência, **50% PROCAN** e 5% Inclusão
Regional, mais vagas adicionais para pessoas trans. **O edital e o cronograma ainda não tinham saído
em 13/11** ("Em breve" no site oficial): quando saírem, trazer as datas exatas para o cronograma
(`#pe-crono`), o link do edital e, se houver, o número de vagas de Guanhães. Cartaz e banner em
`assets/eventos/vestibular-2027*.webp`, cores da campanha em `.pg-vest`, painel `tema: 'vestibular'`
(com `semContagem` e `fixo: false`, porque ainda não há inscrição aberta com prazo). Stories em
`assets/stories/vestibular.jpg` (o cartaz sobre o verde-limão). O `nae:revisar-em` pede releitura
em 20/11, 01/12 e 18/01. 
**Edital publicado em 27/11/2026** (PROGRAD; organização da MSCONCURSOS; PDFs no Phoca Download de vestibular.uemg.br,
categoria "Edital e anexos", id 96). A página ganhou: contagem no topo, botão "Ler o edital (PDF)", cronograma do Anexo I
(inscrições das 12h de 04/12 às 23h59 de 29/12; taxa até 30/12; lista 05/01; homologação e cartão 11/01; **prova 17/01 às 14h,
portões às 13h30**; gabarito 18/01; análise documental 20 e 29/01; classificação preliminar 03/02; **resultado final 19/02**;
matrícula 25/02 a 03/03; aulas 08/03), passo a passo da inscrição (`#inscricao`, sai em 29/12), isenção com os detalhes do
edital (escola pública de MG ou comunitária conveniada; concluintes de 2026 sem histórico podem pedir), categorias do PROCAN
com os percentuais, **tabela das vagas de Guanhães** (Anexo II: por curso, 30 pelo Vestibular = AC 8, PROCAN I 10, II 1, III 1,
IV 1, V 5, VI 2, Inclusão Regional 2, mais 1 vaga trans; as outras 10 são do SiSU) e a seção `#prova` (48 questões, 6 de cada
disciplina, 2 pontos cada; redação de 60 pontos, 15 a 30 linhas, nota zero desclassifica; Guanhães é uma das 18 cidades de
prova). O item do painel perdeu `semContagem` e `fixo: false` e ganhou `marcos` (29/12 e 17/01). **Desde 27/11 os 9 arquivos de "Edital e anexos" estão no site** (pedido do coordenador), em
`documentos/vestibular-2027/` (só o título trocado nos metadados; não tinham autoria pessoal), na seção `#arquivos` da página.
Se a UEMG publicar retificação ou os formulários editáveis, trocar ou acrescentar o arquivo. A pasta "Partituras" (Música, BH) ficou de fora. O `nae:revisar-em` pede releitura em 04/12, 30/12, 18/01 e 20/02.
**Inscrições abertas desde 04/12/2026** (aviso do coordenador): pela página do vestibular no site da MSCONCURSOS,
`https://msconcursos.com.br/concurso/66/vestibular-uemg-2027` (botão "Fazer a inscrição" no topo, com `data-desde` 04/12 e
`data-ate` 29/12; passo 1 da inscrição; aviso verde). Painel com `abre`/`publicado` 04/12.
`kit-vestibular.html` continua oculto (material interno).

**A aba do menu é um "adesivo" da campanha** (pedido do coordenador em 13/11: "algo diferente e
chamativo"): classe `nav-vest`, verde-limão com letras roxas, levemente inclinada, sombra roxa
chapada, a estrela lilás do cartaz em SVG (`.nav-vest-estrela`, gira devagar) e um brilho que
atravessa a aba. Com `prefers-reduced-motion` tudo fica parado; no alto contraste vira branco e
preto. O bloco do menu é igual em todas as páginas: mexeu na aba, troque em todas de uma vez.

## Natal que nos Une, do DA (no ar desde 17/11/2026)

Proposta do Diretório Acadêmico (cartaz enviado pelo coordenador em 17/11): o **Projeto Natal Compartilhado**,
com decoração coletiva do espaço de convivência (cada estudante leva um enfeite ou decoração natalina **de
17/11 até 08/12**) e uma partilha comunitária, confraternização nos últimos dias de aula com **data ainda a
confirmar** (as aulas terminam em 12/12). Seção `#natal` em `diretorio-academico.html` (classe `.da-natal`,
`data-ate="2026-12-12"`), antes das Demandas, e item na linha do tempo das ações. Item `org: 'da'` em
`dados-editais.js` (aparece nos painéis da inicial e do DA, tema `natal`, com `rotuloPrazo`, `textoLonge` e
`fixoTexto`), aviso, novidade, busca, calendário (prazo 17/11 a 08/12) e Stories (`assets/stories/natal-da.jpg`,
âncora `natal`). Cartaz em `assets/da/natal-2026*.webp`. **Quando o DA confirmar a data da confraternização:**
trocar o "data a confirmar" na seção, no item do painel, na novidade e pôr a data no calendário. O
`nae:revisar-em` da página do DA pede releitura em 09/12.
**Data confirmada em 25/11/2026** (comunicado do DA enviado pelo coordenador): a **confraternização é em 08/12, no
horário do intervalo**; cada participante pode levar algo para partilhar. O item 2 da seção virou "Confraternização do
DA" (com `data-desde` para depois), e a caixa `.note.info` traz o botão "Confirmar presença" para o Forms do DA
(`data-ate="2026-12-08"`). O WhatsApp continua levando à página do DA, nunca ao formulário. Painel, aviso, novidade,
busca, linha do tempo e calendário (08/12, `marca: 'da'`) foram acertados. O Stories e o cartaz são a arte do DA e
continuam dizendo "data a confirmar": não dá para mexer na arte.

## Encontro Acadêmico do DA (08/12/2026)

Cartaz e lembrete do DA enviados pelo coordenador: a confraternização de 08/12, no intervalo, ganhou o nome de **Encontro
Acadêmico**. Seção `#encontro` em `diretorio-academico.html` (`.da-encontro`, `data-ate="2026-12-08"`), linha do tempo,
item `org: 'da'` em `dados-editais.js`, aviso, novidade e Stories. Arte em `assets/da/encontro-academico*.webp`.

## Estágio Institucional: cronograma retificado (10/12/2026)

Em 08/12 o site avisou que os resultados estavam atrasados. A retificação do Anexo I (assinada em 04/12, achada em 10/12 na
página oficial) deu as datas novas: **preliminar 15/12, recurso 16 e 17/12, análise 18 a 21/12, final 23/12, convocação a
partir de 04/01/2027**. Página oficial, onde os resultados saem (não aparece em buscadores):
https://www.uemg.br/component/phocadownload/category/5232-edital-proex-coac-n-07-2026-estagio-nao-obrigatorio-2027
A nota `#resultados`, o cronograma, o painel (`marcos`), o calendário, o mural e as novidades têm as datas novas. O formulário
de recurso II aparece sozinho de 15 a 17/12. O menu fica até 31/12.
**Resultado preliminar publicado em 15/12** (no ar em 16/12): 4 classificados em Guanhães. A nota `#resultados` leva ao PDF
oficial e traz os nomes dos 4 classificados (pedido do coordenador), sem dizer quem foi desclassificado. **Resultado final** no ar em 28/12 (os mesmos 4). **Depois da seleção:** apagar os nomes.

## Prevenção à COVID-19, comunicado do DA (no ar desde 25/11/2026)

Comunicado do Diretório Acadêmico com a arte enviada pelo coordenador: aumento dos casos de COVID-19 em Guanhães e na
região; com sintomas gripais, não vir à Unidade, procurar atendimento e apresentar o atestado; máscara nas dependências,
especialmente em ambientes fechados; evitar aglomerações na área de convivência; higienizar as mãos. Seção `#prevencao`
em `diretorio-academico.html`, antes do Natal (classe `.da-prevencao`, `data-ate="2026-12-12"`, o fim das aulas), com
link na navegação do DA, a regra do atestado de 48 h (a mesma das perguntas frequentes), compartilhar, item na linha do
tempo, aviso (`atencao`, até 12/12), novidade e busca. Arte em `assets/da/prevencao-covid*.webp`. **No painel da inicial do NAE** (pedido do coordenador): item em
`dados-editais.js` com `tema: 'da'`, `semContagem` e `encerra: '2026-12-12'`, **sem `org: 'da'`** de propósito, para o
painel da página do DA continuar só com o Natal. Se o DA suspender as
medidas antes, tirar a seção e encurtar o aviso.

## Acessos do portal (no ar desde 17/11/2026)

`acessos.html` ("O portal em números", pedido do coordenador: "uma página personalizada e colorida que fique
dentro do status do projeto") mostra os números do GoatCounter: total de visitas (contador animado no topo),
quatro cartões coloridos, o crescimento acumulado (534 em 09/10 e 578 em 21/10, dos relatórios de extensão,
e o total atual), as páginas mais visitadas (a inicial soma "/" e "/index.html"), a origem (WhatsApp e acesso
direto), as visitas por divulgação (`utm_campaign`), tela, sistema, navegador e países. Tudo em HTML e CSS
(classes `ac-*`, barras com `--v` em % do maior valor, roscas com `conic-gradient`), sem biblioteca. **Não tem
item no menu**: fica dentro do Status do projeto (trilha e chamada `.ac-chamada` no topo de `status-projeto.html`).
**Para atualizar** com um PDF novo do GoatCounter: trocar os números na página (e as larguras `--v`, as fatias das
roscas e as alturas `--h` do crescimento, acrescentando a coluna da data nova), a chamada em `status-projeto.html`,
a busca e a fonte no fim da página. **O PDF exportado do GoatCounter traz o e-mail do coordenador no topo: nunca
publicar o PDF, só os números.** Dados atuais: 20/08 a 17/11/2026, 1.469 visitas.

## Tribunal do Júri (no ar desde 17/11/2026)

`tribunal-do-juri.html` (menu "Editais e bolsas", depois do Djonga, `data-ate="2026-11-26"`) divulga o convite da
UEMG aos estudantes de Direito para acompanhar as sessões do Tribunal do Júri em **18/11 (quarta), 19/11 e 26/11
(quintas), sempre às 9h**, com "Local: Tribunal do Júri" (o convite não dá endereço; não inventar). A página explica
que, pelo PPC (Quadro 02), **participação em sessões de julgamento vale 2 h por sessão, teto de 30 h**, com a
declaração de participação como ouvinte assinada pelo servidor público responsável (Formulário 2), e manda
confirmar com a Coordenação como obter o modelo (o site não tem o Formulário 2). Convite em `assets/juri/`, cores em
`.pg-juri`, painel `tema: 'juri'` (`semContagem`, `fixo: false`, `naLista: false`), calendário com as três sessões,
aviso, novidade, busca, Stories e prévia `assets/og/tribunal-do-juri.jpg`. O `nae:revisar-em` pede releitura em
20/11 e 27/11.

## Estágio no TRE-MG, Cartório Eleitoral de São João Evangelista (no ar desde 18/11/2026)

`estagio-tre.html` (menu "Editais e bolsas", depois do MPMG, `data-ate="2026-11-24"`) divulga o Edital nº 22/2026
do TRE-MG (SEFOT, 13/11/2026, retificado em 16/11), a pedido do Cartório da **257ª Zona Eleitoral (São João
Evangelista)**, que escreveu ao coordenador: cadastro de reserva de estagiários de Direito, bolsa de **R$ 1.183,00**
+ R$ 21,00 de transporte por dia presencial, 20 h semanais (4 h por dia), **do 2º ao penúltimo período**, média
global de **70%**, CPF e título regular; impedidos os filiados a partido e quem tem parente até o 2º grau candidato
ou agente político. **Sem prova**: classificação pela média global, por cidade e curso, com alternância entre
instituições. Inscrição até 23h59 de 24/11 pelo Fale Conosco do TRE-MG ("Concurso/estágio/redistribuição e
remoção" > "Estágio (inscrição)"), com os documentos num único PDF. Recurso em 2 dias por sefot@tre-mg.jus.br.
O PDF do edital não foi copiado (o site do TRE bloqueia download automático): os links levam ao site do TRE.
Cores em `.pg-tre`, painel `tema: 'tre'`, prévia `assets/og/estagio-tre.jpg` e Stories `assets/stories/estagio-tre.jpg`.
**Logo do TRE-MG** enviada pelo coordenador em 18/11 (o site do TRE não deixa baixar): `assets/tre/logo-tre.webp`
(fundo azulado trocado por branco e recortada) no `.tre-marca` do topo, `assets/tre/cartao-tre.webp` (560x360) como
`imagem` do painel, e a mesma logo na prévia e no Stories.
O `nae:revisar-em` pede releitura em 25/11.

## Estágio no TJMG, Fórum da Comarca de Guanhães (no ar desde 25/11/2026)

`estagio-tjmg.html` (menu "Editais e bolsas", depois do TRE, `data-ate="2026-12-15"`) divulga o Edital nº 05/2026 da
Direção do Foro da Comarca de Guanhães (TJMG, publicado em 23/11): cadastro de reserva de estagiários de **Direito a
partir do 5º período**, incluído o Juizado Especial; bolsa de **R$ 2.674,32** + **R$ 359,10** de auxílio-transporte
mensal; 30 h semanais (6 h por dia). **Inscrição por e-mail** para gheadm@tjmg.jus.br, de **25/11 a 09/12** (edital e
cartaz; o aviso no site do TJMG diz 12/12, e a página avisa para mandar até 09/12), com a mensagem e o assunto do cartaz,
a cópia da identidade com foto e a ficha de inscrição (PDF no site do TJMG). Confirmação por e-mail até 18h de 10/12;
senão, (33) 3421-8550. **Prova em 15/12, das 8h às 12h**, no Salão do Tribunal do Júri do Fórum (Rua Artur Luiz Aguiar,
100, Acrópole); múltipla escolha e discursivas, mínimo de 50%; desempate por idade. Vedados: vínculo com advogado,
policiais, guarda municipal, mandato eletivo, servidores e auxiliares do Judiciário de MG. Logo em `assets/tjmg/`
(`logo-tjmg.webp`, `cartao-tjmg.webp`), cartaz em `assets/eventos/estagio-tjmg-2026*.webp`, cores em `.pg-tjmg`,
painel `tema: 'tjmg'`, prévia e Stories próprios. Os PDFs do edital e da ficha ficam no site do TJMG (links diretos).
O `nae:revisar-em` pede releitura em 10/12 e 16/12.

**Na mesma data (24 e 25/11):** o Estágio Institucional da UEMG voltou para a página inicial até o resultado final
(`encerra: '2026-12-14'`, `naLista: false`, `fixo: false`; pedido do coordenador: "tudo será divulgado por lá"); o INSS
informou que o prazo dos currículos terminou e as **entrevistas são em 25/11, a partir das 14h, na APS**, com os
convocados avisados por e-mail (seção `#entrevistas`, item do painel com `encerra: '2026-11-25'`, compartilhar escondido).

## Trabalhe no Vestibular UEMG 2027, atendente e fiscal (no ar desde 26/11/2026)

`vestibular-colaborador.html` (menu "Editais e bolsas", antes da Transferência, `data-ate="2027-01-03"`) divulga o edital da
**MSCONCURSOS** (Sarmento Concursos, 26/11/2026), enviado pelo coordenador: seleção por **sorteio eletrônico** de estudantes da
UEMG maiores de 18 anos, matriculados em 2026/2 (graduação ou pós stricto sensu), com comprovante de matrícula do Lyceum enviado
no cadastro (https://msconcursos.com.br/colaborador/). **Atendente presencial:** inscrições de **26 a 30/11**, treinamento virtual
em **01/12** (obrigatório), atendimento de **04 a 29/12** (inscrição presencial do vestibular), 4 h por dia no horário da Unidade,
**R$ 700 líquidos** por Pix em até 30 dias depois das inscrições + R$ 50 por plantão extra; falta sem aviso desconta R$ 50.
**Fiscal:** inscrições de **03/12 a 03/01**, prova em **17/01/2027**, turno de até 8 h, **R$ 100 líquidos** no 1º dia útil depois.
O PDF do edital **não foi publicado** (assinado digitalmente e com metadados de autoria; tirar os metadados quebraria a assinatura).
O edital chama por engano o período de 04 a 29/12 de "Vestibular UEMG 2024". Dois itens em `dados-editais.js` com
`grupo: 'vestibular-colaborador'` (atendente e fiscal), `tema: 'vestibular'`; arte, prévia e Stories feitos pelo NAE
(`assets/eventos/vestibular-colaborador*.webp`, `assets/og/` e `assets/stories/vestibular-colaborador.jpg`). Chamada em
`vestibular.html` (`.note.info`, `data-ate="2027-01-03"`). O `nae:revisar-em` pede releitura em 01/12, 03/12, 04/01 e 18/01.

## 1º Fórum Municipal de Letramento Racial (no ar desde 26/11/2026)

`letramento-racial.html` (grupo "Eventos e convites" do menu, `data-ate="2026-11-27"`) divulga o convite da Prefeitura de
Guanhães (Secretarias de Cultura e Turismo e de Assistência Social e Conselho Municipal de Promoção da Igualdade Racial),
enviado pela Direção e repassado pelo coordenador: **sexta, 27/11/2026, das 13h às 17h, na Câmara Municipal** (o convite não dá
endereço; não inventar). Programação dos cartazes, as três convidadas e o pedido da Direção ("sem prejuízo das atividades
acadêmicas já programadas"). Cartazes em `assets/eventos/letramento-racial-*.webp`, cores em `.pg-letramento`, painel
`tema: 'letramento'` (no dia, desce para os cartões fixos), aviso, novidade, busca, calendário, Stories e prévia próprios.
O `nae:revisar-em` pede releitura em 28/11; depois do evento, a página fica como registro.

**Selo do topo da inicial:** evento do calendário com `foraDaContagem: true` fica no calendário mas não vai para o selo
"É hoje / Faltam N dias" (usado na última sessão do Júri, 26/11).

## Cartões fixos: o que está perto de acontecer desce (26/11/2026)

Pedido do coordenador: "é para ir para debaixo as coisas que já estão próximas do dia de acontecimento ou fim". O
`edital-hero.js` agora aceita no item o campo **`marcos: [{ data, rotulo, hoje }]`** (prova, dia do evento, resultado): para os
cartões fixos vale o primeiro marco que ainda não passou; sem marco, vale o `encerra`. O cartão conta os dias até essa data, com o
`rotulo` do marco (ou o `rotuloPrazo`) e o texto `hoje` no dia. `fixo: false` continua tirando um item dos cartões, mas só use
quando não houver data que o estudante precise ver (COVID, Vestibular sem inscrição aberta). Item com `semContagem` entra nos
cartões se tiver um marco. Primeiro uso: Estágio na UEMG (prova 27/11, resultados 04/12 e 14/12); o VI Conecta Mente perdeu o
`fixo: false` (o dia do webinário é o `encerra`). **Evento novo com dia marcado: ponha `marcos` ou deixe o `encerra` no dia.**

**Tribunal do Júri, 26/11/2026:** a última sessão começou e o coordenador pediu para tirar a notícia: saiu do menu, o item ganhou
`naInicial: false`, o aviso terminou em 25/11, o compartilhar e as sessões saíram da página (que fica como registro, com
`nae:revisar-em` vazio). O TRE-MG também ficou com `nae:revisar-em` vazio (inscrições encerradas em 24/11, a página já se ajusta sozinha).

## VI Conecta Mente (no ar desde 19/11/2026)

Convite da COAC/PROEX aos NAEs para divulgar o webinário "Medo de fracassar e síndrome do impostor", em **04/12/2026,
das 17h às 18h30**, ao vivo pela TV UEMG, com a psicóloga Isadora Louise e apresentação de Carla Paiva; lista de presença
e certificado; inscrição pelo lets.events. Fica em `apoio.html#conecta-mente` (o mesmo `id` do V Conecta Mente, cuja seção
vencida foi trocada por esta; o item do V continua em `dados-editais.js` para "O que já aconteceu"), com o cartaz deitado
(`.cartaz-deitado`, `assets/eventos/conecta-mente-vi*.webp`). Painel com `tema: 'vinho'`, `naLista: false` e `fixo: false`;
link no grupo "Eventos e convites" do menu, aviso, novidade, busca, calendário e Stories (`assets/stories/conecta-mente-vi.jpg`).
Tudo sai em 04/12 pelo `data-ate`; o `nae:revisar-em` de `apoio.html` pede releitura em 05/12.

## Contato do NAE só em "Sobre o NAE" (decisão de 24/11/2026)

Pedido do coordenador: "tire esse Dúvidas / Fale com o NAE de todas as páginas, deixe somente em Sobre o NAE". Saíram os
cartões "Dúvidas · Fale com o NAE" e "Plantão tira-dúvidas · O NAE Guanhães ajuda você" do Vestibular, PEAES, Estágio na
UEMG, UEMG + Permanência e INSS, e as frases com o e-mail do NAE nos cartões "A quem perguntar" do ENADE e do PILA. Na
Transferência o cartão ficou só com a Secretaria Acadêmica. Os cartões de contato do próprio órgão (agência do INSS, MPMG,
TRE-MG) continuam. O contato do NAE fica em `contato.html` (grupo "Sobre o NAE"). **Página nova não ganha cartão de
plantão do NAE.**

## Decisões do coordenador em 18/11/2026 (faxina e planos)

- **Faxina:** saíram do HTML os trechos com `data-ate` vencido (Assembleia do DA de 28/10 na página do DA e na
  Mostra; Yoga da ESMU no Apoio). Os itens encerrados de `dados-editais.js` (PILA, Seminário) **ficam**: a página
  "O que já aconteceu" usa esses itens, mesmo que o `checar-eventos` diga que "já podem sair".
- **Não fazer por enquanto:** modelos dos Formulários 1, 2 e 3 das atividades complementares; kit escola do
  vestibular (o material oficial da UEMG será distribuído); atualizar a página de acessos automaticamente pela
  API do GoatCounter (melhor não guardar chave). **Canal do NAE no WhatsApp:** só em 2027, se o coordenador
  continuar na coordenação.
- **Relatório de extensão:** será atualizado a cada 15 dias; o coordenador pediu para ser lembrado.
- **Contrato do coordenador (importante):** a continuidade depende da renovação do contrato. **Corrigido pelo
  coordenador em 26/11/2026: o site enxuto começa em 01/01/2027** (não em 01/12), e só enquanto ele não for recontratado.
  Até lá o site continua como está. O site enxuto mostra só: **o que é o NAE** (Sobre o NAE e contato), **o calendário
  acadêmico de 2027**, **a página do D.A** (com as páginas do Estatuto e da Organização) e **as informações principais**;
  todo o resto não deve constar. **Lista fechada em 26/11/2026.** Ficam: Início, Sobre o NAE e contato, calendário 2027,
  D.A (`diretorio-academico`, `da-estatuto`, `da-organizacao`), Sistemas (e-mail, Lyceum, Moodle), Wi-Fi, mapa e como chegar,
  Secretaria, perguntas frequentes e Ferramentas (calculadora, cronômetro, planner). Saem: apoio psicológico, "Meu curso"
  (matriz, atividades complementares, estágio, TCC, formatura), horários, editais, estágios e eventos, avisos, novidades,
  status do projeto e acessos, vestibular. Na virada, conferir os links das perguntas frequentes, da inicial e do Sobre que
  levariam a páginas escondidas.
  **Regra atual, reforçada pelo coordenador em 28/12/2026: em 01/01/2027 o site fica enxuto e SÓ VOLTA AO NORMAL QUANDO ELE
  PEDIR no chat.** Já está preparado, sem apagar nada: `ferramentas/modo-enxuto.js` transforma a cópia que vai ao ar (dentro do
  `publicar.yml`), e o repositório continua com o site completo. Liga pela data em `ferramentas/modo-enxuto.json`
  (`ligado`, `desde`); o `publicar.yml` tem uma publicação agendada para 00h07 de 1, 2 e 3 de janeiro. As páginas que saem
  continuam abrindo por endereço direto (links já enviados não quebram), com `noindex` e o aviso "Página fora do menu".
  - **Ver antes ou conferir uma mudança:** copiar o repositório para uma pasta e rodar `node ferramentas/modo-enxuto.js --copia <pasta>`.
  - **Mexeu em `index`, `sobre`, `contato`, `calendario`, `mapa`, `perguntas-frequentes`, `404` ou `offline`?** Rode o teste
    acima: o script para com erro se não achar o trecho que troca, e aí nada é publicado.
  - **Para VOLTAR AO NORMAL (só a pedido):** `"ligado": false` no `modo-enxuto.json`, subir a `VERSAO`, resolver o que o
    `checar-eventos.js` apontar (no modo enxuto ele só olha as páginas que ficam), publicar. Rematrícula 2027/1 e Guia do
    calouro só vão ao ar depois dessa volta.
