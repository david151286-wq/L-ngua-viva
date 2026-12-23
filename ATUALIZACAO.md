# Como publicar uma atualização do Língua Viva

O app funciona offline. Por isso, cada publicação precisa de uma nova versão do
cache. Quem já tem o app instalado vê um aviso ("Nova versão disponível") e
pode atualizar sem perder o progresso.

## Duas formas de atualizar

**A) Só conteúdo (aulas, questões, falas), sem republicar o app.**
Recomendado para o dia a dia.

1. Edite os arquivos `content/*.js`.
2. Aumente `versao` em `content/versao.js` (ex.: `2.2.0`).
3. Gere o arquivo de dados: `node scripts/build-conteudo.mjs`.
   Isso cria `conteudo/conteudo.json`.
4. Publique `conteudo/conteudo.json` em um endereço HTTPS.
5. Coloque esse endereço em `conteudoUrl` no `content/versao.js` do app
   e publique o app uma única vez.

A partir daí, cada novo `conteudo.json` com versão maior é baixado sozinho.
O app guarda a cópia no aparelho e funciona offline com ela.

**B) Mudança no código ou no visual.** Siga o passo a passo abaixo.

## Passo a passo (código)

1. **Altere o conteúdo** nos arquivos `content/*.js` (aulas, questões, falas do
   Professor Agnaldo) ou o visual em `styles.css` e `app.js`.
   - Para uma trilha nova, crie um arquivo novo com `LV.add({...})` e adicione
     a tag `<script>` em `index.html`, depois de `content/14-agnaldo.js`.
   - Para uma trilha nova, inclua também o arquivo em `ASSETS` no `sw.js`.
2. **Confira o conteúdo:** `node scripts/validate.mjs` deve terminar com
   "Conteúdo válido".
3. **Atualize a versão em dois lugares:**
   - `content/versao.js` → campo `versao` (ex.: `2.1.0`) e `atualizado` (data).
   - `sw.js` → `APP_VERSION` (ex.: `'v6'`). Sem essa troca, o navegador não
     reconhece a atualização. Sempre aumente os dois.
4. **Publique** a pasta inteira no mesmo endereço HTTPS.

## Revisão pedagógica

Antes de divulgar, um professor de português deve revisar as aulas. O arquivo
`REVISAO.md` lista o que foi escrito sem essa revisão e onde estão os pontos
controversos. O campo `revisaoPedagogica` em `content/versao.js` deve passar de
`pendente` para `concluida` depois da revisão.

## O que acontece com quem já usa

- Na próxima abertura, o app detecta a nova versão e pergunta se a pessoa quer
  atualizar. O progresso fica salvo.
- Se a pessoa estiver offline, continua usando a versão anterior até conectar.

## Segurança

O app só lê dados (JSON). Nenhum código remoto é executado. Quem publica o
arquivo `conteudo.json` controla o conteúdo, por isso mantenha o endereço
somente com quem edita.

Idealizado por PV produções.
