# Loja E-commerce / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Loja online em Vue 3 + TypeScript + Vite 6 + Tailwind CSS v4. Catálogo, produto, carrinho, checkout multi-step (VeeValidate), conta, favoritos, busca, i18n pt-BR/en/es, PWA e dark mode.

## Destaques

- Catálogo com filtros e ordenação, busca por texto
- Produto: galeria, variações, avaliações
- Carrinho + mini-cart, cupom, frete grátis acima de R$299
- Checkout multi-step (VeeValidate + Yup)
- Conta: pedidos, endereços, favoritos
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Home: Destaques, categorias, mais vendidos
- Catálogo: Filtros, ordenação, grid/lista
- Produto: Galeria, variações, avaliações
- Carrinho & Checkout: Cupom, frete, multi-step

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `admin@loja.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  cart, catalog, layout, product, ui
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  account
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/ecommerce-react
- Angular 19: https://github.com/danilo62x/ecommerce-angular
- Laravel 11: https://github.com/danilo62x/ecommerce-laravel
- HTML estático: https://github.com/danilo62x/ecommerce-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
