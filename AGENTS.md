# Notas para quem for mexer no projeto (pessoas e IAs)

Comece pelo [README.md](README.md) (comandos e estrutura) e pelo [BRANCHES.md](BRANCHES.md)
(`main`, `app-pc` e `app-mobile`). Antes de entregar uma mudança, rode `npm run verificar`.

## Pendência: chave fixa de assinatura do Android

**Situação em 2026-12-25: a chave já está guardada no GitHub, mas o workflow ainda não a usa.**

- O Android só atualiza um app instalado se o APK novo tiver a **mesma chave de assinatura**.
- Os APKs publicados em `app-mobile` (0.2.0 a 0.8.0) usam a mesma chave de depuração, a do
  computador do desenvolvedor: `~/.android/debug.keystore`. SHA-256 do certificado:
  `24fe5d34359f371e5da5249b92711f00c64eb5ada14057ca6051205b18ceed3e`.
- Essa chave está, em base64, no *secret* `ANDROID_DEBUG_KEYSTORE_BASE64` do repositório (Settings >
  Secrets and variables > Actions). O GitHub não deixa ler um secret de volta, só usá-lo num
  workflow. Por isso **ele não serve de backup**: guarde também uma cópia do arquivo.
- O workflow "Gerar instaladores" (`.github/workflows/instaladores.yml`) ainda não usa o secret. O
  APK dele sai com outra chave, que pode mudar a cada execução, e o celular pode recusar a
  atualização.
- Desinstalar o app para contornar isso **apaga o progresso de estudo**. Antes, exporte em
  Perfil → Backup local.

Enquanto isso não for resolvido, gere no computador de sempre (`npm run android:apk`) os APKs que
vão atualizar um app já instalado, e não apague o `debug.keystore`.

**Nunca coloque a chave num arquivo do repositório, que é público.** Para publicar na Play Store, a
chave de depuração não serve: é preciso criar uma de lançamento e trocar o `applicationId`
provisório (veja "Identificador do app" no README).

### Prompt para pedir a uma IA

Copie o texto abaixo para a IA que for resolver. Ela precisa de acesso ao repositório.

```text
No repositório DiamondDust01/visao-quimica (branch main), faça o workflow
.github/workflows/instaladores.yml assinar o APK do Android com a chave fixa do projeto. Leia antes
o AGENTS.md, o README.md e o BRANCHES.md.

Contexto: os APKs já publicados foram assinados com a chave de depuração do desenvolvedor. Ela já
está guardada, em base64, no secret ANDROID_DEBUG_KEYSTORE_BASE64. O workflow ainda não a usa, então
o APK gerado no GitHub não atualiza o app já instalado nos celulares.

O que fazer:
1. No job "android", antes do passo "Compilar o APK", crie um passo que decodifica o secret para
   ~/.android/debug.keystore. Passe o secret por "env", não direto no comando, e pare com erro claro
   se ele estiver vazio.
2. Depois de compilar, crie um passo que confere o certificado do APK com "apksigner verify
   --print-certs" (fica em $ANDROID_HOME/build-tools/<versão>/) e falha se o SHA-256 não for
   24fe5d34359f371e5da5249b92711f00c64eb5ada14057ca6051205b18ceed3e.
3. Rode o workflow "Gerar instaladores" só com Android marcado e confirme que terminou sem erro.
4. Atualize a pendência no AGENTS.md, o trecho do README sobre a chave do APK e o CHANGELOG.md.

Regras:
- Não gere uma chave nova: isso impediria a atualização dos apps já instalados.
- Não mostre a chave nem o base64 em logs, commits, artefatos ou respostas, e não a coloque em
  nenhum arquivo do repositório, que é público.
- Não use pull_request_target nem exponha o secret a código de forks.
- Não mude o applicationId nem a versão do app, e não use git push --force.
- Rode npm run verificar antes de entregar. Peça minha confirmação antes de enviar para a main.

Está pronto quando o APK gerado no GitHub tiver o SHA-256 acima. No fim, me diga como testar a
atualização num celular que já tem o app, exportando antes o progresso em Perfil > Backup local.
```
