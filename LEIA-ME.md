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
