# Registro de alterações

Todas as mudanças relevantes do Visão Química ficam registradas aqui, com a data (AAAA-MM-DD).
Formato inspirado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem
[SemVer](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado
- Workflow do GitHub Actions "Gerar instaladores" (`.github/workflows/instaladores.yml`), que gera
  sob demanda o APK, os pacotes do Windows e a versão web.

## [0.8.0] - 2026-12-09

### Adicionado
- Guia de ênfase nos textos de estudo: negrito para termos-chave e negações, itálico para
  grandezas, termos estrangeiros e prefixos *cis*/*trans*, e expressões matemáticas no KaTeX.
  Aplicado às 477 questões, às 171 leituras e ao glossário.
- Revisão de professor: questões, leituras e glossário revisados pelo Prof. Marcio Harrison dos Santos Ferreira (IFPI, Campus Paulistana), com o nome no
  material de leitura e em "Sobre e créditos".
- Créditos do projeto em "Sobre e créditos": Maria do Carmo Sá da Silva (idealização do projeto e
  teste com estudantes), DiamondDust01 (desenvolvimento) e o professor revisor do conteúdo.

### Alterado
- Notas pequenas e o nome da área com mais contraste (WCAG AA) nos temas claro e escuro.
- O material de leitura marca as palavras do glossário de qualquer lugar em que for aberto.

### Corrigido
- O balão do glossário recebe o foco ao abrir, e Esc fecha só o balão.

## [0.7.0] - 2026-11-25

### Adicionado
- Guia de uso opcional e progressivo: oferta de orientação breve em um pop-up antes da escolha de
  etapa, dicas contextuais dispensáveis na primeira visita às áreas e índice de capítulos
  acessível pelo menu "Mais" ou pela Ajuda. O guia não escolhe etapa nem inicia sessões; capítulos
  que dependem de uma etapa ou da liberação do Mentor ficam indisponíveis até o requisito ser
  atendido.
- Controle de tamanho da fonte no fim do menu "Mais", com ajustes de 80% a 140% e preferência
  salva neste aparelho. Sem preferência salva, o padrão é 90% em telas móveis e 100% em telas
  maiores; apagar os dados do aparelho também restaura o padrão correspondente à tela.

### Alterado
- No celular, o cartão do tema sugerido na tela de boas-vindas apresenta o título e o resumo em
  toda a largura disponível, com o botão abaixo do texto. Em telas maiores, texto e botão ficam
  lado a lado.
- A oferta de orientação inicial aparece em um pop-up separado da tela de boas-vindas. Ela pode
  ser fechada pelo botão, por "Agora não", por Esc ou tocando fora do diálogo.

### Distribuição
- Android atualizado para 0.7.0 (versionCode 10) e Windows atualizado para 0.7.0. APK, instalador
  NSIS e versão portátil gerados, validados e publicados; o instalador foi instalado e removido
  em diretório temporário de teste, e o portátil foi extraído e executado com sucesso.

## [0.6.0] - 2026-11-24

### Adicionado
- Glossário embutido nas questões: 180 palavras menos comuns (vidrarias, processos, nomes de
  cientistas, termos de cada área) ficam com sublinhado pontilhado. Ao tocar numa delas, um balão
  pergunta se o estudante quer a explicação e, em "Sim, explicar", mostra o significado e, quando
  houver, outro nome para o termo. Funciona no enunciado, nas alternativas, nos itens, na ajuda do
  Mentor e na resolução, e não desconta pontos.
- Para não entregar o gabarito, o termo que é o próprio assunto cobrado na questão (como
  "destilação" em Separação de misturas) só ganha explicação depois da resposta. O guia de uso e
  a tela Ajuda explicam o glossário.
- Confirmação antes de estudar: escolher um tema em qualquer lugar (Início, Trilha, Prática,
  Mentor, temas rápidos e "repetir") abre um pop-up com o tema, a área, a dificuldade, quantas
  questões vêm e, se houver, a base que ainda não foi praticada. A sessão só começa em
  "Sim, começar"; "Cancelar", Esc ou um toque fora desistem.
- Aviso quando falta escolher: "Começar sessão" sem tema marcado, na Prática, e "Ver minha
  trilha" sem etapa marcada, na tela de boas-vindas, deixaram de ser botões que não respondem.
  O toque agora mostra o que é preciso escolher primeiro, e a barra da Prática diz "Nenhum tema
  escolhido" enquanto não houver seleção.

- Relógio do tempo de estudo nas sessões de questões. Ele pausa quando o app fica em segundo
  plano, e o total aparece no resultado da sessão (com a média por questão) e no cartão "Última
  sessão" do Início.
- Material de leitura por subtema, para quem não conhece o conteúdo: "Não sei este conteúdo" na
  questão, "Ler o material antes" na confirmação da sessão e "Ler" na Trilha. Cada texto tem
  introdução, explicação em duas partes, um exemplo e os pontos para lembrar, com fórmulas
  renderizadas. Há um texto para cada um dos 171 subtemas, das 20 áreas (textos originais,
  ainda sem revisão de professor). Ler não desconta pontos.

- Tema sugerido em destaque na tela de boas-vindas: "Reações endotérmicas e exotérmicas"
  (2ª série, 9 questões), com um resumo do assunto e o botão "Estudar este tema". É só uma
  sugestão: o app mostra o que vem e pede confirmação antes de começar, e nada é salvo no perfil.
  Na lista de temas rápidos, ele aparece com o selo "Sugerido".

### Alterado
- Cada aba agora tem uma função própria, dita no topo da tela como uma pergunta: Início ("o que
  eu faço agora?"), Trilha ("qual é o plano da minha série?"), Prática ("quero escolher qualquer
  tema") e Laboratório do Mentor ("onde eu estou errando?"). Saíram os textos "Passo 2" e
  "Passo 3", que se repetiam nas três primeiras abas.
- A aba Fundamentos passou a se chamar Trilha, no computador e no celular, para não se confundir
  com a área de conteúdo Fundamentos.
- O Início virou um painel: "Praticar agora" começa direto a sessão do próximo tema da trilha, e
  abaixo aparecem a última sessão (para repetir os temas) e as sugestões do Mentor. Os atalhos
  de ferramentas, que repetiam o menu "Mais", saíram.
- Na Trilha, o próximo tema deixou de ser um cartão separado, repetido do Início: ele aparece
  marcado com o selo "Próximo" dentro da própria lista.
- A sessão de questões abre numa tela própria, por cima da aba de onde o estudante começou
  (Início, Trilha, Prática ou Mentor), e no fim volta para ela. Praticar a partir da Trilha não
  leva mais para a aba Prática, que fica só para a escolha livre de temas.
- A tela de boas-vindas pergunta "Como você quer estudar?" e mostra três caminhos, com a cor da
  aba aonde cada um leva: seguir a trilha da série, escolher temas livremente ou começar já por
  um tema rápido. Ela também avisa que o Laboratório do Mentor aparece depois dos primeiros erros.
- O guia de uso e a tela Ajuda explicam para que serve cada módulo.

### Distribuição
- Versão do app e do Android atualizada para 0.6.0 (versionCode 9). Pacotes Windows e APK
  gerados para esta versão; o APK e o arquivo portátil passaram pela verificação de integridade.

## [0.5.0] - 2026-11-23

### Adicionado
- Painel "Temas rápidos" na tela de boas-vindas: quem não quer escolher a etapa começa direto uma
  sessão curta (9 questões) em um de seis temas, com a série de referência indicada, como
  "2ª série · Reações endotérmicas e exotérmicas". Nada é salvo no perfil; o progresso das
  respostas fica registrado normalmente.
- Tutorial do Laboratório do Mentor, com 4 passos, que abre uma vez quando o Mentor é liberado.
  Ele espera a sessão de questões terminar, aparece sobre o resultado destacando a aba nova e,
  em "Próximo", mostra o Laboratório.

### Alterado
- O Laboratório do Mentor fica oculto até ter o que sugerir: um tema com acerto abaixo de 60%
  (depois de 3 respostas), um padrão de erro repetido ou 2 erros recentes no mesmo tema. A aba
  aparece na hora em que isso acontece e continua liberada depois. Apagar os dados do aparelho
  esconde a aba de novo.
- O guia de uso acompanha a liberação: antes dela, pula os passos do Laboratório e explica
  quando o Mentor aparece; depois, mostra os quatro módulos. A tela Ajuda também explica isso.
- A Prática e o Laboratório do Mentor funcionam sem etapa escolhida (a Prática como Estudo
  livre). Só Início e Fundamentos pedem a etapa primeiro.
- Cada área do app ganhou uma cor própria, repetida na aba (e no ícone da barra do celular), no
  filete do título da tela e no grupo do menu "Mais": Início verde-azulado, Fundamentos anil,
  Prática laranja, Laboratório do Mentor magenta, Ferramentas verde-lima, Meus dados amarelo e
  Ajuda azul-céu. O botão "Mais" assume a cor da tela que ele abriu, e "Apagar dados" tem ícone
  de alerta.
- Em Fundamentos, cada lista tem sua cor na marca do título e na borda dos temas: Revisão em
  âmbar, Recomendados em anil, Desafio em violeta e Concluídos em verde.
- Os atalhos do Início usam a cor da área de destino.
- Versão do app e do Android atualizada para 0.5.0 (versionCode 8). Pacotes Windows e APK 0.5.0
  gerados.

### Corrigido
- Abrir Tabela periódica, Massa molar ou Estruturas pelo "Mais" vindo de uma tela rolada deixava
  a página rolada para baixo; agora Ferramentas abre no topo.

## [0.4.1] - 2026-11-20

### Corrigido
- No primeiro uso, antes de escolher a etapa, a barra superior não some mais: as quatro abas e o
  "Mais" (e, no celular, a barra de baixo) ficam visíveis desde a abertura. As abas de estudo
  levam à escolha da etapa; Ferramentas, Perfil (incluindo importar backup) e Ajuda abrem
  direto pelo "Mais". Só o guia de uso fica bloqueado até a etapa ser escolhida.

### Alterado
- Versão do app e do Android atualizada para 0.4.1 (versionCode 7). Pacotes Windows e APK 0.4.1
  gerados.

## [0.4.0] - 2026-11-16

### Alterado
- Menu simplificado sem remover nada: o cabeçalho mostra só as quatro abas e um botão "Mais"
  (no celular, o quinto botão da barra de baixo). O "Mais" agrupa Ferramentas (tabela periódica,
  massa molar, estruturas), Meus dados (etapa e pontos, backup, apagar dados), Ajuda (guia de uso,
  regras e níveis, créditos) e Aparência (tema). Cada item abre direto na seção certa, e nenhum
  destino fica a mais de três toques.
- Início ganhou atalhos para as ferramentas e o backup. Antes da escolha da etapa, ajuda e tema
  continuam no cabeçalho.
- Guia de uso atualizado: apresenta os atalhos, o botão "Mais" e abre o menu para explicá-lo.
- Versão do app e do Android atualizada para 0.4.0 (versionCode 6). Pacotes Windows 0.4.0 gerados.

### Adicionado
- Guia de uso: contorna cada elemento da tela e explica, num pop-up, para que serve (29 passos por
  Início, Fundamentos, Prática com sessão de exemplo, Laboratório, Ferramentas e Perfil). Abre pelo
  menu "Mais", pela tela de Ajuda ou pelo convite na primeira visita ao Início;
  navega por botões, setas do teclado e Esc, e funciona nos temas claro e escuro e no celular.

## [0.3.1] - 2026-11-11

### Corrigido
- Backup editado à mão ou registro do Mentor com itens malformados (nulos, fora do formato) não
  derruba mais o Laboratório nem a importação; esses itens são ignorados.
- Teste de fumaça do Electron atualizado para a navegação simplificada (4 abas, botão de ajuda).

### Alterado
- Versão do app e do Android atualizada para 0.3.1 (versionCode 5). Pacotes Windows 0.3.1 gerados.

## [0.3.0] - 2026-11-02

### Removido
- Multiplayer, salas locais/online, pareamento entre aparelhos e os serviços, telas, testes e
  configurações Firebase associados. O app não cria conta nem conecta a um backend.

### Alterado
- Perfil e progresso permanecem no aparelho; o backup local mantém compatibilidade com arquivos
  versão 1, permite compartilhamento manual e oferece lembretes semanais ou mensais sem envio ou
  notificação em segundo plano.
- Removido o plugin Google Services do build Android e restringidas as conexões do app ao próprio
  aplicativo pela CSP.
- Atualizada a versão do app e do Android para 0.3.0 (versionCode 4).
- README e checklist descrevem o produto sem multiplayer/Firebase.

## [0.2.1] - 2026-11-02

### Adicionado
- Acesso à tela "Como funciona" pelo ícone de informação ao lado do seletor de tema.
- Créditos e atalhos para desenvolvedores, IFPI, conteúdos de Química e apoio a professores.

### Alterado
- Atualizados os metadados para a versão 0.2.1 e o código da versão Android para 3.
- O servidor de desenvolvimento ignora os instaladores das branches de distribuição.

## [0.2.0] - 2026-10-26

### Adicionado
- Conta sem dados pessoais (Perfil → Conta e backup): código de acesso de 20 caracteres no lugar
  de e-mail e senha; progresso cifrado no aparelho (AES-GCM, chave por PBKDF2) e guardado num
  endereço que é o hash do código. Sincroniza sozinho, mescla sem contar nada duas vezes e permite
  sair, apagar a conta da nuvem e salvar o código em arquivo.
- Backup do progresso em arquivo (exportar e importar), que funciona sem servidor.
- Regras do Firestore para `contas/{id}`: endereço de 64 caracteres hexadecimais, só os campos
  cifrados, tamanho limitado, data do servidor e listagem proibida (3 testes novos; 15 no total).
- `npm run test:nuvem`: com o Firebase emulado, testa a conta entre aparelhos, o login que volta
  depois de falha de rede e o pareamento P2P entre três alunos numa sala (22 verificações).
- `npm run verificar` e `CHECKLIST.md`: todas as checagens com o tempo de cada uma, etapas
  independentes em paralelo, build reaproveitado quando a entrada não muda e orçamento de tamanho
  por arquivo JavaScript.
- `REVISAO_QUESTOES.md`: revisão das 477 questões por IA (ver "Corrigido").
- `npm run test:android`: abre os arquivos que vão no APK num Chromium em modo celular Android
  (toque real, tela de Pixel 7, user agent do WebView, ponte do Capacitor simulada): 16
  verificações, entre elas navegação pela barra inferior, uma questão respondida por toque,
  estrutura molecular e o painel de conta.
- Teste de fumaça: barra fixa ao rolar e backup em arquivo (download real e importação), com 18
  verificações no total.

### Alterado
- A barra superior (Início, Fundamentos, Prática...) fica fixa no topo ao rolar a página.
- O login anônimo tenta de novo sozinho depois de uma falha de rede (3, 10, 30 e 60 s, e assim
  que a rede volta). Antes, só reabrindo o app.
- Atualizados `firebase-tools` 14 → 15.33.0 e `sharp` 0.34 → 0.35.5; `overrides` para
  `basic-ftp`, `@opentelemetry/core`, `uuid` e `@grpc/grpc-js`. `npm audit`: de 16
  vulnerabilidades (1 crítica, 7 altas) para zero, inclusive nas ferramentas de desenvolvimento.
- Emuladores do Firebase num cache só deste projeto (`.cache/emuladores`), para não disputar
  arquivos com emuladores de outros projetos.
- O servidor de desenvolvimento não vigia mais `.cache`, `release`, `android` e `dist`.
- "Como funciona" e Perfil explicam a conta e o backup.

### Corrigido
- Oito textos de questões, sem mudança de gabarito: data do modelo de Thomson (1904), mistura
  azeotrópica água-etanol, gases nobres no tempo de Mendeleev, raio do argônio, pressão padrão da
  IUPAC (1 bar), definição do zero absoluto e "ambientação" de vidrarias.
- O servidor de desenvolvimento caía quando o emulador do Firestore travava um arquivo em `.cache`.

### Conferido
- Pareamento entre aparelhos: três alunos em sessões separadas se conectam diretamente (WebRTC),
  cada um vê os outros dois, com ping de 4 a 6 ms; três canais de sinalização no Firestore.
- Android: os arquivos do APK testados num Chromium em modo celular Android (`test:android`). O
  emulador Android não roda nesta máquina: a virtualização está desligada no firmware (BIOS), e o
  emulador x86 exige aceleração por hardware.
- Windows: o app portátil 0.2.0 abre normalmente. O instalador 0.2.0, gerado pelo mesmo script
  que passou no teste completo na 0.1.0, não pôde ser executado aqui: o Controle Inteligente de
  Aplicativos do Windows bloqueou o arquivo sem assinatura (evento 3077 do Code Integrity).

## [0.1.0] - 2026-10-26

Primeira versão, construída em sete fases a partir da estrutura técnica de outro projeto (só a
arquitetura foi reaproveitada; nenhum conteúdo dele permanece, conferido por
`npm run check:residue`).

### Finalização (2026-10-26)
- `npm run test:e2e`: teste de fumaça do build no Electron (CSP presente, escolha de etapa, seis
  abas, questão com estrutura corrigida, tabela periódica, massa molar, estruturas e console sem
  erros nem avisos).
- `BRANCHES.md`: branches `main` (geral), `app-pc` (instaladores do Windows, com Git LFS) e
  `app-mobile` (APK). README com a seção de downloads.
- Repositório publicado no GitHub com as três branches.

### Fase 7: estruturas moleculares com SMILES (concluída em 2026-10-26)
- `smiles-drawer` 2.4.1 (versão exata), carregada sob demanda num arquivo próprio do build
  (196 kB); sem acesso à rede e compatível com a CSP.
- Ferramentas → Estruturas: galeria com 14 moléculas (`src/data/estruturas.json`), campo livre de
  SMILES, fórmula molecular e massa molar calculadas a partir da estrutura. Cores próprias para os
  temas claro e escuro; mesma escala de desenho para todas as moléculas.
- Campo opcional `estrutura: { smiles, formula }` nas questões, desenhado abaixo do enunciado.
  Adicionado em 14 questões de Química Orgânica (cadeias, funções, nomenclatura, isomeria óptica,
  adição).
- `npm run validate:content` ganhou a seção "Estruturas (SMILES)": SMILES válido e fórmula igual à
  calculada. SMILES com anel aberto ("C1CC") ou ligação sem átomo no fim ("C=") são recusados,
  porque a biblioteca os aceitaria desenhando outra molécula.
- Testes: 5 novos (120 no total). Conferido no Electron: galeria, troca de tema, SMILES inválido,
  questões com estrutura e tela de celular, sem erros no console.

### Fase 6: builds web, Android e Windows (concluída em 2026-10-26)
- Web: o pacote único de 1,8 MB foi dividido em `react`, `katex`, `firebase`, `conteudo` e o
  código do app (o maior arquivo tem 673 kB), e o aviso de tamanho do Vite foi ajustado.
- Política de segurança de conteúdo (CSP) no build: scripts e estilos só do próprio app, rede só
  para o Firebase, `object-src 'none'`. Some o aviso de segurança do Electron. O modo de
  desenvolvimento continua sem CSP.
- Windows: o executável ganhou o ícone do app e os dados de versão (`rcedit` 5.0.2, ícone
  `assets/icon.ico` gerado por `npm run icons`).
- Windows: `npm run app:windows:installer` gera o instalador NSIS (por usuário, atalhos no menu
  Iniciar e na área de trabalho, desinstalador que apaga só o que instalou) e o portátil em `.7z`.
- Conferido: todas as abas, as 7 formas de resposta, a tabela periódica e uma sala local com
  professor e dois alunos no build com CSP, sem erros nem avisos no console; APK de debug
  (`com.exemplo.quimicaquest`, 0.1.0, 5,9 MB) com o build e a CSP dentro; instalador testado em
  modo silencioso numa pasta temporária (instalou, abriu a janela, desinstalou e manteve um
  arquivo do usuário que estava na pasta).
- Não conferido: o APK num aparelho ou emulador (a máquina de build não tem virtualização).

### Fase 5: Laboratório do Mentor e Desafios em sala (concluída em 2026-10-26)
- Mentor por regras fixas, sem IA generativa e sem enviar nada para fora do aparelho:
  - ajuda em três níveis na Prática (estratégia do tipo de questão, dica da questão, primeiro
    passo da resolução); cada nível usado desconta 25% dos pontos da questão;
  - detecção de padrões de erro: conversão de unidades, potência de 10, sinal trocado, divisão
    invertida, fator de proporção, kelvin/Celsius, unidade de outra grandeza, balanceamento não
    simplificado, átomos ou carga não conservados, sufixo de nomenclatura trocado, índices da
    fórmula, grupo ou período errados na tabela;
  - tela Laboratório do Mentor com os padrões mais frequentes e sugestões de revisão (temas
    com acerto baixo, a base deles e temas ligados a erros repetidos), com botão para praticar.
- Pontuação (10 × dificuldade por acerto) e níveis (Átomo a Laboratório), mostrados no Início e
  no Perfil; "Como funciona" descreve pontuação, níveis, progresso e salas.
- Desafios em sala:
  - o professor escolhe temas, número de questões, tempo e limites de participantes; as
    questões são sorteadas uma vez e todos respondem as mesmas;
  - entrada por código ou QR, apelido sorteado, espera, relógio, ranking ao vivo (pontos,
    acertos, ordem de chegada), encerramento manual ou por tempo e resultado em CSV só com
    apelidos;
  - sem ajuda do Mentor na sala; pareamento P2P (WebRTC) com medição de ping quando há Firebase;
  - funciona com Firestore e, sem servidor, como demonstração entre abas do mesmo navegador.
- Regras do Firestore: pontuação do participante limitada a 0–1000; leitura da lista de
  participantes separada da leitura de um registro (`list` só para quem está na sala e para o
  host). Antes de entrar, o aluno vê a contagem de participantes que o host mantém na sala.
- Testado de ponta a ponta com professor e dois alunos no modo local e com os emuladores do
  Firebase (Auth e Firestore). O teste com emulador encontrou e permitiu corrigir a leitura da
  lista de participantes antes de o aluno entrar, que as regras bloqueavam.

### Fase 4: recursos de Química (concluída em 2026-10-26)
- Fórmulas renderizadas com KaTeX 0.18.11 e a extensão mhchem (`\ce{...}`), com saída em MathML
  para leitores de tela. Fontes e estilos entram no build: nada é baixado em tempo de execução.
- `src/data/elementos.json`: 118 elementos com número atômico, símbolo, nome em português,
  massa atômica, categoria, eletronegatividade de Pauling e configuração eletrônica.
  - Massas: pesos atômicos padrão abreviados 2024 da IUPAC/CIAAW (84 elementos) e, para os 34
    radioativos, o número de massa do isótopo mais estável (NUBASE2020, compilado pela CIAAW).
  - Eletronegatividade e configuração: PubChem (NIH).
  - Fontes, endereços e data de consulta (2026-10-26) registrados no próprio arquivo.
  - `npm run atualizar:elementos` baixa as fontes de novo e regenera o arquivo; a regeneração
    feita para conferir produziu dados idênticos.
- Tabela periódica interativa em Ferramentas: navegação por setas, categoria em texto e na
  legenda (não só pela cor), destaque por categoria, painel de detalhes e rolagem horizontal
  própria no celular.
- Questões do tipo tabela periódica respondidas clicando na tabela (detalhes ocultos para não
  entregar a resposta) ou digitando o símbolo.
- Calculadora de massa molar com contribuição por elemento, aviso para elementos radioativos e
  suporte a parênteses, colchetes, cargas e hidratos.
- `npm run validate:content` ganhou as seções "Elementos" (118 elementos, símbolos, elétrons da
  configuração = Z, categoria coerente com o grupo, fontes com data) e "Fórmulas (mhchem)": os
  647 trechos `\ce{...}` do conteúdo são aceitos pelo mhchem em modo estrito.
- Corrigido: a regra global `div { min-width: 0 }` ficava fora das camadas do Tailwind 4 e
  anulava classes como `min-w-*`. As regras de elemento foram para `@layer base`.

### Fase 3: seleção de temas, Prática e banco de questões (concluída em 2026-10-26)

#### 2026-10-26
- Banco de questões completo: lotes 2 a 20, cobrindo as 20 áreas. Total: 477 questões, todas
  originais e com `"revisado": false` (3 por subtema de Fundamental II e Médio, 1 por subtema
  só de Técnico, Superior ou Olimpíadas de Química). `npm run validate:content` sem erros e sem
  avisos.
- Corrigido: a sessão quebrava (tela vazia, "r.map is not a function") quando uma questão de
  ordenação vinha logo depois de outro tipo, porque a resposta anterior ainda estava no estado.
  Cada questão agora é um componente próprio, recriado a cada troca (`key={question.id}`).
- Texto de uma questão de poluição reescrito para não disparar o aviso de termo sensível
  ("crescimento acelerado de algas").
- `CHANGELOG.md` criado; README com o estado atual datado e o formato do banco de questões.
- Tela Prática: busca, filtros (etapa, dificuldade, situação), seleção múltipla por área, tema
  e subtema, progresso por tema e por área, e aviso de pré-requisitos não estudados (sem bloquear).
- Sessão de questões: dica opcional, correção imediata, erro comum detectado, resposta esperada,
  resolução passo a passo e resultado por subtema; o progresso é gravado a cada resposta.
- Botões "Praticar" em Fundamentos e no Início.
- Validador: tolerância numérica `absoluta: 0` passa a ser aceita (respostas inteiras exatas).
- Os indicadores flutuantes de conexão e versão ficam ocultos na Prática, onde cobriam a barra
  de seleção.

#### 2026-10-25
- Motor de correção com 7 tipos: múltipla escolha, numérica (tolerância e conversão de
  unidades; campo `exigirUnidade` para questões de conversão), balanceamento (conservação de
  átomos e carga, menores inteiros), nomenclatura nos dois sentidos, associação, ordenação e
  tabela periódica.
- Bibliotecas: leitura de fórmulas químicas (`src/domain/formula.js`), unidades
  (`src/domain/unidades.js`), avaliador de expressões sem `eval` (`src/domain/expressao.js`) e
  formatador provisório de `\ce{...}` (`src/domain/textoQuimico.js`).
- `npm run validate:content` passa a validar questões: esquema, IDs únicos, `temaId` existente,
  etapa compatível com o subtema, gabarito aceito pelo próprio corretor, equações balanceadas,
  conferência das contas pela expressão `verificacao` e cobertura mínima (3 questões por subtema
  de Fundamental II e Médio; 1 nos demais).
- Lote 1 do banco de questões: Fundamentos (39 questões).

### Fase 2: taxonomia, perfil escolar e recomendador (2026-10-25)
- Taxonomia em JSON versionado: 20 áreas, 62 temas, 171 subtemas (`src/data/taxonomia/`).
- Etapas escolares (`src/data/etapas.json`), com observação sobre a BNCC do Ensino Médio.
- `npm run sync:taxonomia` (campos derivados de temas e áreas) e validação da taxonomia
  (IDs, pré-requisitos, ciclos, etapas, coerência entre etapas de pré-requisitos).
- Recomendador determinístico: Recomendados, Revisão, Desafio e trilha em ordem topológica,
  priorizando temas com acerto baixo e o caminho até eles.
- Escolha de etapa no primeiro uso, tela de Perfil (trocar etapa, apagar dados do aparelho)
  e tela Fundamentos com a trilha.

### Fase 1: limpeza e rebranding (2026-10-25)
- Projeto novo em `quimica-quest/`, com repositório git próprio; o projeto de origem não foi
  alterado.
- Nome Visão Química; applicationId provisório `com.exemplo.quimicaquest` (trocar antes da
  primeira publicação).
- Infraestrutura reaproveitada: Vite, React, Tailwind, temas claro/escuro, Firebase opcional
  com login anônimo, salas com escritor único, pareamento P2P, indicadores de rede.
- Coleções novas no Firestore (`salas`, `participantes`, `sinais`) e regras testadas no
  emulador (`npm run test:rules`, portas 8180 e 9199).
- Ícone, tela de abertura e projeto Android recriado; empacotamento portátil do Windows.
- `npm run check:residue` para detectar resquícios do projeto de origem.
- Fontes do sistema no lugar de fontes baixadas da internet (o app funciona offline).
