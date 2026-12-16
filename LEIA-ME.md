# Deutsch Tabellen — app de alemão (PWA)

## Publicar no GitHub Pages (faça no computador, é mais fácil)

1. Entre em https://github.com (crie uma conta se não tiver).
2. Clique em **New repository**. Dê um nome, por exemplo `alemao`, e deixe como **Public** (em conta gratuita, o GitHub Pages só funciona com repositório público). Clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Descompacte o ZIP e arraste **o conteúdo** da pasta `app-alemao` (os arquivos `index.html`, `sw.js`, `manifest.webmanifest` e as pastas `css`, `js`, `icons`) para a área de upload. Não arraste a pasta em si.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em *Source* escolha **Deploy from a branch**, depois **main** e **/ (root)**, e clique em **Save**.
7. Espere 1 ou 2 minutos. O endereço aparece no topo da mesma página, no formato `https://SEU-USUARIO.github.io/alemao/`.

## Instalar no Android

1. Abra esse endereço no **Chrome** do celular.
2. Toque no menu **⋮** → **Instalar app** (ou **Adicionar à tela inicial**).
3. Abra o app uma vez com internet. Depois disso ele funciona offline.

## Voz alemã

O app usa a voz do próprio Android. Se não houver voz alemã:
Configurações → Acessibilidade → Saída de texto para fala → mecanismo do Google → instale **Alemão (Alemanha)**.

## Atualizar o app depois

Substitua os arquivos no GitHub e mude a linha `const VERSION = 'deutsch-v1.2.5';` no `sw.js` (por exemplo para `v1.2.6`). O app procura a versão nova sozinho ao ser aberto (ou ao voltar para ele) com internet e recarrega automaticamente.

## Fontes

- Consulta online de verbos e substantivos: Wiktionary alemão (de.wiktionary.org), licença CC BY-SA 4.0.
- Pronúncias gravadas: Wikimedia Commons (licença indicada em cada arquivo).
