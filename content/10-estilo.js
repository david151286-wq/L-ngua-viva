LV.add({
  id: 'estilo', ordem: 10, icone: '🎭', cor: '#5B4BB7', corSuave: '#EFECFF',
  titulo: 'Estilo e figuras de linguagem', subtitulo: 'Dizer mais com menos',
  descricao: 'Metáfora, ironia, hipérbole e outros recursos que dão força ao texto — e um método simples para revisar o que você escreve.',
  aulas: [
    {
      id: 'est-1', titulo: 'Metáfora, comparação e companhia', duracao: 5, nivel: 'Base',
      resumo: 'Comparação usa conectivo; metáfora funde os termos. Metonímia troca pelo proximidade de sentido; personificação dá vida ao que não é humano.',
      aprenda: [
        { titulo: 'Comparação x metáfora', texto: 'Na **comparação** (ou símile), dois termos são aproximados por um conectivo como “como”, “tal qual”, “parece”: “Meu coração é **como** um deserto”. Na **metáfora**, a comparação vem implícita: “Meu coração **é** um deserto”. A metáfora é uma comparação sem o conectivo — e pode aparecer em verbos (“O tempo **voou**”).', exemplos: [
          { texto: 'Ela corre como um foguete.', nota: 'Comparação: “como” explicita a semelhança.' },
          { texto: 'Ela é um foguete quando corre.', nota: 'Metáfora: identifica um termo com o outro, sem “como”.' },
          { texto: 'O tempo voou.', nota: 'Metáfora verbal: “voou” não é literal.' }
        ] },
        { titulo: 'Metonímia e personificação', texto: 'A **metonímia** usa um termo por outro com base em proximidade de sentido: o autor pela obra (“Li Machado de Assis”), o lugar pelo produto (“Bebemos um Porto”), a parte pelo todo (sinédoque: “Tenho bocas para alimentar”). A **personificação** (prosopopeia) atribui características humanas ao que não é humano: “O vento sussurrava segredos”.', exemplos: [
          { texto: 'Li Machado de Assis no fim de semana.', nota: 'Metonímia: li a obra de Machado, não a pessoa.' },
          { texto: 'O vento sussurrava segredos.', nota: 'Personificação: o vento não sussurra.' },
          { texto: 'Trabalhou a vida inteira para sustentar cinco bocas.', nota: 'Sinédoque (espécie de metonímia): “bocas” = pessoas.' }
        ] }
      ],
      dica: 'Para diferenciar: se houver “como”, “tal qual” ou “parece”, é comparação. Se um termo ocupa o lugar de outro, é metáfora ou metonímia. Se algo não humano ganha vida humana, é personificação.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ela corre como um foguete”, há:', texto: 'Ela corre como um foguete.', opcoes: ['comparação', 'metáfora', 'metonímia', 'personificação'], correta: 0, explicacao: 'O conectivo “como” aproxima “ela” e “foguete”: comparação (símile).' },
        { tipo: 'choice', enunciado: 'Em “Meu coração é um deserto”, há:', texto: 'Meu coração é um deserto.', opcoes: ['metáfora', 'comparação', 'metonímia', 'eufemismo'], correta: 0, explicacao: 'Há uma identificação implícita entre coração e deserto, sem conectivo comparativo: metáfora.' },
        { tipo: 'cloze', enunciado: 'Que figura há em “Li Machado de Assis semana passada”?', antes: 'Li Machado de Assis semana passada.', depois: '', opcoes: ['metonímia', 'personificação', 'hipérbole', 'comparação'], correta: 0, explicacao: 'O autor é usado no lugar de sua obra: “li Machado” = li um livro de Machado de Assis. É metonímia.' },
        { tipo: 'judge', enunciado: 'Em “O vento sussurrava segredos”, há personificação.', texto: 'O vento sussurrava segredos.', correta: true, explicacao: 'O verbo “sussurrar” e a ação de contar segredos são atribuídos a algo não humano (o vento): personificação ou prosopopeia.' }
      ]
    },
    {
      id: 'est-2', titulo: 'Hipérbole, ironia, antítese e paradoxo', duracao: 6, nivel: 'Essencial',
      resumo: 'Exagero, suavização, inversão de sentido e aproximação de opostos: figuras que intensificam a expressão e revelam a intenção do autor.',
      aprenda: [
        { titulo: 'Hipérbole e eufemismo', texto: 'A **hipérbole** exagera de propósito: “Chorei rios de lágrimas”; “Estou morto de fome”. O **eufemismo** suaviza uma ideia desagradável: “Ele passou desta para melhor” (morreu); “Isso é uma bela economia” (é pouco dinheiro). O exagero e a suavização são recursos expressivos, não erros.', exemplos: [
          { texto: 'Vou morrer de fome se o almoço não sair.', nota: 'Hipérbole: exagero intencional.' },
          { texto: 'Ele faltou com a verdade.', nota: 'Eufemismo para “mentiu”.' },
          { texto: 'Que “belo” resultado: perdemos todos os jogos.', nota: 'Ironia + eufemismo crítico.' }
        ] },
        { titulo: 'Ironia, antítese e paradoxo', texto: 'A **ironia** diz o contrário do que pretende sugerir: “Que belo trânsito! Duas horas parados.” A **antítese** aproxima ideias opostas: “É um doce amargo”. O **paradoxo** (ou oxímoro) une termos que parecem se excluir, criando um sentido profundo: “O silêncio ensurdecedor”; “Amor é fogo que arde sem se ver” (Camões).', exemplos: [
          { texto: 'Que belo trânsito! Duas horas para três quarteirões.', nota: 'Ironia: o elogio expressa crítica.' },
          { texto: 'Vivemos tempos de guerra e paz.', nota: 'Antítese: ideias contrárias no mesmo enunciado.' },
          { texto: 'Amor é fogo que arde sem se ver; é ferida que dói e não se sente.', nota: 'Paradoxo em versos de Camões (século XVI).' }
        ] }
      ],
      dica: 'Pergunte qual efeito a figura produz: exagerar, suavizar, criticar, chocar, emocionar? A figura é um recurso de sentido, não um enfeite obrigatório.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Chorei rios de lágrimas”, qual figura foi usada?', texto: 'Chorei rios de lágrimas.', opcoes: ['hipérbole', 'eufemismo', 'metonímia', 'comparação'], correta: 0, explicacao: 'Ninguém chora rios literalmente: é um exagero intencional, hipérbole.' },
        { tipo: 'cloze', enunciado: 'Identifique a figura: “Ele passou desta para melhor.”', antes: 'Ele passou desta para melhor.', depois: '', opcoes: ['eufemismo', 'hipérbole', 'paradoxo', 'personificação'], correta: 0, explicacao: '“Passou desta para melhor” é uma forma suavizada de dizer que alguém morreu: eufemismo.' },
        { tipo: 'judge', enunciado: 'Em “Que belo trânsito! Duas horas para três quarteirões”, o elogio é irônico.', texto: 'Que belo trânsito! Duas horas para três quarteirões.', correta: true, explicacao: 'A fala elogia, mas o contexto mostra o contrário: é uma crítica ao congestionamento. Ironia.' },
        { tipo: 'choice', enunciado: 'Qual figura aparece em “O silêncio ensurdecedor”?', opcoes: ['paradoxo', 'comparação', 'metonímia', 'eufemismo'], correta: 0, explicacao: 'O silêncio, por definição, não ensurdece. A união de ideias que parecem se excluir cria um paradoxo (oxímoro).' }
      ]
    },
    {
      id: 'est-3', titulo: 'Clareza: diga o que você quer dizer', duracao: 5, nivel: 'Essencial',
      resumo: 'Ambiguidade, excesso de palavras e ordem confusa atrapalham a leitura. Clareza não é pobreza: é respeito com quem lê.',
      aprenda: [
        { titulo: 'Ambiguidade: quando há mais de uma leitura', texto: 'Um enunciado é **ambíguo** quando permite mais de uma interpretação. Exemplos: “Vi o aluno com o binóculo” (quem estava com o binóculo?); “A mãe de Joana chegou” (a mãe chegou ou Joana chegou?); “Ele não falou com a mãe por causa do jogo” (a causa foi o jogo ou a ausência de fala?). Às vezes, a ambiguidade é explorada de propósito em piadas e publicidade; em textos informativos, costuma atrapalhar.', exemplos: [
          { texto: 'Vi o aluno com o binóculo.', nota: 'Ambíguo: eu usava o binóculo ou o aluno estava com ele?' },
          { texto: 'Com o binóculo, vi o aluno.', nota: 'Sem ambiguidade: quem usava o binóculo era eu.' },
          { texto: 'A mãe de Joana chegou.', nota: 'Ambíguo: “a mãe da Joana” ou “a mãe e a Joana”?' }
        ] },
        { titulo: 'Como ganhar clareza', texto: 'Para evitar ambiguidade: **ordene** os termos, **repita** o nome quando o pronome for duvidoso, **associe** o “que” ao termo mais próximo e prefira **frases diretas**. Corte o excesso: “No momento em que se encontrava ausente” pode virar “Na ausência dele”. **Clareza não é pobreza**: é usar as palavras necessárias, na ordem que o leitor entende.', exemplos: [
          { texto: 'O menino viu o cachorro correndo no parque.', nota: 'Ambíguo: quem corria, o menino ou o cachorro?' },
          { texto: 'O menino viu o cachorro correr no parque.', nota: 'Mais claro: o cachorro corria.' },
          { texto: 'Solicito a gentileza de encaminhar o documento até sexta-feira.', nota: 'Claro e cortês, sem excesso.' }
        ] }
      ],
      dica: 'Ao revisar, pergunte a cada frase: “Isso pode ser entendido de outra forma?” Se puder, reescreva. E leia em voz alta: tropeços costumam indicar problemas de ordem ou de tamanho.',
      fontes: ['Antunes, Aula de português: encontro & diálogo', 'Koch & Travaglia, A coerência textual'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Vi o aluno com o binóculo”, a ambiguidade está em:', texto: 'Vi o aluno com o binóculo.', opcoes: ['não saber quem estava com o binóculo', 'não saber quem é o aluno', 'não saber o que é um binóculo', 'não saber onde foi a cena'], correta: 0, explicacao: '“Com o binóculo” pode referir-se ao aluno (ele estava com o objeto) ou ao modo como “eu” vi (eu usei o binóculo).' },
        { tipo: 'choice', enunciado: 'Qual reescrita elimina a ambiguidade de “Vi o aluno com o binóculo”?', texto: 'Vi o aluno com o binóculo.', opcoes: ['Com o binóculo, vi o aluno.', 'Vi o aluno e o binóculo.', 'O aluno viu o binóculo.', 'Vi o aluno com o objeto.'], correta: 0, explicacao: 'Ao colocar “com o binóculo” no início, fica claro que o binóculo foi o instrumento usado por quem viu.' },
        { tipo: 'judge', enunciado: 'Clareza significa usar apenas frases curtas e palavras pobres.', correta: false, explicacao: 'Clareza não é pobreza: é usar as palavras necessárias, com precisão e ordem adequada. Frases médias e bem articuladas também são claras.' },
        { tipo: 'cloze', enunciado: 'Escolha a frase mais clara.', antes: '', depois: '', opcoes: ['O menino viu o cachorro correr no parque.', 'O menino viu o cachorro correndo no parque.', 'O menino viu, no parque, o cachorro.', 'Viu o menino o cachorro correndo.'], correta: 0, explicacao: '“O menino viu o cachorro correr” deixa claro que o cachorro é quem corre. Na opção com gerúndio, tanto o menino quanto o cachorro poderiam estar correndo.' }
      ]
    },
    {
      id: 'est-4', titulo: 'Revisão em quatro passos', duracao: 6, nivel: 'Desafio',
      resumo: 'Um método simples para revisar qualquer texto: leia em voz alta, confira a estrutura, cace repetições e ajuste a pontuação. Depois, pratique.',
      aprenda: [
        { titulo: 'Um método simples, em quatro passos', texto: '**1. Leia em voz alta.** Tropeços mostram frases longas, ordem confusa ou palavras repetidas. **2. Confira a estrutura.** Cada parágrafo tem uma ideia? O sujeito concorda com o verbo? As ideias progridem? **3. Cace repetições.** Substitua por pronomes, sinônimos ou reescreva. **4. Ajuste a pontuação e o registro.** Vírgulas nos lugares certos; linguagem adequada a quem vai ler.', exemplos: [
          { texto: 'Antes: “O aluno ele estudou muito, mas, porém não passou.”', nota: 'Excesso de sujeito e conectivos redundantes.' },
          { texto: 'Depois: “O aluno estudou muito, mas não passou.”', nota: 'Claro, correto e mais forte.' },
          { texto: 'Antes: “Eu acho que talvez possa ser que chova.”', nota: 'Acúmulo de expressões de dúvida.' },
          { texto: 'Depois: “Talvez chova.”', nota: 'A mesma ideia, sem excesso.' }
        ] },
        { titulo: 'Reescrever é pensar', texto: 'Revisar não é castigar o texto: é ajudá-lo a dizer o que você quer. Depois de escrever, pergunte: **o que eu quero que o leitor entenda?** Se uma frase não colabora, corte. Se falta uma ponte entre ideias, acrescente um conectivo. Se uma palavra pode ser entendida de dois jeitos, reformule. Estilo é escolha consciente — e a clareza vem antes do enfeite.', exemplos: [
          { texto: 'Antes: “A reunião, que aconteceu ontem, ela foi muito produtiva.”', nota: 'Sujeito repetido (“A reunião... ela”).' },
          { texto: 'Depois: “A reunião de ontem foi muito produtiva.”', nota: 'Mais direto e correto.' }
        ] }
      ],
      dica: 'Termine sempre com uma leitura final em voz alta. Se você precisar respirar no meio de uma frase ou voltar atrás para entender, corte ou reorganize.',
      fontes: ['Antunes, Aula de português: encontro & diálogo', 'Neves, Guia de uso do português', 'Koch & Travaglia, A coerência textual'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é a melhor reescrita de “O aluno ele estudou muito, mas, porém não passou”?', opcoes: ['O aluno estudou muito, mas não passou.', 'O aluno ele estudou muito, mas não passou.', 'O aluno estudou muito, porém, mas não passou.', 'Ele aluno estudou muito, mas não passou.'], correta: 0, explicacao: 'Eliminamos o sujeito repetido (“o aluno ele”) e o conectivo redundante (“mas, porém”). A frase fica clara e correta.' },
        { tipo: 'judge', enunciado: 'Na revisão, cortar palavras desnecessárias ajuda a clarear o texto.', correta: true, explicacao: 'Retirar repetições e expressões vazias deixa a mensagem mais direta e fácil de entender.' },
        { tipo: 'cloze', enunciado: 'Escolha a versão mais clara e correta.', antes: '', depois: '', opcoes: ['A reunião de ontem foi muito produtiva.', 'A reunião, que aconteceu ontem, ela foi muito produtiva.', 'A reunião ontem ela foi produtiva muito.', 'A reunião de ontem, foi muito produtiva.'], correta: 0, explicacao: 'A primeira evita a repetição do sujeito (“a reunião... ela”) e não separa sujeito e verbo por vírgula.' },
        { tipo: 'order', enunciado: 'Ordene as etapas de uma boa revisão.', resposta: ['Ler em voz alta', 'Conferir estrutura e concordância', 'Cortar repetições', 'Ajustar pontuação e registro'], extras: ['Adicionar palavras difíceis'], explicacao: 'Primeiro lemos para perceber problemas; depois conferimos estrutura e concordância; cortamos excessos; por fim ajustamos pontuação e registro. Palavras difíceis não são uma etapa de clareza.' }
      ]
    }
  ]
});
