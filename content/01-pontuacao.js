LV.add({
  id: 'pontuacao', ordem: 1, icone: '✒️', cor: '#E4572E', corSuave: '#FFF0E8',
  titulo: 'Pontuação em ação', subtitulo: 'Pausas que mudam o sentido',
  descricao: 'Vírgula, ponto, dois-pontos e travessão com critério — sem decoreba.',
  aulas: [
    {
      id: 'pont-1', titulo: 'A vírgula que respira', duracao: 5, nivel: 'Base',
      resumo: 'A vírgula organiza o sentido. Ela separa enumerações, vocativos, apostos, adjuntos deslocados e orações coordenadas.',
      aprenda: [
        { titulo: 'Vírgula não é pausa para respirar', texto: 'A vírgula organiza o sentido. Ela separa o que precisa ficar separado e mantém juntos os blocos que formam uma unidade. Por isso, não se coloca vírgula só porque a frase é longa.', exemplos: [
          { texto: 'Comprei pão, leite, café e frutas.', nota: 'Enumeração: vírgulas entre os itens; “e” antes do último.' },
          { texto: 'Ana, feche a janela.', nota: 'Vocativo: alguém é chamado ou interpelado.' },
          { texto: 'Curitiba, capital do Paraná, é uma cidade fria.', nota: 'Aposto explicativo: informação extra sobre um termo.' }
        ] },
        { titulo: 'Quando a vírgula é bem-vinda', texto: 'Ela costuma marcar **enumeração**, **vocativo**, **aposto explicativo** e **adjunto adverbial deslocado** (sobretudo quando é longo ou quando há mais de um). Também aparece antes de certas orações coordenadas, como as iniciadas por **mas, porém, contudo, entretanto**.', exemplos: [
          { texto: 'Na semana passada, viajamos para Salvador.', nota: 'Adjunto adverbial de tempo deslocado para o início.' },
          { texto: 'Estudei muito, mas ainda tinha dúvidas.', nota: 'Vírgula antes de “mas”; nunca depois dele.' },
          { texto: 'Ela chegou, conversou com todos e foi embora.', nota: 'Orações coordenadas assindéticas e sindéticas.' }
        ] }
      ],
      dica: 'Na enumeração, a vírgula aparece entre os itens. Antes do último item entra “e” ou “ou”, sem vírgula — salvo se os itens já tiverem vírgulas internas.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase usa a vírgula para separar um vocativo?', opcoes: ['Marina, traga o caderno.', 'Marina trouxe o caderno.', 'Marina trouxe o caderno, ontem.', 'Marina trouxe, o caderno.'], correta: 0, explicacao: '“Marina” é vocativo: alguém chama a outra pessoa. Por isso vem separado por vírgula.' },
        { tipo: 'cloze', enunciado: 'Complete a enumeração de forma correta.', antes: 'Fui à feira e comprei bananas, maçãs', depois: 'uvas.', opcoes: ['e', 'e,', 'mas', ':'], correta: 0, explicacao: 'O “e” liga o último item da enumeração, sem vírgula antes dele.' },
        { tipo: 'judge', enunciado: 'A vírgula está bem colocada nesta frase?', texto: 'Na semana passada, visitamos Ouro Preto.', correta: true, explicacao: 'O adjunto adverbial de tempo é longo e foi deslocado para o início. A vírgula ajuda a organizar a leitura.' },
        { tipo: 'choice', enunciado: 'Qual frase está pontuada corretamente?', opcoes: ['Estudei muito, mas ainda tinha dúvidas.', 'Estudei muito mas, ainda tinha dúvidas.', 'Estudei, muito mas ainda tinha dúvidas.', 'Estudei muito, mas ainda, tinha dúvidas.'], correta: 0, explicacao: 'A vírgula vem antes de “mas”. Entre o verbo “tinha” e o complemento “dúvidas” não entra vírgula.' }
      ]
    },
    {
      id: 'pont-2', titulo: 'Onde a vírgula NÃO entra', duracao: 5, nivel: 'Base',
      resumo: 'Nunca separe sujeito e verbo, verbo e complemento, nem nome e seu complemento. A vírgula também diferencia orações restritivas de explicativas.',
      aprenda: [
        { titulo: 'Três blocos que não se separam', texto: 'O sujeito e o verbo formam um bloco. O verbo e seus complementos também. E o nome não se separa de seu complemento nem de seu adjunto adnominal. Mesmo que o bloco seja comprido, a vírgula não deve cortá-lo.', exemplos: [
          { texto: 'Os alunos do primeiro ano chegaram cedo.', nota: 'Sujeito longo, mas sem vírgula entre ele e o verbo.' },
          { texto: 'Os alunos do primeiro ano, chegaram cedo.', tom: 'erro', nota: 'Errado: a vírgula separou sujeito e verbo.' },
          { texto: 'A menina comprou, um caderno novo.', tom: 'erro', nota: 'Errado: a vírgula separou o verbo do objeto direto.' }
        ] },
        { titulo: 'Restritiva ou explicativa? A vírgula muda o sentido', texto: 'Sem vírgulas, a oração adjetiva é **restritiva**: limita o sentido do nome. Com vírgulas, é **explicativa**: acrescenta uma informação sobre todos os seres mencionados.', exemplos: [
          { texto: 'Os alunos que estudaram passaram.', nota: 'Só os alunos que estudaram passaram.' },
          { texto: 'Os alunos, que estudaram, passaram.', nota: 'Todos os alunos estudaram e passaram.' },
          { texto: 'O livro que comprei é bom.', nota: 'Restritiva: “que comprei” identifica qual livro.' }
        ] }
      ],
      dica: 'Antes de colocar uma vírgula, pergunte: que bloco ela vai separar? Se for sujeito e verbo, pare. Se for verbo e complemento, pare também.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'judge', enunciado: 'A vírgula está bem empregada?', texto: 'As receitas que levam pouco açúcar, são mais saudáveis.', correta: false, explicacao: 'A vírgula separou o sujeito (“As receitas que levam pouco açúcar”) do verbo “são”. O correto é: “As receitas que levam pouco açúcar são mais saudáveis.”' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['O projeto que apresentamos ontem foi aprovado.', 'O projeto, que apresentamos ontem foi aprovado.', 'O projeto que apresentamos, ontem foi aprovado.', 'O projeto que apresentamos ontem, foi aprovado.'], correta: 0, explicacao: 'A oração “que apresentamos ontem” é restritiva e não deve ser separada por vírgulas. Também não há vírgula entre sujeito e verbo.' },
        { tipo: 'cloze', enunciado: 'Complete de modo que apenas alguns alunos tenham passado.', antes: 'Os alunos', depois: 'estudaram muito passaram.', opcoes: ['que', 'que,', 'os quais', ', que'], correta: 0, explicacao: '“Que estudaram muito” restringe o grupo: apenas os alunos estudiosos passaram. Sem vírgulas.' },
        { tipo: 'order', enunciado: 'Monte a frase com sentido explicativo: todos os alunos estudaram e passaram.', resposta: ['Os', 'alunos,', 'que', 'estudaram', 'muito,', 'passaram.'], extras: ['projeto'], explicacao: 'As vírgulas transformam “que estudaram muito” em informação explicativa sobre todos os alunos.' }
      ]
    },
    {
      id: 'pont-3', titulo: 'Ponto, ponto e vírgula e dois-pontos', duracao: 5, nivel: 'Base',
      resumo: 'O ponto encerra. O ponto e vírgula separa blocos e itens complexos. Os dois-pontos anunciam fala, lista, explicação ou consequência.',
      aprenda: [
        { titulo: 'Três sinais, três trabalhos', texto: 'O **ponto final** encerra períodos e ideias completas. O **ponto e vírgula** separa orações coordenadas longas ou itens de uma enumeração que já têm vírgulas internas. Os **dois-pontos** anunciam o que vem depois: uma fala, uma lista, uma explicação ou uma conclusão.', exemplos: [
          { texto: 'Terminamos o relatório.', nota: 'Ponto final: a ideia se fecha.' },
          { texto: 'Alguns chegaram cedo; outros, ao meio-dia.', nota: 'Ponto e vírgula separa orações com contraste e vírgula interna.' },
          { texto: 'Só digo uma coisa: não desista.', nota: 'Dois-pontos anunciam o conteúdo do que foi dito.' }
        ] },
        { titulo: 'Dois-pontos e ponto e vírgula na prática', texto: 'Use dois-pontos quando a segunda parte explicar, resumir ou detalhar a primeira. Use ponto e vírgula em enumerações “de dois andares”: itens que já contêm vírgulas.', exemplos: [
          { texto: 'Comprei três coisas: pão, leite e café.', nota: 'Lista anunciada pelos dois-pontos.' },
          { texto: 'Participaram da reunião: Ana, da equipe de vendas; Bruno, do financeiro; e Carla, da diretoria.', nota: 'Ponto e vírgula separa os itens; a vírgula organiza cada item por dentro.' }
        ] }
      ],
      dica: 'Dois-pontos pedem continuação: algo vem depois. Ponto final pede silêncio: a ideia termina ali.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual sinal completa melhor? “Comprei o que faltava___ pão, leite e café.”', opcoes: [':', ';', ',', '.'], correta: 0, explicacao: 'Os dois-pontos anunciam a lista que completa o sentido de “o que faltava”.' },
        { tipo: 'choice', enunciado: 'Qual frase usa os dois-pontos para anunciar uma explicação?', opcoes: ['Só havia um problema: ninguém sabia o caminho.', 'Só havia um problema, ninguém sabia o caminho.', 'Só havia um problema; ninguém, sabia o caminho.', 'Só havia um problema. ninguém sabia o caminho.'], correta: 0, explicacao: 'Depois dos dois-pontos vem a explicação do “problema”. As demais opções têm erros de pontuação ou de letra maiúscula.' },
        { tipo: 'judge', enunciado: 'O sinal está bem empregado?', texto: 'Ela foi aprovada; eu ainda estou em recuperação.', correta: true, explicacao: 'O ponto e vírgula separa duas orações coordenadas com contraste. Também seria possível usar ponto final ou vírgula, mas o ponto e vírgula dá boa pausa e organização.' },
        { tipo: 'cloze', enunciado: 'Complete a enumeração que tem vírgulas internas.', antes: 'Compareceram à reunião: Ana, da equipe de vendas', depois: 'Bruno, do financeiro; e Carla, da diretoria.', opcoes: [';', ',', ':', '—'], correta: 0, explicacao: 'Cada item já tem uma vírgula interna (“Ana, da equipe de vendas”). Para separar os itens, entra o ponto e vírgula.' }
      ]
    },
    {
      id: 'pont-4', titulo: 'Diálogo e outros sinais', duracao: 5, nivel: 'Base',
      resumo: 'Travessão, aspas, parênteses, interrogação, exclamação e reticências: cada sinal tem uma função e combinações que convém evitar.',
      aprenda: [
        { titulo: 'Travessão, aspas e parênteses', texto: 'O **travessão** (—) introduz a fala do personagem no diálogo e pode destacar um aparte. As **aspas** marcam citações, títulos, palavras estrangeiras ou ironia. Os **parênteses** trazem informação acessória.', exemplos: [
          { texto: '— Você vem? — perguntou Ana.', nota: 'Travessão no início da fala e antes do verbo “perguntou”.' },
          { texto: 'A palestra tinha um nome curioso: “O poder do talvez”.', nota: 'Aspas para destacar o título.' },
          { texto: 'O resultado (para nossa surpresa) foi excelente.', nota: 'Parênteses para um comentário à parte.' }
        ] },
        { titulo: 'Interrogação, exclamação e reticências', texto: 'A **interrogação** marca pergunta direta. A **exclamação** marca emoção, ênfase ou ordem. As **reticências** indicam interrupção, hesitação, suspense ou continuidade. São sinais diferentes e não se acumulam com ponto final.', exemplos: [
          { texto: 'Você já terminou a lição?', nota: 'Pergunta direta.' },
          { texto: 'Que notícia boa!', nota: 'Exclamação.' },
          { texto: 'Eu ia dizer, mas...', nota: 'Reticências: a frase ficou em suspenso.' }
        ] }
      ],
      dica: 'Em textos formais, evite combinar “?!”. Escolha o sinal que traduz melhor a intenção. E não use ponto final depois de interrogação, exclamação ou reticências.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase apresenta o diálogo com a pontuação adequada?', opcoes: ['— Você viu a chave? — perguntou meu pai.', '— Você viu a chave? perguntou meu pai.', 'Você viu a chave — perguntou meu pai?', '— Você viu a chave — perguntou meu pai.'], correta: 0, explicacao: 'O travessão abre a fala. Como a fala é uma pergunta, entra o ponto de interrogação. Depois, outro travessão apresenta o verbo de fala (“perguntou”).' },
        { tipo: 'cloze', enunciado: 'Complete com o sinal que introduz a fala citada.', antes: 'O menino abriu a porta e disse', depois: '“Já está na hora de ir.”', opcoes: [':', ',', ';', '.'], correta: 0, explicacao: 'Os dois-pontos anunciam a fala que vem em seguida, destacada pelas aspas.' },
        { tipo: 'judge', enunciado: 'As aspas foram bem usadas?', texto: 'A palestra tinha um nome curioso: “O poder do talvez”.', correta: true, explicacao: 'As aspas destacam o título da palestra, funcionando como uma marca de citação.' },
        { tipo: 'choice', enunciado: 'Qual sinal é mais adequado para indicar que a frase foi interrompida de propósito?', opcoes: ['...', '!', '?', ':'], correta: 0, explicacao: 'As reticências indicam suspensão, hesitação ou continuidade. Os outros sinais não produzem esse efeito.' }
      ]
    }
  ]
});
