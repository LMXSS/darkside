# Darkside, site do clã

React + TypeScript + Vite.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
```

## Onde mexer

- **Textos, membros, ranking, eventos e links:** `src/data/clan.ts`. O ranking calcula pontos e posição a partir das vitórias e derrotas, e os eventos mudam sozinhos de "Próximos" para "Resultados" quando a data passa.
- **Foto de um membro:** coloque a imagem em `public/` e preencha `foto: '/nome.jpg'`.
- **Cores e fontes:** variáveis no topo de `src/index.css`.
- **Fundo animado:** propriedades do `Topography` em `src/App.tsx`.
- **Aviso de conteúdo de exemplo no rodapé:** `conteudoDeExemplo: false` em `clan.ts`.

## Formulário

Copie `.env.example` para `.env` e preencha `VITE_INSCRICAO_URL` com uma API sua que receba um POST em JSON.
Sem esse endereço, o site não envia nada: mostra a inscrição pronta para copiar e mandar no Discord.
Valide os dados de novo na API e não exponha a URL de um webhook do Discord no front-end.

## Componentes de terceiros

`Topography`, `PixelCard`, `CountUp` e `DecryptedText` são do [React Bits](https://reactbits.dev), de David Haz.
A licença (MIT + Commons Clause) está em `src/components/reactbits/LICENSE.md`: o uso no site é livre, a revenda dos componentes não.
