# Visão Química

Plataforma de estudo e treino de Química, com trilhas recomendadas por etapa escolar e
seleção livre de temas. Roda na web, no Android (Capacitor) e no Windows (Electron) a
partir do mesmo build, e funciona offline.

> Estado atual (2026-12-09; versão 0.8.0): Início (o que fazer agora), Trilha (plano por etapa), Prática (477 questões originais, revisadas
> pelo Prof. Marcio Harrison dos Santos Ferreira (IFPI, Campus Paulistana)), Laboratório do Mentor (regras fixas, sem IA
> generativa), Ferramentas (tabela periódica e massa molar com dados da IUPAC, estruturas a partir
> de SMILES), backup local do progresso, créditos do projeto e controle de tamanho da fonte. A
> versão usa 90% como padrão em telas móveis e 100% em telas maiores; a preferência pode ser
> ajustada de 80% a 140% no menu "Mais". O guia progressivo e opcional oferece uma orientação
> inicial em pop-up, dicas dispensáveis na primeira visita às áreas e capítulos acessíveis pelo
> menu "Mais". O guia não escolhe etapa nem inicia sessões. O histórico está em
> [CHANGELOG.md](CHANGELOG.md).

## Downloads

- **Windows (0.8.0):** branch `app-pc`, pasta `installers/windows/`: instalador
  `Visao-Quimica-Setup-0.8.0.exe` ou versão portátil `Visao-Quimica-0.8.0-Windows-x64.7z` (Git LFS).
- **Android (0.8.0):** branch `app-mobile`, pasta `installers/android/`:
  `Visao-Quimica-0.8.0-android.apk` (APK de teste).
- **GitHub:** release `v0.7.0` contém o APK Android e os pacotes Windows; a release `v0.6.0`
  mantém os pacotes anteriores.
- Como as branches se organizam: [BRANCHES.md](BRANCHES.md).

Nenhum pacote tem assinatura digital; o APK usa a chave de depuração. As questões, o material de leitura e o
glossário foram revisados pelo Prof. Marcio Harrison dos Santos Ferreira (IFPI, Campus Paulistana); o registro está em
`src/data/revisao.json` e o histórico das revisões em [REVISAO_QUESTOES.md](REVISAO_QUESTOES.md).

## Requisitos

- Node.js 24 e npm 11
- Para o Android: Android SDK e **JDK 21** (o Capacitor 8 não compila com o JDK 17)

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor de desenvolvimento em http://localhost:3000 |
| `npm run build` | Gera o build web em `dist/` |
| `npm test` | Testes de unidade (`node --test`) |
| `npm run verificar` | Roda testes, validação de conteúdo, auditoria, build e teste de fumaça (veja [CHECKLIST.md](CHECKLIST.md)) |
| `npm run test:e2e` | Build e teste de fumaça no Electron: todas as abas, barra fixa, uma questão, ferramentas, backup em arquivo, console sem erros |
| `npm run test:android` | Copia o build para o Android e abre os arquivos do APK num Chromium em modo celular (toque, tela de Pixel 7, user agent do WebView); não substitui um aparelho |
| `npm run check:residue` | Procura resquícios do projeto de origem; sai com erro se achar algo |
| `npm run validate:content` | Valida etapas, taxonomia, questões, elementos, fórmulas (mhchem) e estruturas (SMILES) |
| `npm run sync:taxonomia` | Recalcula os campos derivados de temas e áreas depois de editar subtemas |
| `npm run atualizar:elementos` | Baixa as fontes (IUPAC/CIAAW e PubChem) e regenera `src/data/elementos.json` |
| `npm run icons` | Gera ícones e telas de abertura a partir de `assets/*.svg` |
| `npm run android:sync` | Build web e cópia para o projeto Android |
| `npm run android:apk` | APK de debug em `android/app/build/outputs/apk/debug/` |
| `npm run app:windows` | Abre o app no Electron |
| `npm run app:windows:package` | Gera o app portátil em `%LOCALAPPDATA%\Visao-Quimica\portable` |
| `npm run app:windows:installer` | Gera o instalador (Setup) e o portátil em `.7z` em `release/windows/` |

Se o `JAVA_HOME` da máquina apontar para outro JDK, defina-o só para o build do Android:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-21...'; npm run android:apk
```

## Builds e instaladores

- **Web:** `npm run build` gera `dist/` (abre de qualquer pasta, `base: './'`). Bibliotecas e
  conteúdo saem em arquivos separados (`react`, `katex`, `conteudo`). O build tem uma política de
  segurança de conteúdo (CSP) no `index.html`: scripts e conexões só do próprio app
  (`vite.config.js`). Em `npm run dev` ela fica desligada.
- **Android:** `npm run android:apk` gera um APK de debug, assinado com a chave de depuração
  (serve para teste, não para a Play Store).
- **Windows:** `npm run app:windows:package` monta o app portátil com ícone e versão no
  executável. `npm run app:windows:installer` gera, a partir dele, o instalador NSIS
  (`Visao-Quimica-Setup-<versão>.exe`, por usuário, sem pedir administrador, com atalhos e
  desinstalador) e o portátil compactado (`.7z`). Precisa do NSIS e do 7-Zip; os caminhos podem
  vir das variáveis `MAKENSIS` e `SEVEN_ZIP`. O desinstalador apaga só os arquivos que instalou.

Também dá para gerar os pacotes no GitHub, sem usar o computador: em **Actions > Gerar
instaladores > Run workflow**, escolha as plataformas. Os testes rodam antes e os arquivos ficam em
"Artifacts", no fim da página da execução, por 30 dias. O APK gerado lá usa outra chave de
depuração: o Android pode recusar a atualização por cima de um APK feito no computador, e
desinstalar o app apaga o progresso (exporte o backup antes).
A chave fixa de assinatura está pendente: veja [AGENTS.md](AGENTS.md).

Os instaladores prontos ficam nas branches `app-pc` (Windows, com Git LFS) e `app-mobile`
(Android); veja [BRANCHES.md](BRANCHES.md). Nenhum pacote tem assinatura digital: o Windows e o
Android podem mostrar avisos ou bloquear. Na máquina de build, o Controle Inteligente de
Aplicativos do Windows bloqueou o instalador 0.2.0 (o portátil abriu normalmente). Não desative
proteções do sistema para contorná-los; a solução definitiva é assinar os executáveis com um
certificado de assinatura de código.

## Dados locais e backup

Perfil, progresso por tema, pontos e histórico do Mentor são salvos no armazenamento local do
aparelho. Não há criação de conta nem envio automático desses dados. Para transferi-los, use
Perfil → Backup local: exporte um arquivo JSON, compartilhe-o manualmente ou importe-o em outro
aparelho. A mesclagem preserva o progresso existente sem duplicar respostas e mantém o formato de
backup versão 1, para compatibilidade com arquivos exportados anteriormente.

O lembrete semanal ou mensal é local e só aparece no Perfil quando o app está aberto; não agenda
notificações nem envia e-mail. O arquivo pode conter etapa escolar, desempenho e histórico do
Mentor. Se escolher e-mail na janela de compartilhamento, o provedor recebe o anexo e pode
armazená-lo.

Versões anteriores chegaram a incluir sincronização de conta e recursos conectados, removidos na
0.3.0. Esta versão não contém integração nem credenciais Firebase e não envia dados de estudo a
servidores. Dados que uma instalação antiga eventualmente tenha enviado a um serviço externo não
são apagados por esta atualização; não há configuração de serviço remoto neste repositório para
consultá-los ou removê-los.

## Identificador do app

O `applicationId` provisório é `com.exemplo.quimicaquest`. Troque-o pelo definitivo **antes
da primeira publicação** (depois disso ele não pode mudar). Ele aparece em
`capacitor.config.json`, `android/app/build.gradle` (`namespace` e `applicationId`), na
pasta `android/app/src/main/java/com/exemplo/quimicaquest/` (e no `package` do
`MainActivity.java`), em `android/app/src/main/res/values/strings.xml` e em
`electron/main.cjs` (`setAppUserModelId`).

## Conteúdo: etapas e taxonomia

- `src/data/etapas.json`: etapas escolares, com `nivel` (ordem) e `desafio` (etapas
  sugeridas como próximo passo).
- `src/data/taxonomia/*.json`: uma área por arquivo, na ordem de `meta.json`
  (Área → Tema → Subtema). Todo nó tem `id`, `nome`, `descricao`, `area`,
  `prerequisitos`, `etapasRecomendadas`, `dificuldade` (1 a 5) e `palavrasChave`.

Para editar: altere **só os subtemas** e rode `npm run sync:taxonomia`. Em temas e
áreas, `prerequisitos` (os de fora do nó), `etapasRecomendadas` (união) e `dificuldade`
(a menor) são calculados. Depois, `npm run validate:content`. O validador também exige que
nenhum pré-requisito seja recomendado só para uma etapa posterior à do subtema.

O recomendador (`src/domain/recomendador.js`) é determinístico e local: trilha em ordem
topológica dos pré-requisitos; "Revisão" para a base de etapas anteriores e para temas com
acerto abaixo de 60% (com pelo menos 3 respostas); "Desafio" para temas da etapa seguinte
cujos pré-requisitos já estão ao alcance. Acerto de 80% ou mais conta como concluído.

## Banco de questões

Um arquivo por área em `src/data/questoes/<area>.json`, registrado em
`src/data/questoes/index.js`. Todas as questões são originais; `"revisado": true` indica revisão de
professor (revisor em `src/data/revisao.json`). Campos comuns: `id`, `temaId`
(um subtema), `etapa`, `dificuldade`, `tipo`, `enunciado`, `gabarito`, `resolucaoPassoAPasso`,
`dica`, `errosComuns` e `revisado`.

| Tipo | Campos próprios | Gabarito |
|---|---|---|
| `multipla-escolha` | `alternativas` (3 a 5) | id da alternativa |
| `numerica` | `verificacao` (expressão que recalcula o gabarito) | `{ valor, unidade, tolerancia?, exigirUnidade? }` |
| `balanceamento` | `equacao: { reagentes, produtos }` | coeficientes, nos menores inteiros |
| `nomenclatura` | `direcao` (`nome-para-formula` ou `formula-para-nome`) | `{ formula, nomes }` |
| `associacao` | `itens`, `opcoes` | `{ item: opcao }` |
| `ordenacao` | `itens`, `criterio` | lista de ids na ordem certa |
| `tabela-periodica` | | `{ simbolos }` |

Qualquer questão pode ter o campo opcional `estrutura: { smiles, formula }`: a estrutura é
desenhada abaixo do enunciado. O texto para leitores de tela traz só a fórmula molecular, para
não entregar o nome do composto.

Fórmulas no texto usam a sintaxe mhchem (`\ce{H2SO4}`, `\ce{Fe^{3+}}`). Erros comuns com o
campo `resposta` são reconhecidos automaticamente quando o estudante dá aquela resposta.

### Guia de ênfase nos textos de estudo

Vale para enunciados, alternativas, dicas, resoluções, erros comuns, material de leitura e
explicações do glossário (tudo o que passa por `ChemText`). A marcação é lida por
`splitRico` em `src/domain/textoQuimico.js`, e os testes de `src/domain/textoRico.test.js`
conferem se ela está fechada e se cada expressão é aceita pelo KaTeX.

| Recurso | Quando usar | Como escrever |
|---|---|---|
| **Negrito** | O termo-chave no ponto em que é definido (uma vez por seção) e a negação que muda a pergunta | `chamadas **alótropos**`, `Qual destes métodos **não** serve` |
| *Itálico* | Símbolo de grandeza ou constante no texto (o Δ, os números e as unidades ficam retos); termo estrangeiro; nome científico; prefixos *cis*, *trans*, *orto*, *meta*, *para* | `*PV* = *nRT*`, `Δ*H* < 0`, `*Kc*`, `*spin*`, `*cis*-but-2-eno` |
| Expressão | Fórmula com fração, expoente literal ou índice que o texto simples não mostra bem | `\(K_p = K_c(RT)^{\Delta n}\)`; vírgula decimal como `{,}` |
| Fórmula química | Substâncias, íons e equações | `\ce{H2O}` |
| Aspas “ ” | Apelido, metáfora ou fala citada | “pudim de passas” |
| Asterisco literal | Quando o próprio `*` faz parte do texto | `C\*` |

Não usar: caixa alta para destacar, sublinhado (no app ele indica termo do glossário ou
ação) e cor no texto do conteúdo (a cor fica com a interface e sempre acompanha ícone ou
rótulo: verde = correto, rosa = incorreto, âmbar = erro comum, azul = Mentor e glossário).
Títulos de seção, `criterio`, `opcoes` de associação e `termo`/`sinonimo` do glossário
aparecem sem formatação e não podem ter marcação.

## Dados dos elementos

`src/data/elementos.json` traz os 118 elementos e, em `meta.fontes`, a origem e a data de
consulta de cada dado:

- **Massa atômica:** pesos atômicos padrão abreviados da IUPAC/CIAAW
  (https://www.ciaaw.org/abridged-atomic-weights.htm). Os elementos radioativos sem peso padrão
  usam o número de massa do isótopo mais estável, entre colchetes, como em [97] para o tecnécio.
- **Eletronegatividade (Pauling) e configuração eletrônica:** PubChem.
- Grupo, período e bloco são calculados a partir do número atômico
  (`src/domain/tabelaPeriodica.js`).

Para atualizar, rode `npm run atualizar:elementos`, confira a diferença no git e rode
`npm run validate:content`.

## Estruturas moleculares (SMILES)

Desenhadas com a [smiles-drawer](https://github.com/reymond-group/smilesDrawer) 2.4.1 (MIT),
que entra no build num arquivo próprio e só é carregada quando uma estrutura aparece; nada vem
da internet. As cores seguem o tema claro ou escuro, e cada átomo diferente de carbono aparece
com o símbolo escrito.

- `src/data/estruturas.json`: galeria de exemplos da tela Ferramentas → Estruturas, onde também
  se pode digitar um SMILES e ver a fórmula molecular e a massa molar.
- `npm run validate:content` confere todo SMILES (galeria e questões) e exige que a fórmula
  informada tenha a mesma composição da fórmula calculada a partir do SMILES.
- A orientação espacial (estereoquímica) não é desenhada nos exemplos.

## Dependências e vulnerabilidades

`npm audit` deve ficar em zero, inclusive nas ferramentas de desenvolvimento (`npm run verificar`
confere). Quando uma dependência indireta corrigida ainda não chegou ao pacote que a usa, ela é
fixada em `overrides` no `package.json`, depois de conferir que a parte usada é compatível:

| Pacote | Versão forçada | Usado por | O que é usado |
|---|---|---|---|
| `glob` | 14.0.2 | dependências indiretas | CLI de build |
| `minimatch` | 11.0.1 | dependências indiretas | correspondência de caminhos |

Os overrides podem ser retirados quando as dependências de origem trouxerem versões corrigidas
(`npm ls <pacote>` e `npm audit`).

## Estrutura

```
src/
  app/          casca do app, navegação, tema, estado do estudante
  components/   interface genérica, fundo, indicadores, escolha de etapa
  screens/      telas dos módulos
  data/         etapas e taxonomia (JSON versionado)
  domain/       taxonomia, recomendador, progresso, perfil, validação
  platform/     armazenamento local e integrações do aparelho
assets/         SVGs do ícone e da tela de abertura
electron/       janela do Windows
scripts/        tema claro, ícones, empacotamento e instalador Windows, validação, busca de resquícios
tests/e2e/      fumaça do build e teste Android em modo celular
```

Todas as chaves do `localStorage` usam o prefixo `visao-quimica:` (`src/platform/storage.js`).
