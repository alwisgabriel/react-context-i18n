# React Context i18n

Demonstração de uma interface em português e inglês. O `LangProvider` mantém o idioma no React Context, o `useLang` dá acesso às traduções e o seletor atualiza o idioma da página.

![Interface em inglês, com os botões EN e PT e o painel de detalhes aberto](preview.png)

Com Node.js 20.9+ e pnpm:

```sh
pnpm install
pnpm dev
```

Abra [localhost:3000](http://localhost:3000) e use os botões **EN** e **PT**. Para adicionar textos, edite `app/i18n/translations.ts`. Use `pnpm build` para exportar a página para `out/`.

Adaptação independente do meu [PR #34 no Slynx Web](https://github.com/Slynx-Language/slynx-web/pull/34), uma proposta de tradução com React Context. Licença e créditos em [LICENSE](LICENSE).
