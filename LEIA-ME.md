# Fazenda Alvorada – Estoque

Aplicativo de controle de estoque de insumos, aplicações e diesel.
Feito pela AgroSatur Consultoria (Eng. Agr. Fernando Ferreira Saturnino).

## Como gerar o APK
Toda vez que um arquivo é enviado para este repositório, o GitHub monta o APK sozinho
(aba **Actions** → último "Gerar APK" → **Artifacts** → `Alvorada-Estoque-APK`).

## Onde ficam os dados
Firebase (projeto `alvorada-estoque`): Firestore guarda produtos, lotes, movimentações,
aplicações, diesel, talhões, máquinas e usuários. As coleções `notas` (valores e vencimentos das faturas) e `precos` só podem ser lidas por quem tem a permissão 💰 "financeiro". As regras de acesso estão em `firestore.rules`.

## Para levar para outra fazenda
1. Criar um novo projeto no Firebase e um novo repositório no GitHub.
2. Trocar `src/config.js` (configuração do Firebase e nome da fazenda) e `src/dados-iniciais.js` (estoque).
3. Trocar `appId` e `appName` em `capacitor.config.json`.

## Diferença em relação ao app da Nossa Senhora das Graças
Aba **💰 Valores**: valor do estoque, custo médio por produto, notas lançadas e vencimentos das faturas.
Só aparece para o administrador principal (agrosaturconsultoria@gmail.com) e para quem ele marcar em
*Mais → Usuários → "Pode ver valores e vencimentos"* (o proprietário). As regras do Firestore bloqueiam
esses dados para os demais usuários, mesmo fora do app.

## Relatórios (Mais → 📊 Relatórios)
Estoque atual, entradas e saídas, aplicações por talhão, diesel, lotes e validades e — só para quem tem a
permissão 💰 — valores e vencimentos. Cada um sai em **PDF** (com os logos, pronto para imprimir) ou **CSV**
(abre no Excel/Google Planilhas). No celular abre o "Compartilhar": salvar, WhatsApp, Drive ou imprimir.

## Repositório privado (passo a passo)

O app agora procura atualizações no site da fazenda no Firebase (https://alvorada-estoque.web.app), e não mais no GitHub. Assim o código pode ficar privado sem quebrar o aviso de atualização. A versão web para iPhone e o APK para Android também passam a ficar nesse endereço.

Faça na ordem, com o repositório ainda público:

1. **Instalar a versão nova no pessoal.** Depois que esta mudança estiver no `main`, o GitHub gera uma versão nova. Todos os celulares Android precisam atualizar para ela pelo aviso do app. Quem ficar na versão antiga perde o aviso quando o repositório fechar.
2. **Ativar o Hosting.** No console do Firebase (projeto `alvorada-estoque`), abra **Hosting** e clique em **Começar** até o fim (não precisa instalar nada no computador).
3. **Criar a chave de publicação.** No console do Google Cloud do projeto `alvorada-estoque`, vá em **IAM e administrador > Contas de serviço**, crie uma conta chamada `github-deploy` com os papéis **Administrador do Firebase Hosting** e **Leitor de chaves de API**, e depois em **Chaves > Adicionar chave > JSON**. O arquivo baixa no computador.
4. **Guardar a chave no GitHub.** No repositório, **Settings > Secrets and variables > Actions > New repository secret**. Nome: `FIREBASE_SERVICE_ACCOUNT`. Valor: todo o conteúdo do arquivo JSON. Depois apague o arquivo do computador.
5. **Rodar de novo.** Em **Actions > Gerar APK > Run workflow**. Confira se https://alvorada-estoque.web.app/versao.json abre.
6. **Trocar o link do iPhone.** Mandar o novo link https://alvorada-estoque.web.app para quem usa iPhone adicionar à tela inicial de novo.
7. **Fechar o repositório.** **Settings > General > Danger Zone > Change visibility > Make private**.
