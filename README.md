# Castelo Falido

Jogo de cartas online para 2 a 8 pessoas, original, em português.

- `index.html`, `api/`, `icon-*.png`, `manifest.webmanifest`, `vercel.json`: o que a Vercel publica.
- `fonte/`: código separado por assunto (cartas, arte, regras, sala, sincronização e tela).

Para mudar algo, edite `fonte/` e rode `cd fonte && node build.js`. `node sim.js` joga 1500 partidas automáticas para conferir as regras.
Todo envio para o branch `main` publica sozinho na Vercel. As salas ficam no Redis (Upstash) ligado ao projeto.
