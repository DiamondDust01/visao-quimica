# Notas para quem for mexer no projeto (pessoas e IAs)

Comece pelo [README.md](README.md) (comandos e estrutura) e pelo [BRANCHES.md](BRANCHES.md)
(`main`, `app-pc` e `app-mobile`). Antes de entregar uma mudança, rode `npm run verificar`.

## Pendência: chave fixa de assinatura do Android

O APK gerado pelo workflow "Gerar instaladores" ainda não usa a chave de assinatura dos APKs
publicados. Por isso, o celular pode recusar a atualização por cima do app já instalado, e
desinstalar apaga o progresso (antes, exporte em Perfil → Backup local). Até isso ser resolvido,
gere no computador de sempre os APKs que vão atualizar um app instalado.

Não crie uma chave nova e nunca coloque a chave neste repositório, que é público. Os detalhes e o
passo a passo estão no repositório privado `visao-quimica-privado`; peça acesso ao responsável.
