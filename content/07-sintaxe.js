LV.add({
  id: 'sintaxe', ordem: 7, icone: '🧱', cor: '#2E5AAC', corSuave: '#EBF1FF',
  titulo: 'A arquitetura da frase', subtitulo: 'Sujeito, predicado e períodos',
  descricao: 'Desmonte frases em peças, entenda a transitividade dos verbos e veja como as orações se conectam.',
  aulas: [
    {
      id: 'sint-1', titulo: 'Frase, oração e período', duracao: 5, nivel: 'Base',
      resumo: 'Frase tem sentido completo. Oração gira em torno de um verbo. Período é a frase formada por uma ou mais orações.',
      aprenda: [
        { titulo: 'Três tamanhos de tijolo', texto: '**Frase** é uma unidade com sentido completo; pode ter verbo ou não (“Fogo!”, “Que dia lindo!”, “A menina sorriu”). **Oração** é a estrutura organizada em torno de um verbo ou locução verbal (“A menina sorriu” = 1 oração; “A menina sorriu e o menino aplaudiu” = 2 orações). **Período** é a frase formada por uma ou mais orações: **simples** (uma oração) ou **composto** (duas ou mais).', exemplos: [
          { texto: 'Fogo!', nota: 'Frase nominal: tem sentido, mas não tem verbo; portanto, não é oração.' },
          { texto: 'O sino tocou.', nota: 'Período simples: uma frase, uma oração.' },
          { texto: 'O sino tocou e todos saíram.', nota: 'Período composto: duas orações.' }
        ] },
        { titulo: 'Cuidado com as armadilhas', texto: 'Uma **locução verbal** (auxiliar + principal em forma nominal) conta como um só verbo: “Estou estudando” = uma oração; “Vou viajar” = uma oração. Já “Quero estudar” tem dois verbos com sentido pleno: “querer” não é auxiliar, então a tradição gramatical reconhece duas orações (“Quero” + “estudar”).', exemplos: [
          { texto: 'Estou estudando para a prova.', nota: 'Locução verbal “estou estudando” = uma oração.' },
          { texto: 'Quero estudar para a prova.', nota: 'Tradicionalmente, duas orações: “quero” e “estudar”.' },
          { texto: 'Boa tarde!', nota: 'Frase nominal, sem oração.' }
        ] }
      ],
      dica: 'Conte os verbos com sentido pleno. Cada um abre uma oração. Locução verbal conta como um verbo só.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Quantas orações há em “A menina chegou, abriu o caderno e começou a prova”?', texto: 'A menina chegou, abriu o caderno e começou a prova.', opcoes: ['Três', 'Uma', 'Duas', 'Quatro'], correta: 0, explicacao: 'Há três verbos plenos: chegou, abriu e começou. Cada um forma uma oração.' },
        { tipo: 'judge', enunciado: '“Fogo!” é uma frase, mas não é uma oração.', texto: 'Fogo!', correta: true, explicacao: 'A frase nominal tem sentido completo, mas não tem verbo. Sem verbo, não há oração.' },
        { tipo: 'choice', enunciado: 'Qual trecho é um período simples?', opcoes: ['O sino tocou.', 'O sino tocou e todos saíram.', 'Quando o sino tocou, todos saíram.', 'O sino tocou; todos, porém, ficaram.'], correta: 0, explicacao: '“O sino tocou” tem apenas um verbo, portanto uma oração. Os demais têm duas orações.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma que forma uma locução verbal (uma só oração).', antes: 'Estou', depois: 'a lição.', opcoes: ['estudando', 'estudar', 'estudei', 'estudava'], correta: 0, explicacao: '“Estou” é auxiliar e pede o gerúndio “estudando”. O conjunto “estou estudando” é uma locução verbal, com uma só oração.' }
      ]
    },
    {
      id: 'sint-2', titulo: 'Sujeito, predicado e tipos de sujeito', duracao: 6, nivel: 'Essencial',
      resumo: 'Sujeito é o termo com que o verbo concorda. Ele pode ser simples, composto, oculto, indeterminado, e há orações sem sujeito.',
      aprenda: [
        { titulo: 'Sujeito e predicado', texto: 'O **sujeito** é o termo com o qual o verbo concorda. O **predicado** é o que se diz sobre ele. Em “Os estudantes organizaram a feira”, o sujeito é “Os estudantes” e o predicado é “organizaram a feira”. O sujeito pode vir depois do verbo: em “Chegaram os convidados”, o sujeito é “os convidados”.', exemplos: [
          { texto: 'Os estudantes organizaram a feira.', nota: 'Sujeito simples: núcleo “estudantes”.' },
          { texto: 'Chegaram os convidados.', nota: 'Sujeito posposto: núcleo “convidados”.' },
          { texto: 'Naquela tarde, os alunos e os professores se reuniram.', nota: 'Sujeito composto: dois núcleos (“alunos”, “professores”).' }
        ] },
        { titulo: 'Tipos de sujeito', texto: '**Simples**: um núcleo (“A turma venceu”). **Composto**: mais de um (“Alunos e professores participaram”). **Oculto ou desinencial**: não aparece, mas a desinência do verbo o identifica (“Chegamos cedo” = nós). **Indeterminado**: não se sabe ou não se quer dizer quem (“Roubaram a bicicleta”; “Precisa-se de ajuda”). **Oração sem sujeito**: verbos impessoais (“Havia muitos livros”; “Fazia frio”; “Choveu”). Em “Vendem-se casas”, o sujeito é “casas”, paciente.', exemplos: [
          { texto: 'Roubaram minha bicicleta.', nota: 'Indeterminado: verbo na 3ª pessoa do plural, sem sujeito expresso ou identificável.' },
          { texto: 'Havia muitos livros na estante.', nota: 'Oração sem sujeito: “haver” = existir é impessoal.' },
          { texto: 'Vendem-se casas.', nota: 'Sujeito paciente: “casas”. O verbo concorda com ele.' }
        ] }
      ],
      dica: 'Sujeito não é “quem pratica a ação”; é o termo com quem o verbo concorda. Em “Vendem-se casas”, o sujeito é “casas”, mesmo sem praticar nada.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é o núcleo do sujeito em “Chegaram os livros que encomendei”?', texto: 'Chegaram os livros que encomendei.', opcoes: ['livros', 'encomendei', 'chegaram', 'que'], correta: 0, explicacao: 'O sujeito é “os livros que encomendei”; o núcleo é “livros”. “Que encomendei” é uma oração adjetiva que caracteriza os livros.' },
        { tipo: 'judge', enunciado: 'Em “Roubaram minha bicicleta”, o sujeito é indeterminado.', texto: 'Roubaram minha bicicleta.', correta: true, explicacao: 'O verbo está na 3ª pessoa do plural, mas não há um sujeito identificado. É sujeito indeterminado.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: '', depois: 'muitos livros na estante.', opcoes: ['Havia', 'Haviam', 'Existia', 'Houveram'], correta: 0, explicacao: '“Haver” no sentido de existir é impessoal: fica na 3ª pessoa do singular, mesmo com “muitos livros”. “Haviam” e “houveram” não são aceitos aqui.' },
        { tipo: 'choice', enunciado: 'Em qual frase o sujeito é oculto?', opcoes: ['Chegamos cedo à reunião.', 'Os alunos chegaram cedo.', 'Choveu forte.', 'Precisa-se de voluntários.'], correta: 0, explicacao: 'A terminação “-mos” identifica o sujeito “nós”, que não aparece. Em “Choveu”, não há sujeito; em “Precisa-se”, é indeterminado.' }
      ]
    },
    {
      id: 'sint-3', titulo: 'Predicado e transitividade', duracao: 6, nivel: 'Essencial',
      resumo: 'Predicado verbal, nominal ou verbo-nominal. Verbos intransitivos, transitivos diretos, indiretos e diretos e indiretos.',
      aprenda: [
        { titulo: 'Que tipo de predicado?', texto: '**Predicado verbal**: verbo significativo + complementos (“A menina comprou pão”). **Predicado nominal**: verbo de ligação + predicativo do sujeito (“A menina está feliz”). **Predicado verbo-nominal**: verbo significativo + predicativo (“A menina chegou feliz”; “O júri elegeu a menina vencedora”). Verbos de ligação típicos: ser, estar, ficar, parecer, permanecer, continuar, tornar-se.', exemplos: [
          { texto: 'A turma ficou animada.', nota: 'Predicado nominal: “ficou” é de ligação; “animada” é predicativo do sujeito.' },
          { texto: 'O atleta chegou cansado.', nota: 'Predicado verbo-nominal: “chegou” (ação) + “cansado” (predicativo do sujeito).' },
          { texto: 'O júri elegeu a aluna vencedora.', nota: 'Verbo-nominal: “elegeu” + “vencedora” (predicativo do objeto).' }
        ] },
        { titulo: 'A transitividade do verbo', texto: '**Intransitivo**: não pede complemento (“O bebê dormiu”). **Transitivo direto**: complemento sem preposição obrigatória (“Comprei o livro”). **Transitivo indireto**: complemento com preposição (“Gosto de música”). **Transitivo direto e indireto**: dois complementos (“Entreguei o livro ao professor”). Alguns verbos mudam de sentido e de regência; a trilha de regência aprofunda esse ponto.', exemplos: [
          { texto: 'Gosto de música.', nota: 'Transitivo indireto: gostar de algo.' },
          { texto: 'Entreguei o relatório à coordenação.', nota: 'Direto e indireto: entregar algo (o relatório) a alguém (à coordenação).' },
          { texto: 'O bebê dormiu a noite inteira.', nota: 'Intransitivo: “a noite inteira” é adjunto adverbial de tempo, não complemento.' }
        ] }
      ],
      dica: 'Pergunte ao verbo: o quê? (direto) de quê? a quem? em quê? (indireto). Se nada faltar para o sentido, ele é intransitivo.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Azeredo, Gramática Houaiss da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “A turma ficou animada”, qual é o tipo de predicado?', texto: 'A turma ficou animada.', opcoes: ['nominal', 'verbal', 'verbo-nominal', 'inexistente'], correta: 0, explicacao: '“Ficou” é verbo de ligação e “animada” é predicativo do sujeito. Portanto, predicado nominal.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'Ela entregou o relatório', depois: 'coordenação.', opcoes: ['à', 'a', 'há', 'ao'], correta: 0, explicacao: '“Entregar algo a alguém” é transitivo direto e indireto. “A” + “a coordenação” = “à coordenação”.' },
        { tipo: 'judge', enunciado: 'Em “O atleta chegou cansado”, “cansado” é predicativo do sujeito e o predicado é verbo-nominal.', texto: 'O atleta chegou cansado.', correta: true, explicacao: '“Chegou” indica ação (chegar) e “cansado” atribui estado ao sujeito. Por isso, verbo-nominal.' },
        { tipo: 'choice', enunciado: 'Classifique o verbo de “Gosto de música”.', texto: 'Gosto de música.', opcoes: ['transitivo indireto', 'transitivo direto', 'intransitivo', 'de ligação'], correta: 0, explicacao: '“Gostar” pede complemento com preposição: gostar de algo. É transitivo indireto.' }
      ]
    },
    {
      id: 'sint-4', titulo: 'Períodos compostos: conectar ideias', duracao: 6, nivel: 'Desafio',
      resumo: 'Coordenação: orações independentes. Subordinação: uma oração exerce função na outra. Os conectivos revelam a relação de sentido.',
      aprenda: [
        { titulo: 'Coordenação e subordinação', texto: 'Na **coordenação**, as orações são independentes: “Estudei e passei”; “Estudei, mas não passei”. Na **subordinação**, uma oração exerce função sintática na outra: “Espero que você passe” (a oração “que você passe” completa o sentido de “espero”). As subordinadas podem ser **substantivas** (funcionam como nome), **adjetivas** (caracterizam um nome: “O aluno que estuda passa”) e **adverbiais** (indicam circunstância: “Saiu porque chovia”).', exemplos: [
          { texto: 'Estudei, mas não passei.', nota: 'Coordenação adversativa: as orações são independentes.' },
          { texto: 'Espero que você venha.', nota: 'Subordinada substantiva: “que você venha” é objeto direto de “espero”.' },
          { texto: 'Saiu porque chovia.', nota: 'Subordinada adverbial causal.' }
        ] },
        { titulo: 'O valor dos conectivos', texto: '**Adição**: e, além disso. **Oposição**: mas, porém, entretanto, contudo. **Conclusão**: logo, portanto, assim, por isso. **Explicação/causa**: pois, porque, já que. **Condição**: se, caso. **Concessão**: embora, ainda que, mesmo que. **Tempo**: quando, enquanto, assim que. **Finalidade**: para que, a fim de que. **Consequência**: tão... que, de modo que. O conectivo certo depende da relação de sentido, não do som.', exemplos: [
          { texto: 'Embora estivesse cansado, terminou a prova.', nota: 'Concessão: o fato contrário não impediu o resultado.' },
          { texto: 'Estudei com método; portanto, fui aprovado.', nota: 'Conclusão.' },
          { texto: 'Se você estudar com calma, vai entender.', nota: 'Condição.' }
        ] }
      ],
      dica: 'Antes de escolher o conectivo, diga em voz baixa qual é a relação entre as ideias: soma, oposição, causa, consequência, condição, concessão? Depois escolha.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Neves, Gramática de usos do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Embora estivesse cansado, terminou a prova”, a oração iniciada por “Embora” expressa:', texto: 'Embora estivesse cansado, terminou a prova.', opcoes: ['concessão', 'causa', 'finalidade', 'conclusão'], correta: 0, explicacao: '“Embora” marca uma concessão: o cansaço poderia impedir a prova, mas não impediu.' },
        { tipo: 'cloze', enunciado: 'Complete com a ideia de conclusão.', antes: 'Estudei com método;', depois: 'fui aprovado.', opcoes: ['portanto', 'embora', 'porque', 'caso'], correta: 0, explicacao: '“Portanto” liga uma conclusão: estudei com método, logo fui aprovado.' },
        { tipo: 'order', enunciado: 'Monte um período com ideia de condição.', resposta: ['Se', 'você', 'estudar', 'com', 'calma,', 'vai', 'entender.'], extras: ['embora'], explicacao: '“Se” introduz a condição; “embora” traria concessão e não caberia bem na frase.' },
        { tipo: 'judge', enunciado: 'Em “Espero que você venha”, a oração “que você venha” completa o sentido de “espero”; por isso é subordinada substantiva.', texto: 'Espero que você venha.', correta: true, explicacao: 'A oração funciona como objeto direto de “espero” — função típica de substantivo. Por isso é subordinada substantiva.' }
      ]
    }
  ]
});
