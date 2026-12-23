/* Língua Viva — trilhas avançadas para concurso (13 a 15).
   Mesmo formato das demais trilhas: LV.add({...}). */
LV.add({
  id: 'concurso-gramatica', ordem: 13, icone: '🏛️', cor: '#1F4E79', corSuave: '#E8F0F8',
  titulo: 'Gramática para concurso', subtitulo: 'Os pontos que mais caem nas provas',
  descricao: 'Colocação pronominal, o “que” e o “se”, regência verbal e concordância nos casos que mais derrubam candidatos.',
  aulas: [
    {
      id: 'pronomes-obliquos', titulo: 'Colocação pronominal', duracao: 7, nivel: 'Desafio',
      resumo: 'Próclise, mesóclise e ênclise dependem de uma pergunta: existe palavra atrativa antes do verbo?',
      aprenda: [
        { titulo: 'Próclise, mesóclise e ênclise', texto: 'Em regra, o pronome oblíquo átono vem depois do verbo (ênclise) no início de frase e depois de vírgula. Vem antes do verbo (próclise) quando há palavra atrativa: não, nunca, ninguém, que, quem, se e advérbios. Com futuro do presente ou do pretérito sem palavra atrativa, usa-se a mesóclise: “dir-lhe-ei”.', exemplos: [
          { texto: 'Não me esqueça.', nota: 'Palavra atrativa “não”: próclise.' },
          { texto: 'Dir-me-ão a verdade.', nota: 'Futuro do presente sem atrativo: mesóclise.' }
        ] },
        { titulo: 'Gerúndio e infinitivo', texto: 'Com gerúndio sem atrativo, a norma padrão usa ênclise: “vendo-o”. Com “em” antes do gerúndio, usa-se próclise: “em se tratando”. Depois de verbo auxiliar, o pronome pode vir antes do auxiliar, entre ele e o infinitivo ou depois do infinitivo: “vou lhe dizer” ou “vou dizer-lhe”.', exemplos: [
          { texto: 'Vendo-o de longe, acenei.', nota: 'Gerúndio sem atrativo: ênclise.' },
          { texto: 'Em se tratando de prazos, seja rigoroso.', nota: '“Em” antes do gerúndio pede próclise.' }
        ] }
      ],
      dica: 'Procure primeiro a palavra atrativa. Sem ela, a ênclise costuma ser a forma padrão; com futuro, pense em mesóclise.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete a frase com o pronome correto.', antes: 'Ninguém', depois: 'avisou do atraso.', opcoes: ['me', 'mim', 'eu', 'lhe'], correta: 0, explicacao: 'O indefinido “ninguém” é palavra atrativa: o pronome vem antes do verbo.' },
        { tipo: 'choice', enunciado: 'Qual frase está de acordo com a norma de colocação?', opcoes: ['Não se esqueça de levar o documento.', 'Não esqueça-se de levar o documento.', 'Esqueça-se não de levar o documento.', 'Não-se esqueça de levar o documento.'], correta: 0, explicacao: 'Com a palavra atrativa “não”, o pronome fica antes do verbo: não se esqueça.' },
        { tipo: 'judge', enunciado: 'A frase está correta quanto à colocação pronominal.', texto: 'Dir-me-ão o resultado amanhã.', correta: true, explicacao: 'Futuro do presente sem palavra atrativa: a mesóclise é a forma padrão.' },
        { tipo: 'order', enunciado: 'Monte a frase com a colocação correta.', resposta: ['Não', 'me', 'esqueça', 'da', 'reunião.'], extras: ['se'], explicacao: 'Com a palavra atrativa “não”, o pronome vem antes do verbo: “não me esqueça”.' }
      ]
    },
    {
      id: 'que-se', titulo: 'O “que” e o “se”', duracao: 7, nivel: 'Desafio',
      resumo: 'O mesmo “que” e o mesmo “se” podem ter funções diferentes. O teste certo muda a resposta.',
      aprenda: [
        { titulo: 'Que: conjunção ou pronome relativo', texto: 'O “que” é conjunção integrante quando introduz uma oração que completa um verbo ou um nome (“espero que venha”). É pronome relativo quando retoma um termo anterior (“o livro que li”). Teste: se dá para trocar por “o qual”, é relativo.', exemplos: [
          { texto: 'Espero que você venha.', nota: 'Conjunção integrante: não há termo para trocar por “o qual”.' },
          { texto: 'O livro que li é ótimo.', nota: 'Pronome relativo: “o qual” funciona.' }
        ] },
        { titulo: 'Se: reflexivo, indeterminação ou apassivadora', texto: 'O “se” pode ser pronome reflexivo (“ele se olhou”), índice de indeterminação do sujeito (“precisa-se de ajuda”, verbo sem sujeito definido) ou partícula apassivadora (“vendem-se casas”, em que o verbo concorda com o paciente). Com indeterminação, o verbo fica no singular.', exemplos: [
          { texto: 'Vendem-se apartamentos.', nota: 'Apassivadora: o verbo concorda com “apartamentos”.' },
          { texto: 'Precisa-se de motoristas.', nota: 'Indeterminação: o verbo fica no singular.' }
        ] }
      ],
      dica: 'Para o “se”, pergunte: o verbo tem sujeito? Se não, é indeterminação. Se o sujeito é o paciente, é apassivadora.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Precisa-se de bons profissionais”, o “se” é:', opcoes: ['pronome reflexivo', 'índice de indeterminação do sujeito', 'partícula apassivadora', 'conjunção integrante'], correta: 1, explicacao: 'O verbo não tem sujeito definido e fica no singular: é indeterminação.' },
        { tipo: 'judge', enunciado: 'O verbo concorda corretamente na frase.', texto: 'Vendem-se apartamentos novos.', correta: true, explicacao: 'Com “se” apassivador, o verbo concorda com o sujeito paciente, que é plural.' },
        { tipo: 'choice', enunciado: 'Qual frase tem “que” como pronome relativo?', opcoes: ['Acho que vai chover.', 'O livro que você indicou chegou.', 'Ele disse que chegaria cedo.', 'Quero que você venha.'], correta: 1, explicacao: 'Em “o livro que você indicou”, o “que” retoma “livro” e pode ser trocado por “o qual”.' },
        { tipo: 'cloze', enunciado: 'Complete com a palavra adequada.', antes: 'Espero', depois: 'você chegue cedo.', opcoes: ['que', 'porque', 'quando', 'se'], correta: 0, explicacao: '“Espero que” introduz oração que completa o verbo: “que” é conjunção integrante.' },
        { tipo: 'order', enunciado: 'Monte a frase com “se” de indeterminação.', resposta: ['Precisa-se', 'de', 'profissionais', 'qualificados.'], extras: ['urgentemente'], explicacao: 'Com índice de indeterminação, o verbo fica na 3.ª pessoa do singular.' }
      ]
    },
    {
      id: 'regencia', titulo: 'Regência verbal', duracao: 7, nivel: 'Desafio',
      resumo: 'Alguns verbos mudam de regência conforme o sentido. Essa mudança é um dos pontos mais cobrados.',
      aprenda: [
        { titulo: 'O sentido define a regência', texto: 'Muitos verbos mudam de regência conforme o sentido. “Assistir” no sentido de ver pede a preposição “a”: “assisti ao jogo”. No sentido de prestar ajuda, é transitivo direto: “o enfermeiro assistiu o doente”.', exemplos: [
          { texto: 'Assisti ao filme ontem.', nota: 'Sentido de ver: preposição “a”.' },
          { texto: 'O enfermeiro assistiu o doente.', nota: 'Sentido de prestar auxílio: transitivo direto.' }
        ] },
        { titulo: 'Preferir e aspirar', texto: 'A construção recomendada na norma culta é “preferir X a Y”. “Aspirar”, no sentido de desejar, pede “a”: “aspiro ao cargo”.', exemplos: [
          { texto: 'Prefiro café a chá.', nota: 'Construção recomendada.' },
          { texto: 'Aspiro ao cargo de gerente.', nota: 'Desejar algo: preposição “a”.' }
        ] }
      ],
      dica: 'Na dúvida, troque o verbo por um sinônimo: se for “ver”, use “a”; se for “auxiliar”, o objeto é direto.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está de acordo com a regência de “assistir” no sentido de “ver”?', opcoes: ['Assisti o jogo.', 'Assisti ao jogo.', 'Assisti no jogo.', 'Assisti a jogo.'], correta: 1, explicacao: 'Ver um espetáculo pede a preposição “a”: assisti ao jogo.' },
        { tipo: 'cloze', enunciado: 'Complete com a preposição adequada.', antes: 'Prefiro café', depois: 'chá.', opcoes: ['a', 'do que', 'que', 'com'], correta: 0, explicacao: '“Preferir X a Y” é a construção recomendada na norma culta.' },
        { tipo: 'judge', enunciado: 'A frase respeita a regência de “obedecer”.', texto: 'Ele obedeceu às ordens do chefe.', correta: true, explicacao: 'Obedecer pede a preposição “a”. Com o artigo plural, temos “às” (a + as).' },
        { tipo: 'choice', enunciado: 'Qual frase está de acordo com a regência de “simpatizar”?', opcoes: ['Simpatizo a ele.', 'Simpatizo com ele.', 'Simpatizo em ele.', 'Simpatizo de ele.'], correta: 1, explicacao: '“Simpatizar” pede a preposição “com”: simpatizo com ele.' },
        { tipo: 'order', enunciado: 'Monte a frase com a regência de “aspirar”, no sentido de desejar.', resposta: ['Os', 'candidatos', 'aspiram', 'ao', 'cargo', 'público.'], extras: ['do'], explicacao: 'Aspirar, no sentido de desejar, pede a preposição “a”: aspiram ao cargo.' }
      ]
    },
    {
      id: 'concordancia-avancada', titulo: 'Concordância nos casos difíceis', duracao: 7, nivel: 'Desafio',
      resumo: 'Haver, fazer, sujeito composto e sujeito posposto: os quatro casos que mais aparecem em prova.',
      aprenda: [
        { titulo: 'Haver e fazer são impessoais', texto: 'Quando “haver” significa existir, e quando “fazer” ou “ser” indicam tempo decorrido, o verbo fica sempre no singular, mesmo com complemento plural: “houve reclamações”, “faz dois anos”.', exemplos: [
          { texto: 'Houve muitas reclamações.', nota: 'Haver com sentido de existir: singular.' },
          { texto: 'Faz dois anos que ele saiu.', nota: 'Fazer indicando tempo: singular.' }
        ] },
        { titulo: 'Sujeito composto e posposto', texto: 'Com sujeito composto anteposto ao verbo, o verbo vai para o plural. Com sujeito posposto e apassivadora, o verbo concorda com o sujeito que vem depois.', exemplos: [
          { texto: 'Ela e o irmão chegaram tarde.', nota: 'Sujeito composto anteposto: plural.' },
          { texto: 'Vendem-se casas e apartamentos.', nota: 'Apassivadora: plural, concordando com o sujeito posposto.' }
        ] }
      ],
      dica: 'Haver no sentido de existir é sempre singular. Sujeito composto antes do verbo pede plural.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Fazem dois anos que ele saiu.', 'Faz dois anos que ele saiu.', 'Fazem dois ano que ele saiu.', 'Faz dois ano que ele saíram.'], correta: 1, explicacao: 'Fazer indicando tempo fica no singular: faz dois anos.' },
        { tipo: 'judge', enunciado: 'A frase está correta.', texto: 'Houveram muitos problemas na reunião.', correta: false, explicacao: 'Haver com sentido de existir é impessoal: “houve muitos problemas”.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma verbal adequada.', antes: 'Ela e o irmão', depois: 'tarde.', opcoes: ['chegou', 'chegaram', 'chegava', 'chegavam'], correta: 1, explicacao: 'Sujeito composto anteposto ao verbo: o verbo vai para o plural.' },
        { tipo: 'order', enunciado: 'Monte a frase com o verbo “haver” corretamente conjugado.', resposta: ['Houve', 'muitas', 'reclamações', 'sobre', 'o', 'atraso.'], extras: ['houveram'], explicacao: 'Haver, no sentido de existir, é impessoal e fica no singular.' }
      ]
    }
  ]
});

LV.add({
  id: 'interpretacao', ordem: 14, icone: '🔎', cor: '#6B3FA0', corSuave: '#F1EBFA',
  titulo: 'Interpretação e semântica', subtitulo: 'Sentido, figura, referência e inferência',
  descricao: 'Figuras de linguagem, coesão, pressupostos, subentendidos e ambiguidade, com o tipo de pergunta que aparece em prova.',
  aulas: [
    {
      id: 'figuras-linguagem', titulo: 'Figuras de linguagem', duracao: 6, nivel: 'Desafio',
      resumo: 'Metáfora, metonímia, ironia, eufemismo e hipérbole. A pergunta-chave é: a palavra quer dizer outra coisa?',
      aprenda: [
        { titulo: 'Metáfora, metonímia e comparação', texto: 'Na metáfora, um termo substitui outro por semelhança implícita (“ele é um leão”). Na metonímia, a substituição se dá por proximidade ou relação (“li Machado de Assis”, o autor pelo livro). Na comparação, a semelhança aparece com um conectivo como “como” ou “feito”.', exemplos: [
          { texto: 'Aquele professor é um vulcão de ideias.', nota: 'Metáfora: semelhança implícita.' },
          { texto: 'Ouvi o Brasil inteiro reclamar.', nota: 'Metonímia: “o Brasil” pelo povo brasileiro.' }
        ] },
        { titulo: 'Ironia, eufemismo e hipérbole', texto: 'Ironia diz o contrário do que se pensa, com intenção crítica. Eufemismo suaviza uma expressão dura, como “faleceu” no lugar de “morreu”. Hipérbole exagera para enfatizar, como em “morri de rir”.', exemplos: [
          { texto: 'Que pontualidade a sua, chegando depois de todos!', nota: 'Ironia: o elogio tem sentido crítico.' },
          { texto: 'Ele nos deixou há um mês.', nota: 'Eufemismo para morte.' }
        ] }
      ],
      dica: 'Pergunte: a palavra fala de outra coisa (metáfora, metonímia), exagera (hipérbole) ou diz o contrário (ironia)?',
      fontes: ['Moisés, Dicionário de Termos Literários', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ele é um leão no trabalho”, a figura é:', opcoes: ['metonímia', 'metáfora', 'eufemismo', 'hipérbole'], correta: 1, explicacao: 'A semelhança com o leão é implícita, sem conectivo: metáfora.' },
        { tipo: 'judge', enunciado: 'A frase usa metonímia.', texto: 'Li Machado de Assis durante as férias.', correta: true, explicacao: 'O nome do autor substitui a obra por relação: metonímia.' },
        { tipo: 'choice', enunciado: 'Qual frase usa eufemismo?', opcoes: ['Morri de vergonha na frente de todos.', 'Ele nos deixou há um mês.', 'Essa prova é a coisa mais difícil do mundo.', 'Estou morrendo de fome.'], correta: 1, explicacao: 'Eufemismo suaviza uma expressão dura, como a morte.' },
        { tipo: 'choice', enunciado: 'Em “Que pontualidade a sua, chegando depois de todos!”, a figura é:', opcoes: ['ironia', 'eufemismo', 'metáfora', 'comparação'], correta: 0, explicacao: 'O elogio diz o contrário do que se pensa: é ironia.' },
        { tipo: 'order', enunciado: 'Monte uma frase com hipérbole.', resposta: ['Estou', 'morrendo', 'de', 'sono', 'depois', 'desse', 'turno.'], extras: ['morto'], explicacao: 'A hipérbole exagera para enfatizar: “morrendo de sono” não é literal.' }
      ]
    },
    {
      id: 'coesao-referencial', titulo: 'Coesão e referência', duracao: 6, nivel: 'Desafio',
      resumo: 'Anáfora, catáfora e elipse: descobrir a quem ou a que um termo se refere.',
      aprenda: [
        { titulo: 'Anáfora e catáfora', texto: 'Anáfora retoma um termo já citado (“Maria chegou. Ela estava cansada.”). Catáfora antecipa um termo que ainda vai aparecer, como em “isto: a aprovação no concurso”, em que “isto” aponta para o que vem depois.', exemplos: [
          { texto: 'Comprei um livro. Ele é ótimo.', nota: 'Anáfora: “ele” retoma “livro”.' },
          { texto: 'Ela sempre sonhou com isto: viajar pelo mundo.', nota: 'Catáfora: “isto” antecipa “viajar pelo mundo”.' }
        ] },
        { titulo: 'Elipse e retomadas', texto: 'Elipse é a omissão de um termo que o contexto permite recuperar. Retomadas com sinônimos ou termos mais gerais evitam a repetição, como “o gato” seguido de “o felino”.', exemplos: [
          { texto: 'Chegamos cedo, mas saímos tarde.', nota: 'Elipse do sujeito “nós” na segunda oração.' },
          { texto: 'O gato dormia. O felino acordou com o barulho.', nota: 'Retomada por sinônimo.' }
        ] }
      ],
      dica: 'Para encontrar o referente, pergunte: a quem ou a que este termo se refere?',
      fontes: ['Koch & Elias, Ler e escrever: estratégias de produção textual', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ela sempre sonhou com isso: a aprovação no concurso”, o “isso” é:', opcoes: ['anáfora', 'catáfora', 'elipse', 'nenhuma delas'], correta: 1, explicacao: 'O “isso” antecipa “a aprovação”, então é catáfora.' },
        { tipo: 'judge', enunciado: 'Na frase, há elipse do sujeito.', texto: 'Estudou durante meses e passou em primeiro lugar.', correta: true, explicacao: 'O sujeito “ele” está omitido, mas recuperável pelo contexto: elipse.' },
        { tipo: 'cloze', enunciado: 'Complete para retomar o termo corretamente.', antes: 'Os alunos entregaram os trabalhos. Depois,', depois: 'foram corrigidos.', opcoes: ['eles', 'lhes', 'nele', 'com eles'], correta: 0, explicacao: '“Eles” retoma “os alunos”, sujeito de “foram corrigidos”.' },
        { tipo: 'order', enunciado: 'Monte um período com elipse do sujeito.', resposta: ['Cheguei', 'cedo', 'e', 'saí', 'tarde.'], extras: ['eu'], explicacao: 'O sujeito “eu” está omitido: a forma verbal já o indica.' }
      ]
    },
    {
      id: 'inferencias', titulo: 'Pressupostos e subentendidos', duracao: 6, nivel: 'Desafio',
      resumo: 'O que a frase afirma, o que ela supõe e o que ela sugere. Essa diferença é cobrada em prova.',
      aprenda: [
        { titulo: 'Pressuposto', texto: 'Pressuposto é a informação implícita que precisa ser aceita para a frase fazer sentido. Ele continua valendo mesmo quando a frase é negada: “não parou de fumar” ainda pressupõe que a pessoa fumava.', exemplos: [
          { texto: 'Ela voltou a estudar.', nota: 'Pressupõe que ela já estudou antes.' },
          { texto: 'Não lamento ter vindo.', nota: 'Pressupõe que a pessoa veio.' }
        ] },
        { titulo: 'Subentendido', texto: 'Subentendido é a informação sugerida pelo contexto e pela intenção de quem fala. Ao contrário do pressuposto, pode ser negado pelo falante.', exemplos: [
          { texto: 'Você já terminou a tarefa?', nota: 'Subentende cobrança de prazo.' },
          { texto: 'Não quero dizer nada, só comentei.', nota: 'Subentende que há algo a dizer.' }
        ] }
      ],
      dica: 'Se a informação continua valendo quando você nega a frase, é pressuposto. Se depende do contexto, é subentendido.',
      fontes: ['Koch, Desvendando os segredos do texto', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase pressupõe que o candidato já estudava antes?', opcoes: ['O candidato voltou a estudar para a prova.', 'O candidato decidiu estudar hoje.', 'O candidato estuda muito.', 'O candidato começou a ler jornais.'], correta: 0, explicacao: 'A expressão “voltou a” pressupõe uma ação anterior.' },
        { tipo: 'judge', enunciado: 'A frase traz um pressuposto.', texto: 'Ele parou de fumar em janeiro.', correta: true, explicacao: 'Pressupõe que ele fumava antes de janeiro; essa informação continua valendo mesmo se a frase for negada.' },
        { tipo: 'choice', enunciado: 'Na frase “Você já pagou a conta?”, qual é o subentendido mais provável?', opcoes: ['A pessoa não sabe pagar contas.', 'Existe uma cobrança pendente e o interlocutor deve pagar.', 'A conta é muito alta.', 'Hoje é domingo.'], correta: 1, explicacao: 'A ideia de cobrança depende do contexto e da intenção de quem pergunta: é subentendido.' },
        { tipo: 'order', enunciado: 'Monte uma frase com pressuposto.', resposta: ['Meu', 'irmão', 'deixou', 'de', 'morar', 'aqui.'], extras: ['sempre'], explicacao: 'O verbo “deixar de” pressupõe que a ação acontecia antes.' }
      ]
    },
    {
      id: 'ambiguidade', titulo: 'Ambiguidade e polissemia', duracao: 6, nivel: 'Desafio',
      resumo: 'Quando uma frase tem duas leituras e como a banca costuma explorar isso.',
      aprenda: [
        { titulo: 'Ambiguidade e polissemia', texto: 'Ambiguidade acontece quando uma frase admite mais de uma leitura, por causa da estrutura ou de um referente incerto. Polissemia é a palavra com vários sentidos, como “manga”, que pode ser fruta ou peça de roupa. O contexto decide.', exemplos: [
          { texto: 'Ele viu a mulher com o telescópio.', nota: 'Quem tem o telescópio? Duas leituras.' },
          { texto: 'A manga estava madura.', nota: 'Polissemia: o contexto decide o sentido.' }
        ] },
        { titulo: 'Como desfazer a ambiguidade', texto: 'Para desfazer a ambiguidade, reposicione o termo, use um pronome mais preciso ou repita o substantivo. Na escrita oficial, a clareza é obrigação.', exemplos: [
          { texto: 'O diretor avisou o chefe que ele estava atrasado.', nota: 'Ambíguo: quem estava atrasado?' },
          { texto: 'O diretor avisou o chefe que o próprio chefe estava atrasado.', nota: 'Desambiguado pela repetição.' }
        ] }
      ],
      dica: 'Leia a frase em voz alta e pergunte: quantas interpretações diferentes eu consigo dar?',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Koch & Elias, Ler e escrever: estratégias de produção textual'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase NÃO é ambígua?', opcoes: ['Ela viu o rapaz com o binóculo.', 'O relatório foi entregue ao diretor pela equipe de auditoria.', 'Ele trouxe o livro do amigo, que estava sujo.', 'Eles disseram que vinham logo.'], correta: 1, explicacao: 'Cada termo tem uma relação clara com o verbo, e não há dúvida sobre quem faz o quê.' },
        { tipo: 'judge', enunciado: 'A frase é clara e não admite dupla leitura.', texto: 'O diretor avisou o chefe que ele estava atrasado.', correta: false, explicacao: 'Quem estava atrasado: o diretor ou o chefe? O pronome “ele” deixa a dúvida.' },
        { tipo: 'choice', enunciado: 'Qual reescrita deixa claro quem chegou atrasado?', opcoes: ['Chegou atrasado, e ninguém sabe quem.', 'O diretor chegou atrasado e pediu desculpas.', 'Chegaram atrasados, talvez.', 'Quem chegou foi atrasado.'], correta: 1, explicacao: 'O sujeito explícito e a ordem das palavras eliminam a dúvida.' },
        { tipo: 'order', enunciado: 'Monte uma frase sem ambiguidade sobre quem chegou atrasado.', resposta: ['O', 'diretor', 'chegou', 'atrasado', 'e', 'pediu', 'desculpas.'], extras: ['ele'], explicacao: 'Com sujeito explícito, a leitura fica única.' }
      ]
    }
  ]
});

LV.add({
  id: 'redacao-oficial', ordem: 15, icone: '📜', cor: '#7A5C12', corSuave: '#FBF4E2',
  titulo: 'Redação oficial e concursos', subtitulo: 'Tratamento, clareza e os vícios que derrubam nota',
  descricao: 'Pronomes de tratamento, linguagem do serviço público, vícios de linguagem e a escrita de um ofício completo.',
  aulas: [
    {
      id: 'pronomes-tratamento', titulo: 'Pronomes de tratamento', duracao: 6, nivel: 'Desafio',
      resumo: 'Vossa Excelência, Vossa Senhoria e você: quando cada um aparece e como o verbo se comporta.',
      aprenda: [
        { titulo: 'Vossa Excelência e Vossa Senhoria', texto: 'Pronomes de tratamento como “Vossa Excelência” e “Vossa Senhoria” pedem verbo na 3.ª pessoa, mesmo que se fale diretamente com a pessoa. Em ofícios comuns usa-se “Vossa Senhoria”, e em autoridades de alto escalão, “Vossa Excelência”.', exemplos: [
          { texto: 'Vossa Excelência decidirá sobre o recurso.', nota: 'Verbo na 3.ª pessoa do singular.' },
          { texto: 'Solicito que Vossa Senhoria analise o pedido.', nota: 'Pronome de tratamento com verbo na 3.ª pessoa.' }
        ] },
        { titulo: 'Você no uso informal', texto: 'Em conversas, usa-se “você”, que também pede verbo na 3.ª pessoa: “você chegou”. Em documentos oficiais, porém, prefere-se o pronome de tratamento formal adequado ao cargo do destinatário.', exemplos: [
          { texto: 'Você chegou cedo.', nota: 'Uso informal: verbo na 3.ª pessoa.' },
          { texto: 'Vossa Senhoria será informado do resultado.', nota: 'Documento oficial: forma cortês.' }
        ] }
      ],
      dica: 'Pronome de tratamento sempre pede verbo na 3.ª pessoa, mesmo quando a conversa é direta.',
      fontes: ['Manual de Redação da Presidência da República', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete com o verbo na forma adequada.', antes: 'Vossa Excelência', depois: 'o recurso.', opcoes: ['analisará', 'analisarás', 'analisares', 'analisai'], correta: 0, explicacao: 'O pronome de tratamento pede a 3.ª pessoa do singular do futuro: analisará.' },
        { tipo: 'choice', enunciado: 'Qual forma é adequada em um ofício?', opcoes: ['Tu precisas enviar o documento.', 'Vossa Senhoria precisa enviar o documento.', 'Vós precisais enviar o documento.', 'Vocês precisam enviar o documento.'], correta: 1, explicacao: 'Em documento oficial, o adequado é o pronome de tratamento formal com verbo na 3.ª pessoa.' },
        { tipo: 'judge', enunciado: 'A frase respeita o pronome de tratamento.', texto: 'Vossa Excelência deveis enviar os documentos.', correta: false, explicacao: 'Com pronome de tratamento, o verbo fica na 3.ª pessoa: “deve enviar”.' },
        { tipo: 'order', enunciado: 'Monte um trecho de ofício com pronome de tratamento.', resposta: ['Solicito', 'a', 'Vossa', 'Senhoria', 'providências.'], extras: ['sua'], explicacao: 'O pronome de tratamento usa a 3.ª pessoa e a construção cortês do ofício.' }
      ]
    },
    {
      id: 'redacao-oficial-basica', titulo: 'Clareza, concisão e impessoalidade', duracao: 6, nivel: 'Desafio',
      resumo: 'Os três princípios da redação oficial e o modo de aplicá-los em cada frase.',
      aprenda: [
        { titulo: 'Clareza, concisão e impessoalidade', texto: 'A redação oficial exige clareza (uma ideia por frase), concisão (sem palavras inúteis) e impessoalidade (foco no assunto, não na pessoa). Evite “acho”, “eu acho” e termos vagos como “coisa” e “negócio”.', exemplos: [
          { texto: 'Informo que o pedido foi deferido.', nota: 'Direto e impessoal.' },
          { texto: 'Acho que o negócio foi aprovado.', nota: 'Subjetivo e vago: evite.' }
        ] },
        { titulo: 'Fecho e vocativo', texto: 'Documentos oficiais costumam ter vocativo, como “Senhor Diretor,”, corpo e fecho, como “Atenciosamente,”. Evite clichês como “venho por meio desta” e prefira a frase direta.', exemplos: [
          { texto: 'Atenciosamente,', nota: 'Fecho usual em ofícios.' },
          { texto: 'Solicito a análise do processo.', nota: 'Verbo direto, sem clichê.' }
        ] }
      ],
      dica: 'Antes de enviar, corte o que não muda o sentido: se tirar uma palavra e o texto continua claro, ela não fazia falta.',
      fontes: ['Manual de Redação da Presidência da República', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase segue o princípio da impessoalidade?', opcoes: ['Eu acho que o processo deve seguir.', 'Solicita-se a análise do processo.', 'Achamos bom que o processo siga.', 'Eu preciso que você analise o processo.'], correta: 1, explicacao: 'A forma impessoal desloca o foco para o assunto, não para quem escreve.' },
        { tipo: 'judge', enunciado: 'O texto é conciso.', texto: 'Informo, por meio deste, que o pedido foi recebido e que, a partir disso, o processo será analisado pela equipe responsável.', correta: false, explicacao: 'Há expressões desnecessárias. Versão concisa: “Informo que o pedido foi recebido e será analisado pela equipe.”' },
        { tipo: 'cloze', enunciado: 'Complete com a forma verbal correta.', antes: 'O servidor', depois: 'o pedido no prazo.', opcoes: ['analisou', 'analisaram', 'analisariam', 'analisasse'], correta: 0, explicacao: 'Sujeito singular “o servidor” pede verbo no singular e no pretérito perfeito: analisou.' },
        { tipo: 'order', enunciado: 'Monte um período claro e conciso.', resposta: ['Informo', 'que', 'o', 'pedido', 'foi', 'deferido.'], extras: ['por', 'meio', 'deste'], explicacao: 'Sem “por meio deste”, o período fica mais direto e mantém o sentido.' }
      ]
    },
    {
      id: 'vicios-linguagem', titulo: 'Vícios de linguagem', duracao: 6, nivel: 'Desafio',
      resumo: 'Pleonasmo, regência e relativos que pesam na nota. Como reconhecê-los e corrigi-los.',
      aprenda: [
        { titulo: 'Pleonasmo', texto: 'Pleonasmo repete uma ideia já contida na palavra. É um vício quando a repetição não tem intenção de ênfase. Evite-o para não enfraquecer o texto.', exemplos: [
          { texto: 'O elo de ligação entre as equipes foi fortalecido.', nota: 'Pleonasmo: “elo” já é ligação.' },
          { texto: 'A surpresa inesperada deixou todos alegres.', nota: 'Pleonasmo: surpresa já é inesperada.' }
        ] },
        { titulo: 'Relativos e expressões vagas', texto: 'Expressões como “a nível de” são evitadas na escrita formal. Prefira formas precisas, e use o relativo com preposição quando o verbo exige: “na qual”, “em que”.', exemplos: [
          { texto: 'A situação na qual vivemos exige cautela.', nota: 'Verbo “viver” pede “em”: “na qual”.' },
          { texto: 'Em âmbito estadual, a medida foi aprovada.', nota: 'Forma precisa no lugar de “a nível de”.' }
        ] }
      ],
      dica: 'Releia o texto procurando palavras que repetem ideias: se você pode tirar uma sem perda, tire.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase contém pleonasmo?', opcoes: ['A reunião começou no horário marcado.', 'Ele ficou com uma surpresa inesperada.', 'Os alunos estudaram para a prova.', 'O prefeito inaugurou a obra.'], correta: 1, explicacao: 'Surpresa já é algo inesperado: a expressão repete a ideia.' },
        { tipo: 'judge', enunciado: 'A frase é um pleonasmo.', texto: 'Ele subiu para cima do telhado.', correta: true, explicacao: 'Subir já implica movimento para cima: “para cima” repete a ideia.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma relativa adequada.', antes: 'A situação', depois: 'vivemos exige cautela.', opcoes: ['na qual', 'a qual', 'qual', 'quais'], correta: 0, explicacao: 'O verbo “viver” pede a preposição “em”: “na qual” (em + a qual).' },
        { tipo: 'order', enunciado: 'Monte um período sem vício de linguagem.', resposta: ['A', 'medida', 'foi', 'aprovada', 'em', 'âmbito', 'estadual.'], extras: ['a', 'nível', 'de'], explicacao: 'Em vez de “a nível de”, a forma “em âmbito estadual” é precisa.' }
      ]
    },
    {
      id: 'escrita-oficio', titulo: 'Escrita de um ofício', duracao: 8, nivel: 'Desafio',
      resumo: 'Estrutura de um ofício completo: identificação, corpo, fecho. Você escreve o corpo.',
      aprenda: [
        { titulo: 'Estrutura de um ofício', texto: 'Um ofício tem identificação (número e assunto), vocativo, corpo com a comunicação objetiva, fecho e assinatura. O corpo costuma ter três partes: contexto, pedido ou informação e encaminhamento.', exemplos: [
          { texto: 'Assunto: solicitação de documentos.', nota: 'Identificação clara do tema.' },
          { texto: 'Atenciosamente, Maria Souza.', nota: 'Fecho e assinatura.' }
        ] },
        { titulo: 'Encerramento cordial e objetivo', texto: 'O encerramento deve ser cordial e objetivo, sem repetir o que já foi dito. Evite excesso de cortesias.', exemplos: [
          { texto: 'Agradeço a atenção e permaneço à disposição.', nota: 'Encerramento cordial e direto.' },
          { texto: 'Coloco-me à disposição para esclarecimentos.', nota: 'Alternativa precisa.' }
        ] }
      ],
      dica: 'Antes de escrever, liste o contexto, o pedido e o encaminhamento: a ordem sai naturalmente.',
      fontes: ['Manual de Redação da Presidência da República', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual parte NÃO faz parte do corpo de um ofício?', opcoes: ['contexto', 'pedido ou informação', 'encaminhamento', 'assinatura'], correta: 3, explicacao: 'A assinatura é o fecho, não o corpo.' },
        { tipo: 'judge', enunciado: 'A ordem está adequada para um ofício.', texto: 'Assinatura, depois o corpo, depois o assunto.', correta: false, explicacao: 'A ordem começa pela identificação, passa pelo corpo e termina com o fecho e a assinatura.' },
        { tipo: 'cloze', enunciado: 'Complete a frase com a forma correta.', antes: 'Agradeço', depois: 'a atenção de Vossa Senhoria.', opcoes: ['a', 'à', 'há', 'ao'], correta: 0, explicacao: 'Agradecer é transitivo direto: “agradeço a atenção”, sem crase.' },
        { tipo: 'escrita', enunciado: 'Escreva o corpo de um ofício que solicita uma certidão.', contexto: 'Você solicita à Secretaria de Educação a certidão de conclusão de curso de um servidor, para um processo de progressão funcional.', orientacoes: ['Apresente o contexto em uma frase.', 'Informe o pedido de forma direta.', 'Indique o encaminhamento ou o prazo.'], minPalavras: 20, maxPalavras: 60, exemplo: 'Solicitamos a certidão de conclusão do curso do servidor Carlos Lima, necessária ao processo de progressão funcional. Pedimos que o documento seja emitido no prazo de cinco dias úteis. Agradecemos a atenção e permanecemos à disposição.', checklist: ['Contexto em uma frase', 'Pedido direto', 'Encaminhamento ou prazo', 'Fecho cordial'], explicacao: 'O corpo segue contexto, pedido e encaminhamento. Compare seu texto com o modelo sem copiá-lo: o que importa é a clareza.' }
      ]
    }
  ]
});
