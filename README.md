# Vamos Querer? — Site de aniversário gamer

Experiência interativa: 4 desafios → vitória → Baú Hextec → código de RP.
HTML + CSS + JavaScript puros. Sem backend, sem dependências.

## Estrutura
```
index.html      estrutura das telas
css/style.css   visual
js/config.js    >>> ÚNICO arquivo que você precisa editar <<<
js/app.js       lógica (não precisa mexer)
```

## Como editar (tudo em `js/config.js`)

**Nome do aniversariante** — troque `nome: "Aniversariante"`.
O nome aparece fixo na tela inicial: só quem edita o `config.js` consegue mudar.

**Perguntas e alternativas** — edite a lista `perguntas`. Cada uma tem:
```js
{
  pergunta: "Texto da pergunta?",
  alternativas: ["A", "B", "C", "D"],   // sempre 4
  correta: 2,                            // resposta certa
  acerto: "Mensagem se acertar (opcional)",
  erro: "Mensagem engraçada se errar (opcional)"
}
```
Se apagar `acerto`/`erro`, o site sorteia frases das listas `acertos` e `erros`.

**Resposta correta** — o campo `correta` é a posição da alternativa certa,
começando do zero: `0` = 1ª (A), `1` = 2ª (B), `2` = 3ª (C), `3` = 4ª (D).

**Código de RP** — troque `codigoRP: "SEU-CODIGO-RP-AQUI"` pelo código real.

**Textos** — mensagens de introdução, vitória e a frase final ficam em `textos`.

> Aviso: como o site é estático, o código fica visível no `config.js` para quem
> inspecionar o código-fonte. Para um presente entre amigos tudo bem, mas
> não publique o link em lugar público com o código real. Dica: coloque o código
> só no final, logo antes de mandar o link.

## Testar no computador
Abra o `index.html` no navegador (duplo clique). Funciona sem servidor.
(O botão de copiar também funciona via `file://`, com método de reserva.)

## Publicar de graça

### GitHub Pages
1. Crie um repositório no GitHub e envie os arquivos (`index.html`, `css/`, `js/`) na raiz.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
4. Em ~1 minuto o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

### Vercel
1. Entre em vercel.com com sua conta do GitHub.
2. **Add New → Project**, escolha o repositório e clique em **Deploy** (sem configurar nada).
3. Ou arraste a pasta do projeto em vercel.com/new.

### Netlify (alternativa)
Arraste a pasta inteira em app.netlify.com/drop.
