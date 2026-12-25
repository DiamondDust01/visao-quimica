# Notas para quem for mexer no projeto (pessoas e IAs)

Comece pelo [README.md](README.md) (comandos e estrutura) e pelo [BRANCHES.md](BRANCHES.md)
(`main`, `app-pc` e `app-mobile`). Antes de entregar uma mudança, rode `npm run verificar`.

## Pendência: chave fixa de assinatura do Android

**Situação em 2026-12-25: não configurada.**

- O Android só atualiza um app instalado se o APK novo tiver a **mesma chave de assinatura**.
- Os APKs publicados em `app-mobile` (0.2.0 a 0.8.0) usam a mesma chave de depuração, a do
  computador do desenvolvedor: `~/.android/debug.keystore`. SHA-256 do certificado:
  `24fe5d34359f371e5da5249b92711f00c64eb5ada14057ca6051205b18ceed3e`.
- O workflow "Gerar instaladores" (`.github/workflows/instaladores.yml`) **não tem essa chave**. O
  APK dele sai com outra, que pode mudar a cada execução, e o celular pode recusar a atualização.
- Desinstalar o app para contornar isso **apaga o progresso de estudo**. Antes, exporte em
  Perfil → Backup local.

Enquanto isso não for resolvido, gere no computador de sempre (`npm run android:apk`) os APKs que
vão atualizar um app já instalado. Não apague o `debug.keystore`: sem ele, não dá mais para
atualizar os apps instalados. Guarde uma cópia fora do repositório.

### Como resolver

1. Guardar o `debug.keystore` atual, em base64, num *secret* do repositório (Settings > Secrets and
   variables > Actions). Usar o atual, e não um novo, mantém a atualização dos apps já instalados.
2. No job `android` do workflow, antes de compilar, gravar o secret em
   `~/.android/debug.keystore`.
3. Gerar um APK e conferir se o SHA-256 é o mesmo de cima:
   `apksigner verify --print-certs <arquivo>.apk`.
4. Atualizar esta nota e o trecho do README sobre o APK.

**Nunca coloque a chave no repositório, que é público.** Para publicar na Play Store, a chave de
depuração não serve: é preciso criar uma de lançamento e trocar o `applicationId` provisório (veja
"Identificador do app" no README).
