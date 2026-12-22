LV.add({
  id: 'adverbios', ordem: 3, icone: '🌤️', cor: '#C8870B', corSuave: '#FFF6DF',
  titulo: 'Advérbios e circunstâncias', subtitulo: 'Onde, quando e como',
  descricao: 'Palavras que dão contexto ao verbo, ao adjetivo e à frase inteira — e que quase nunca variam.',
  aulas: [
    {
      id: 'adv-1', titulo: 'O que é advérbio?', duracao: 5, nivel: 'Base',
      resumo: 'O advérbio é invariável e modifica verbo, adjetivo, outro advérbio ou a frase toda.',
      aprenda: [
        { titulo: 'A palavra que dá contexto', texto: 'O advérbio é uma palavra **invariável**: não ganha feminino nem plural para concordar com ninguém. Como advérbio, “muito” fica igual em “Ela corre muito” e “Elas correm muito”. Ele modifica um verbo, um adjetivo, outro advérbio ou a frase inteira.', exemplos: [
          { texto: 'Ontem, o time jogou muito bem aqui.', nota: '“Ontem” (tempo) modifica “jogou”; “muito” intensifica “bem”; “bem” (modo) e “aqui” (lugar) completam “jogou”.' },
          { texto: 'Ela é muito gentil.', nota: '“Muito” intensifica o adjetivo “gentil”.' },
          { texto: 'Infelizmente, choveu.', nota: '“Infelizmente” modifica a frase inteira.' }
        ] },
        { titulo: 'Como reconhecer', texto: 'Pergunte ao verbo, ao adjetivo ou à frase: **Como? Quando? Onde? Quanto? Com que frequência?** As respostas costumam ser advérbios ou locuções adverbiais.', exemplos: [
          { texto: 'Cheguei cedo.', nota: 'Quando? Cedo.' },
          { texto: 'Falei baixo.', nota: 'Como? Baixo.' },
          { texto: 'Moro perto.', nota: 'Onde? Perto.' }
        ] }
      ],
      dica: 'Advérbio não é enfeite: ele responde a uma pergunta sobre o verbo, o adjetivo ou a frase. E, como advérbio, não vai para o plural.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Gramática de usos do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ontem, estudei bastante”, quais palavras são advérbios?', texto: 'Ontem, estudei bastante.', opcoes: ['Ontem e bastante', 'Ontem e estudei', 'estudei e bastante', 'Somente Ontem'], correta: 0, explicacao: '“Ontem” indica tempo; “bastante” indica intensidade (quanto estudei). “Estudei” é o verbo.' },
        { tipo: 'judge', enunciado: 'Em “As meninas falam alto”, a palavra “alto” é advérbio e não vai para o plural.', texto: 'As meninas falam alto.', correta: true, explicacao: '“Alto” modifica o verbo “falam” (falam de que modo?) e é advérbio. Fica invariável.' },
        { tipo: 'cloze', enunciado: 'Complete com o advérbio de intensidade que modifica “bem”.', antes: 'Ela canta', depois: 'bem.', opcoes: ['muito', 'muita', 'muitas', 'muitos'], correta: 0, explicacao: '“Muito” modifica o advérbio “bem” e é invariável. As formas “muita(s)” e “muitos” acompanham substantivos.' },
        { tipo: 'choice', enunciado: 'Em qual frase “muito” é advérbio?', opcoes: ['Ela estuda muito.', 'Muitas pessoas chegaram.', 'Tenho muitos livros.', 'Comprei muitas flores.'], correta: 0, explicacao: 'Em “estuda muito”, “muito” modifica o verbo e não varia. Nas demais, acompanha e concorda com um substantivo.' }
      ]
    },
    {
      id: 'adv-2', titulo: 'As circunstâncias do advérbio', duracao: 5, nivel: 'Base',
      resumo: 'Tempo, lugar, modo, intensidade, negação, afirmação e dúvida — sem esquecer as locuções adverbiais.',
      aprenda: [
        { titulo: 'Sete famílias tradicionais', texto: 'A classificação escolar costuma distribuir os advérbios em: **tempo** (hoje, sempre, cedo), **lugar** (aqui, longe, fora), **modo** (bem, assim, depressa), **intensidade** (muito, pouco, tão, demais), **negação** (não, nunca, jamais), **afirmação** (sim, certamente) e **dúvida** (talvez, provavelmente). A frequência (“sempre”, “raramente”) costuma entrar em tempo.', exemplos: [
          { texto: 'Nunca diga “nunca” de novo.', nota: '“Nunca” = negação; “de novo” = tempo.' },
          { texto: 'Talvez eu vá à festa.', nota: '“Talvez” = dúvida.' },
          { texto: 'Ela respondeu calmamente.', nota: '“Calmamente” = modo.' }
        ] },
        { titulo: 'Locuções adverbiais', texto: 'Uma **locução adverbial** é um conjunto de palavras com valor de advérbio: “às vezes”, “de repente”, “em silêncio”, “ao lado”, “sem dúvida”, “à noite”, “de propósito”. Alguns estudiosos ampliam as circunstâncias para incluir **causa**, **finalidade**, **concessão** e **condição**, muitas vezes expressas por locuções.', exemplos: [
          { texto: 'Às vezes, o silêncio ensina.', nota: 'Tempo/frequência.' },
          { texto: 'Ela entrou em silêncio.', nota: 'Modo.' },
          { texto: 'Ficou em casa por causa da chuva.', nota: 'Causa.' }
        ] }
      ],
      dica: 'Não tente decorar listas gigantes. Primeiro pergunte que circunstância a palavra ou locução acrescenta: quando, onde, como, quanto, por quê?',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Gramática de usos do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Talvez eu vá à festa”, “talvez” expressa:', texto: 'Talvez eu vá à festa.', opcoes: ['dúvida', 'tempo', 'modo', 'lugar'], correta: 0, explicacao: '“Talvez” marca possibilidade, hipótese: dúvida.' },
        { tipo: 'cloze', enunciado: 'Qual locução adverbial de modo completa a frase?', antes: 'Ela respondeu', depois: '.', opcoes: ['com calma', 'às vezes', 'ao lado', 'sem dúvida'], correta: 0, explicacao: '“Com calma” indica como ela respondeu (modo). “Às vezes” é tempo; “ao lado” é lugar; “sem dúvida” é afirmação.' },
        { tipo: 'judge', enunciado: 'Em “De repente, o telefone tocou”, a expressão “de repente” é uma locução adverbial.', texto: 'De repente, o telefone tocou.', correta: true, explicacao: '“De repente” equivale ao advérbio “repentinamente” e indica o modo como o telefone tocou.' },
        { tipo: 'choice', enunciado: 'Qual opção associa corretamente advérbio e circunstância?', opcoes: ['sempre — tempo', 'aqui — modo', 'bem — lugar', 'talvez — intensidade'], correta: 0, explicacao: '“Sempre” indica tempo/frequência. “Aqui” é lugar, “bem” é modo e “talvez” é dúvida.' }
      ]
    },
    {
      id: 'adv-3', titulo: 'Grau, -mente e palavras camaleão', duracao: 6, nivel: 'Essencial',
      resumo: 'Comparativo, superlativo, advérbios em -mente e palavras como “meio”, “bastante” e “caro”, que mudam de função conforme o contexto.',
      aprenda: [
        { titulo: 'Grau e formação em -mente', texto: 'Advérbios podem ter **grau comparativo** (“fala tão bem quanto eu”; “fala melhor que eu”) e **superlativo** (“fala muito bem”). Muitos advérbios de modo terminam em **-mente**, formados a partir do feminino do adjetivo: clara → claramente; fácil → facilmente; feliz → felizmente. Quando dois advérbios em -mente estão coordenados, o sufixo pode aparecer só no último: “clara e objetivamente”.', exemplos: [
          { texto: 'Ela fala melhor que eu.', nota: 'Comparativo de superioridade de “bem”: melhor.' },
          { texto: 'Ele explicou tudo claramente.', nota: 'Adjetivo “claro” → “claramente”.' },
          { texto: 'Falou clara e objetivamente.', nota: 'Equivale a “claramente e objetivamente”. O sufixo fica só no último.' }
        ] },
        { titulo: 'Palavras camaleão', texto: 'Algumas palavras são advérbios em um contexto e adjetivos ou pronomes em outro. **Meio** = um pouco é advérbio invariável (“Ela está meio cansada”); **meia** = metade é numeral/adjetivo (“Comi meia pizza”). **Bastante** = muito (advérbio, invariável) ou “muitos” (pronome/adjetivo variável: “bastantes dúvidas”). **Caro** = advérbio com “custar” (“custou caro”); adjetivo quando qualifica nome (“livro caro”).', exemplos: [
          { texto: 'Ela está meio cansada.', nota: '“Meio” = um pouco; advérbio, não varia.' },
          { texto: 'Comi meia pizza.', nota: '“Meia” = metade; varia e concorda com “pizza”.' },
          { texto: 'O vestido custou caro.', nota: '“Caro” modifica “custou”: advérbio.' }
        ] }
      ],
      dica: 'Pergunte: a palavra modifica um verbo, adjetivo ou advérbio? Então é advérbio e não varia. Se acompanha um nome, concorda com ele.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete: “Ela está ___ cansada.” (um pouco)', antes: 'Ela está', depois: 'cansada.', opcoes: ['meio', 'meia', 'meias', 'meios'], correta: 0, explicacao: 'Aqui “meio” é advérbio e significa “um pouco”. Não varia.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Comi meia pizza e fiquei meio satisfeita.', 'Comi meio pizza e fiquei meia satisfeita.', 'Comi meia pizza e fiquei meia satisfeita.', 'Comi meio pizza e fiquei meio satisfeita.'], correta: 0, explicacao: '“Meia pizza” = metade (varia). “Meio satisfeita” = um pouco (advérbio, invariável).' },
        { tipo: 'judge', enunciado: 'Em “O vestido custou caro”, “caro” é advérbio e não concorda com “vestido”.', texto: 'O vestido custou caro.', correta: true, explicacao: '“Caro” modifica o verbo “custou” e indica o preço por que foi vendido. Não é adjetivo do vestido.' },
        { tipo: 'choice', enunciado: 'Qual é a forma correta de unir os advérbios “clara” e “objetivamente”?', opcoes: ['clara e objetivamente', 'claro e objetivamente', 'clara e objetiva', 'claramente e objetiva'], correta: 0, explicacao: 'Na norma-padrão, o sufixo -mente pode aparecer só no último advérbio da coordenação: “clara e objetivamente” = “claramente e objetivamente”.' }
      ]
    },
    {
      id: 'adv-4', titulo: 'Onde, aonde, mal e mau', duracao: 5, nivel: 'Essencial',
      resumo: 'Onde fica, aonde vai. Mal é o oposto de bem; mau é o oposto de bom. Pare de tropeçar nesses pares.',
      aprenda: [
        { titulo: 'Onde fica? Para onde vai?', texto: '**Onde** indica lugar em que se está ou acontece algo (localização): “Onde você mora?”. **Aonde** indica a lugar (direção, movimento), com verbos como ir, chegar, voltar, levar: “Aonde você vai?”. **Donde** (ou “de onde”) indica origem: “Donde você veio?”. Como relativo, “onde” retoma lugar (“A escola onde estudo”); para ideias, prefira “em que” (“A situação em que estamos”).', exemplos: [
          { texto: 'Onde você mora?', nota: 'Lugar em que se mora.' },
          { texto: 'Aonde você vai nas férias?', nota: 'Direção do verbo “ir”.' },
          { texto: 'A situação em que vivemos mudou.', nota: '“Situação” não é lugar; use “em que”.' }
        ] },
        { titulo: 'Mal ou mau?', texto: '**Mal** é advérbio (oposto de bem): “Ele joga mal”. Também pode ser substantivo (“O mal existe”) ou conjunção temporal (= assim que): “Mal chegou, começou a chover”. **Mau** é adjetivo (oposto de bom), com feminino “má” e plural “maus/más”: “Um mau exemplo”, “Uma má notícia”.', exemplos: [
          { texto: 'Ele foi mal na prova.', nota: 'Advérbio: oposto de “bem”.' },
          { texto: 'Ele deu um mau exemplo.', nota: 'Adjetivo: oposto de “bom”; concorda com “exemplo”.' },
          { texto: 'Mal abriu a porta, o cachorro correu.', nota: '“Mal” = assim que.' }
        ] }
      ],
      dica: 'Teste com “bem” e “bom”. Se “bem” encaixar, use “mal”: “jogou bem/mal”. Se “bom” encaixar, use “mau”: “um bom/mau exemplo”.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete a pergunta com a forma adequada.', antes: '', depois: 'você vai nas férias?', opcoes: ['Aonde', 'Onde', 'Donde', 'Em onde'], correta: 0, explicacao: 'O verbo “ir” pede ideia de direção: aonde = a que lugar.' },
        { tipo: 'cloze', enunciado: 'Complete a pergunta com a forma adequada.', antes: '', depois: 'você mora?', opcoes: ['Onde', 'Aonde', 'Donde', 'Para onde'], correta: 0, explicacao: '“Morar” indica permanência/localização: onde = em que lugar.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Ele foi mal na prova porque estudou pouco.', 'Ele foi mau na prova porque estudou pouco.', 'Ele foi mal na prova porque estudou mau.', 'Ele foi mau na prova porque estudou mal.'], correta: 0, explicacao: '“Mal” é oposto de “bem” (foi bem / foi mal). “Mau” é adjetivo e precisa de um substantivo: “um mau aluno”.' },
        { tipo: 'judge', enunciado: 'Em “Mal abriu a porta, o cachorro correu”, “mal” significa “assim que”.', texto: 'Mal abriu a porta, o cachorro correu.', correta: true, explicacao: 'Nesse contexto, “mal” é conjunção temporal e equivale a “assim que”.' }
      ]
    }
  ]
});
