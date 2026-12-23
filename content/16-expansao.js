/* Língua Viva — expansão: morfologia, fonética e literatura brasileira (trilhas 16 a 18). */
LV.add({
  id: 'morfologia', ordem: 16, icone: '🧩', cor: '#2E6B3F', corSuave: '#EAF5EC',
  titulo: 'Morfologia e formação de palavras', subtitulo: 'Classes, pronomes, conjunções e a construção das palavras',
  descricao: 'Como as palavras se classificam, se flexionam e se formam. Base de quase toda questão de gramática em concurso.',
  aulas: [
    {
      id: 'classes-palavras', titulo: 'Classes de palavras', duracao: 6, nivel: 'Desafio',
      resumo: 'Palavras variáveis flexionam; invariáveis não. Saber a classe explica a concordância e a função.',
      aprenda: [
        { titulo: 'Variáveis e invariáveis', texto: 'Substantivo, adjetivo, artigo, pronome, numeral e verbo são palavras variáveis: flexionam em gênero, número ou pessoa. Advérbio, preposição, conjunção e interjeição são invariáveis.', exemplos: [
          { texto: 'As crianças foram felizes.', nota: 'Artigo, substantivo e adjetivo flexionados em número.' },
          { texto: 'Ela chegou cedo, e saiu logo.', nota: '“Cedo” e “logo” são advérbios; “e” é conjunção: invariáveis.' }
        ] },
        { titulo: 'Substantivo e adjetivo', texto: 'O substantivo nomeia seres, objetos e ideias. O adjetivo qualifica o substantivo e concorda com ele em gênero e número.', exemplos: [
          { texto: 'Uma casa bonita.', nota: '“Bonita” concorda com “casa”.' },
          { texto: 'A amizade e a lealdade.', nota: 'Substantivos abstratos.' }
        ] }
      ],
      dica: 'Para identificar a classe, pergunte o que a palavra faz na frase: nomeia, qualifica, modifica um verbo ou liga termos.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ela cantou bem”, a palavra “bem” é:', opcoes: ['adjetivo', 'advérbio', 'substantivo', 'pronome'], correta: 1, explicacao: '“Bem” modifica o verbo “cantou”, indicando modo: advérbio.' },
        { tipo: 'judge', enunciado: 'Os adjetivos concordam em gênero e número com o substantivo.', texto: 'As casas novas foram vendidas.', correta: true, explicacao: '“Novas” é feminino plural, como “casas”.' },
        { tipo: 'cloze', enunciado: 'Complete com o artigo indefinido adequado.', antes: 'Preciso de', depois: 'ajuda urgente.', opcoes: ['uma', 'um', 'uns', 'umas'], correta: 0, explicacao: '“Ajuda” é feminino singular: “uma ajuda”.' },
        { tipo: 'order', enunciado: 'Monte uma frase com adjetivo concordando com o substantivo.', resposta: ['Os', 'alunos', 'estavam', 'cansados.'], extras: ['cansadas'], explicacao: '“Cansados” concorda em gênero e número com “alunos”.' }
      ]
    },
    {
      id: 'formacao-palavras', titulo: 'Como as palavras se formam', duracao: 6, nivel: 'Desafio',
      resumo: 'Derivação, composição, parassíntese e hibridismo: quatro processos que caem em prova.',
      aprenda: [
        { titulo: 'Derivação e composição', texto: 'Na derivação, a palavra nova surge de um radical com prefixo ou sufixo. Na composição, dois radicais se unem, por justaposição (com ou sem hífen) ou por aglutinação.', exemplos: [
          { texto: 'Infelizmente.', nota: 'Derivação: prefixo “in-” e sufixo “-mente” sobre o radical “feliz”.' },
          { texto: 'Guarda-chuva.', nota: 'Composição por justaposição: dois radicais.' }
        ] },
        { titulo: 'Parassíntese e hibridismo', texto: 'Na parassíntese, prefixo e sufixo entram juntos, e nenhuma das formas existe sem os dois: “entardecer” vem de “en-”, “tarde” e “-ecer”. No hibridismo, o termo mistura elementos de línguas diferentes.', exemplos: [
          { texto: 'Entardecer.', nota: 'Parassíntese: “entarde” não existe, e “tardecer” também não.' },
          { texto: 'Automóvel.', nota: 'Hibridismo: “auto” (grego) e “móvel” (latim).' }
        ] }
      ],
      dica: 'Separe a palavra em partes. Se surgir um radical de outra língua, é hibridismo; se o prefixo e o sufixo entram juntos, é parassíntese.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “infelizmente”, o processo de formação é:', opcoes: ['composição por justaposição', 'derivação prefixal e sufixal', 'hibridismo', 'parassíntese'], correta: 1, explicacao: 'Há prefixo (in-) e sufixo (-mente) sobre o radical “feliz”.' },
        { tipo: 'judge', enunciado: 'A palavra “automóvel” é formada por hibridismo.', texto: 'Automóvel combina elementos de línguas diferentes.', correta: true, explicacao: 'Mistura “auto” (grego) e “móvel” (latim): hibridismo.' },
        { tipo: 'cloze', enunciado: 'Complete com o processo correto.', antes: 'Em “anoitecer”, o processo de formação é', depois: '.', opcoes: ['parassíntese', 'composição', 'hibridismo', 'onomatopeia'], correta: 0, explicacao: 'Prefixo “a-” e sufixo “-ecer” entram juntos sobre “noite”: parassíntese.' },
        { tipo: 'order', enunciado: 'Monte uma frase com palavra composta por justaposição.', resposta: ['O', 'guarda-chuva', 'ficou', 'no', 'carro.'], extras: ['cadeira'], explicacao: '“Guarda-chuva” junta dois radicais: composição por justaposição.' }
      ]
    },
    {
      id: 'pronomes-morfologia', titulo: 'Pronomes na prática', duracao: 6, nivel: 'Desafio',
      resumo: 'Retos, oblíquos, possessivos e demonstrativos: a forma muda conforme a função e a posição.',
      aprenda: [
        { titulo: 'Retos e oblíquos', texto: 'Os pronomes retos (eu, tu, ele, nós, vós, eles) exercem função de sujeito. Os oblíquos exercem função de complemento: os átonos (me, te, se, lhe, o, a, nos, vos, lhes) e os tônicos, usados depois de preposição (mim, ti, si, comigo).', exemplos: [
          { texto: 'Eu te procurei.', nota: '“Eu” é sujeito (reto); “te” é complemento (oblíquo átono).' },
          { texto: 'Traga isso para mim.', nota: '“Mim” é oblíquo tônico, após preposição.' }
        ] },
        { titulo: 'Possessivos e demonstrativos', texto: 'Os possessivos indicam posse e concordam com o nome a que se referem: “meu livro”, “minha casa”. Os demonstrativos situam no espaço ou no tempo: “este” (perto de quem fala), “esse” (perto de quem ouve), “aquele” (longe dos dois).', exemplos: [
          { texto: 'Minhas ideias são claras.', nota: '“Minhas” concorda com “ideias”.' },
          { texto: 'Este livro é meu; aquele é seu.', nota: '“Este” está perto de quem fala; “aquele”, longe.' }
        ] }
      ],
      dica: 'Depois de preposição, use a forma tônica (mim, ti, si, comigo). Como complemento direto ou indireto, use a forma átona.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Traga isso para mim”, o pronome “mim” é:', opcoes: ['reto', 'oblíquo átono', 'oblíquo tônico', 'possessivo'], correta: 2, explicacao: 'Após a preposição “para”, usa-se o oblíquo tônico.' },
        { tipo: 'judge', enunciado: 'O pronome “lhe” está corretamente empregado.', texto: 'Eu lhe entreguei o relatório.', correta: true, explicacao: '“Lhe” é complemento indireto: entreguei a ele, a ela ou a você.' },
        { tipo: 'cloze', enunciado: 'Complete com o adjetivo concordando com o pronome demonstrativo.', antes: 'Aquela casa é antiga; esta é', depois: '.', opcoes: ['nova', 'novo', 'novas', 'novos'], correta: 0, explicacao: '“Esta” se refere a “casa”, feminino singular: “nova”.' },
        { tipo: 'order', enunciado: 'Monte uma frase com pronome possessivo.', resposta: ['Minhas', 'ideias', 'são', 'claras.'], extras: ['meus'], explicacao: '“Minhas” concorda com “ideias”, feminino plural.' }
      ]
    },
    {
      id: 'conjuncoes-preposicoes', titulo: 'Conjunções e preposições', duracao: 6, nivel: 'Desafio',
      resumo: 'Quem liga termos e quem liga orações. O tipo da conjunção muda o sentido da frase.',
      aprenda: [
        { titulo: 'Preposições', texto: 'As preposições ligam termos e indicam relações de lugar, tempo, causa, finalidade e outras. São invariáveis.', exemplos: [
          { texto: 'Viajei para Recife.', nota: '“Para” indica destino.' },
          { texto: 'Fiz isso por você.', nota: '“Por” indica causa ou finalidade.' }
        ] },
        { titulo: 'Conjunções coordenativas e subordinativas', texto: 'As coordenativas ligam orações independentes: aditivas (e), adversativas (mas), alternativas (ou), explicativas (pois) e conclusivas (logo, portanto). As subordinativas introduzem oração dependente, como “porque” (causal) e “se” (condicional).', exemplos: [
          { texto: 'Estudei, mas não passei.', nota: 'Adversativa: ideia de oposição.' },
          { texto: 'Não fui porque chovia.', nota: 'Subordinativa causal.' }
        ] }
      ],
      dica: 'Pergunte que relação a conjunção estabelece: soma, oposição, alternativa, conclusão, causa ou condição.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Estudei muito, logo serei aprovado”, a conjunção “logo” é:', opcoes: ['explicativa', 'conclusiva', 'adversativa', 'alternativa'], correta: 1, explicacao: '“Logo” introduz conclusão do que foi dito antes: conclusiva.' },
        { tipo: 'judge', enunciado: 'A palavra “porque” é conjunção coordenativa.', texto: 'Não saí porque estava chovendo.', correta: false, explicacao: 'Aqui “porque” introduz oração subordinada causal: é subordinativa.' },
        { tipo: 'cloze', enunciado: 'Complete com a conjunção que indica oposição.', antes: 'Estudei muito,', depois: 'não fui aprovado.', opcoes: ['mas', 'porque', 'se', 'quando'], correta: 0, explicacao: 'Oposição: conjunção adversativa “mas”.' },
        { tipo: 'order', enunciado: 'Monte uma frase com preposição indicando causa ou finalidade.', resposta: ['Fiz', 'isso', 'por', 'você.'], extras: ['sem', 'ante'], explicacao: 'A preposição “por” pode indicar causa ou finalidade: “fiz isso por você”.' }
      ]
    }
  ]
});

LV.add({
  id: 'fonetica', ordem: 17, icone: '🔊', cor: '#1E7A5A', corSuave: '#E6F5EE',
  titulo: 'Fonética e sílabas', subtitulo: 'Som, letra, sílaba e tonicidade',
  descricao: 'A diferença entre letra e som, os encontros que formam sílabas, a separação silábica e a sílaba tônica.',
  aulas: [
    {
      id: 'fonema-letra', titulo: 'Fonema e letra', duracao: 6, nivel: 'Desafio',
      resumo: 'A letra é o sinal escrito; o fonema é o som. Uma letra pode ter vários sons, e um som pode ter várias letras.',
      aprenda: [
        { titulo: 'Letra não é som', texto: 'A letra é o sinal gráfico; o fonema é a unidade sonora. O “x” pode soar /ks/ em “táxi” e /z/ em “exame”. O som /s/ pode ser grafado com “s”, “ss”, “ç” ou “c”.', exemplos: [
          { texto: 'Táxi e exame.', nota: 'O “x” tem sons diferentes nas duas palavras.' },
          { texto: 'Caça, passa, nessa.', nota: 'O mesmo som /s/ escrito de formas diferentes.' }
        ] },
        { titulo: 'Dígrafos e encontros consonantais', texto: 'Dígrafo são duas letras que representam um único som: “ch”, “lh”, “nh”, “rr”, “ss”. Encontro consonantal são duas consoantes que aparecem juntas na mesma sílaba, como em “prato”.', exemplos: [
          { texto: 'Filho e chave.', nota: '“Lh” e “ch” são dígrafos.' },
          { texto: 'Prato.', nota: 'Encontro consonantal “pr” na mesma sílaba.' }
        ] }
      ],
      dica: 'Se duas letras representam um único som, é dígrafo. Se as consoantes estão juntas e na mesma sílaba, é encontro consonantal.',
      fontes: ['Cagliari, Alfabetização e linguística', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “táxi” e “exame”, a letra “x” representa:', opcoes: ['o mesmo som', 'sons diferentes', 'nenhum som', 'o som de “s”'], correta: 1, explicacao: 'Em “táxi” soa /ks/; em “exame”, /z/.' },
        { tipo: 'judge', enunciado: 'Em “chuva”, o dígrafo “ch” representa um único som.', texto: 'Chuva', correta: true, explicacao: 'Duas letras, um único som: /ch/.' },
        { tipo: 'cloze', enunciado: 'Complete com o dígrafo da palavra.', antes: 'Em “carro”, o dígrafo é', depois: '.', opcoes: ['rr', 'ar', 'ca', 'ro'], correta: 0, explicacao: '“Rr” representa um único som forte.' },
        { tipo: 'order', enunciado: 'Monte uma frase com encontro consonantal.', resposta: ['O', 'prato', 'está', 'frio.'], extras: ['cheio'], explicacao: 'Em “prato”, o encontro “pr” pertence à mesma sílaba.' }
      ]
    },
    {
      id: 'separacao-silabica', titulo: 'Separação silábica', duracao: 6, nivel: 'Desafio',
      resumo: 'Ditongo fica junto, hiato separa, e consoantes entre vogais seguem a regra. Essa regra cai em prova de ortografia.',
      aprenda: [
        { titulo: 'Ditongo, tritongo e hiato', texto: 'Ditongo é o encontro de vogal e semivogal na mesma sílaba: “pai-xão”. Hiato é o encontro de duas vogais em sílabas diferentes: “sa-í-da”.', exemplos: [
          { texto: 'Paixão: pai-xão.', nota: 'Ditongo “ai” fica na mesma sílaba.' },
          { texto: 'Saída: sa-í-da.', nota: 'Hiato “a-í”: sílabas separadas.' }
        ] },
        { titulo: 'Consoantes entre vogais', texto: 'Uma consoante entre vogais vai para a sílaba seguinte: “a-ma-do”. Duas consoantes separam-se: “car-ta”. Consoantes que formam encontro inseparável, como “br” e “pr”, ficam juntas: “ca-bra”.', exemplos: [
          { texto: 'Amado: a-ma-do.', nota: 'Consoante entre vogais vai para a seguinte.' },
          { texto: 'Carta: car-ta.', nota: 'Duas consoantes diferentes se separam.' }
        ] }
      ],
      dica: 'Ao separar, nunca quebre um dígrafo (ch, lh, nh, rr, ss) nem um encontro inseparável (br, pr, cl).',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'A separação silábica correta de “saída” é:', opcoes: ['sa-í-da', 'sa-ída', 'saí-da', 'sa-i-da'], correta: 0, explicacao: 'Há hiato entre “a” e “í”: cada vogal fica em sílaba própria.' },
        { tipo: 'judge', enunciado: 'A separação de “paixão” é pai-xão.', texto: 'paixão', correta: true, explicacao: 'O ditongo “ai” permanece na mesma sílaba.' },
        { tipo: 'cloze', enunciado: 'Complete com a separação correta.', antes: 'A separação silábica de “carta” é', depois: '.', opcoes: ['car-ta', 'ca-rta', 'cart-a', 'c-arta'], correta: 0, explicacao: 'Duas consoantes diferentes entre vogais se separam: car-ta.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre separação silábica.', resposta: ['A', 'palavra', 'amado', 'se', 'separa', 'em', 'três', 'sílabas.'], extras: ['duas'], explicacao: '“A-ma-do” tem três sílabas.' }
      ]
    },
    {
      id: 'tonicidade', titulo: 'Sílaba tônica e tipos de palavra', duracao: 6, nivel: 'Desafio',
      resumo: 'Oxítona, paroxítona e proparoxítona: a classificação depende da sílaba mais forte.',
      aprenda: [
        { titulo: 'Oxítona, paroxítona e proparoxítona', texto: 'Oxítona tem a sílaba tônica na última sílaba. Paroxítona, na penúltima. Proparoxítona, na antepenúltima. A classificação é feita pela sílaba tônica, não pela escrita.', exemplos: [
          { texto: 'Café e sabiá.', nota: 'Oxítonas: a tônica está na última sílaba.' },
          { texto: 'Árvore.', nota: 'Proparoxítona: a tônica está na antepenúltima.' }
        ] },
        { titulo: 'Tonicidade muda o sentido', texto: 'Em algumas palavras, a sílaba tônica diferencia o sentido. “Sabiá”, a ave, é oxítona. “Sabia”, forma do verbo saber, é paroxítona.', exemplos: [
          { texto: 'O sabiá canta cedo.', nota: 'Oxítona: a ave.' },
          { texto: 'Ela sabia a resposta.', nota: 'Paroxítona: forma do verbo saber.' }
        ] }
      ],
      dica: 'Leia a palavra em voz alta e marque a sílaba mais forte. Conte a partir dela: última, penúltima ou antepenúltima.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual palavra é proparoxítona?', opcoes: ['café', 'cadeira', 'árvore', 'sabiá'], correta: 2, explicacao: 'Em “árvore”, a tônica está na antepenúltima sílaba: ár-vo-re.' },
        { tipo: 'judge', enunciado: 'A palavra “sabiá” é oxítona.', texto: 'sabiá', correta: true, explicacao: 'A tônica está na última sílaba: sa-bi-Á.' },
        { tipo: 'cloze', enunciado: 'Complete com a palavra que designa a ave.', antes: 'O', depois: 'canta bem.', opcoes: ['sabiá', 'sabia', 'sábia', 'sabiam'], correta: 0, explicacao: 'A ave é oxítona e leva acento agudo: sabiá.' },
        { tipo: 'order', enunciado: 'Monte uma frase com palavra paroxítona.', resposta: ['A', 'mesa', 'é', 'grande.'], extras: ['sabiá'], explicacao: '“Mesa” é paroxítona: a tônica está na penúltima sílaba (me-sa).' }
      ]
    },
    {
      id: 'ortoepia', titulo: 'Ortoépia e variação de pronúncia', duracao: 6, nivel: 'Desafio',
      resumo: 'Pronúncia-padrão, variação regional e vogais nasais: o que é diferença e o que é erro.',
      aprenda: [
        { titulo: 'Variação de pronúncia', texto: 'Ortoépia é o estudo da pronúncia padrão. Variações regionais, como pronunciar o “t” de “tia” com outro som em certas regiões, são fenômenos naturais da língua. Em contextos formais, a norma-padrão orienta a fala e a escrita.', exemplos: [
          { texto: 'Tia, dia.', nota: 'Pronúncia varia por região, sem deixar de ser a mesma palavra.' },
          { texto: 'Cada região tem seu jeito de falar.', nota: 'Variação não é erro.' }
        ] },
        { titulo: 'Vogais nasais', texto: 'Vogais nasais são pronunciadas com ar que passa também pelo nariz. Ocorrem em palavras com til (“lã”) ou com “m” e “n” após vogal no fim da sílaba (“bom”, “cantam”).', exemplos: [
          { texto: 'Bom.', nota: 'Vogal nasal, marcada pela consoante “m”.' },
          { texto: 'Cantam.', nota: 'Terminação nasal “am”.' }
        ] }
      ],
      dica: 'Diferencie o que varia por região (aceito) do que quebra a norma em contextos formais (deve ser corrigido na escrita).',
      fontes: ['Cagliari, Alfabetização e linguística', 'Bagno, Preconceito linguístico'],
      passos: [
        { tipo: 'choice', enunciado: 'A pronúncia do “t” de “tia” variando por região é:', opcoes: ['erro grave', 'variação regional aceita', 'um dígrafo', 'um encontro consonantal'], correta: 1, explicacao: 'Variações regionais são naturais; o que muda é o som, não a palavra.' },
        { tipo: 'judge', enunciado: 'Variação regional de pronúncia é sempre erro.', texto: 'Variação regional de pronúncia.', correta: false, explicacao: 'Variações são fenômenos naturais da língua. A norma-padrão orienta a escrita e contextos formais.' },
        { tipo: 'cloze', enunciado: 'Complete com o tipo de vogal.', antes: 'Em “bom”, a vogal é', depois: '.', opcoes: ['nasal', 'oral', 'aberta', 'tônica'], correta: 0, explicacao: 'O “m” final nasaliza a vogal anterior.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre pronúncia regional.', resposta: ['Cada', 'região', 'tem', 'sua', 'pronúncia', 'própria.'], extras: ['errada'], explicacao: 'Pronúncias regionais são variação, não erro.' }
      ]
    }
  ]
});

LV.add({
  id: 'literatura-brasileira', ordem: 18, icone: '📚', cor: '#8A2B3C', corSuave: '#F9EBEE',
  titulo: 'Literatura brasileira', subtitulo: 'Escolas, autores e marcas de cada época',
  descricao: 'Das primeiras cartas ao Modernismo: características, autores e obras que mais aparecem em prova.',
  aulas: [
    {
      id: 'colonia-barroco-arcadismo', titulo: 'Do Quinhentismo ao Arcadismo', duracao: 7, nivel: 'Desafio',
      resumo: 'Quinhentismo, Barroco e Arcadismo: a literatura de quando o Brasil ainda era colônia.',
      aprenda: [
        { titulo: 'Quinhentismo e Barroco', texto: 'O Quinhentismo reúne os primeiros textos sobre o Brasil, como a carta de Pero Vaz de Caminha ao rei de Portugal. O Barroco (séc. XVII) é marcado pelo jogo de contrastes e pela linguagem rebuscada, com Gregório de Matos e Padre Antônio Vieira.', exemplos: [
          { texto: 'A carta de Pero Vaz de Caminha.', nota: 'Quinhentismo: relato dos primeiros contatos.' },
          { texto: 'Gregório de Matos.', nota: 'Barroco brasileiro: sátira e contrastes.' }
        ] },
        { titulo: 'Arcadismo', texto: 'O Arcadismo (séc. XVIII) valoriza a razão, o equilíbrio e o ideal pastoril. Seus nomes mais citados são Cláudio Manuel da Costa e Tomás Antônio Gonzaga, autor de “Marília de Dirceu”.', exemplos: [
          { texto: 'Marília de Dirceu.', nota: 'Poesia pastoril de Tomás Antônio Gonzaga.' },
          { texto: 'Cláudio Manuel da Costa.', nota: 'Arcadista mineiro.' }
        ] }
      ],
      dica: 'Associe cada escola a uma palavra-chave: Quinhentismo (descoberta), Barroco (contraste), Arcadismo (razão e campo).',
      fontes: ['Moisés, A literatura brasileira através dos textos', 'Candido, Formação da literatura brasileira'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual autor é associado ao Arcadismo?', opcoes: ['Gregório de Matos', 'Tomás Antônio Gonzaga', 'Padre Antônio Vieira', 'Pero Vaz de Caminha'], correta: 1, explicacao: 'Tomás Antônio Gonzaga é o arcadista de “Marília de Dirceu”.' },
        { tipo: 'judge', enunciado: 'O Barroco é marcado pelo jogo de contrastes e pela linguagem rebuscada.', texto: 'Barroco: contrastes e linguagem rebuscada.', correta: true, explicacao: 'Essas são as marcas principais do Barroco.' },
        { tipo: 'cloze', enunciado: 'Complete com a escola literária.', antes: 'Gregório de Matos é o grande nome do', depois: 'brasileiro.', opcoes: ['Barroco', 'Arcadismo', 'Romantismo', 'Modernismo'], correta: 0, explicacao: 'Gregório de Matos é o principal nome do Barroco no Brasil.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre o Quinhentismo.', resposta: ['Pero', 'Vaz', 'de', 'Caminha', 'escreveu', 'uma', 'carta', 'ao', 'rei.'], extras: ['sonetos'], explicacao: 'A carta de Pero Vaz de Caminha relata os primeiros contatos com a terra ao rei de Portugal.' }
      ]
    },
    {
      id: 'romantismo-realismo', titulo: 'Romantismo e Realismo', duracao: 7, nivel: 'Desafio',
      resumo: 'Do sentimento e do indianismo à observação objetiva da sociedade.',
      aprenda: [
        { titulo: 'Romantismo', texto: 'O Romantismo (aprox. 1836 a 1881) valoriza o sentimento e a subjetividade. No Brasil, tem forte viés nacionalista e indianista, com José de Alencar em “Iracema” e Gonçalves Dias.', exemplos: [
          { texto: 'Iracema.', nota: 'Romance indianista de José de Alencar.' },
          { texto: 'O sentimento acima da razão.', nota: 'Marca do Romantismo.' }
        ] },
        { titulo: 'Realismo', texto: 'O Realismo (aprox. 1881 a 1893) observa a sociedade com objetividade e crítica social. Machado de Assis é o grande nome, com “Dom Casmurro”, e Aluísio Azevedo, com “O cortiço”, representa o naturalismo.', exemplos: [
          { texto: 'Dom Casmurro.', nota: 'Machado de Assis, narrador ambíguo.' },
          { texto: 'O cortiço.', nota: 'Aluísio Azevedo, naturalismo.' }
        ] }
      ],
      dica: 'Romantismo olha para dentro (sentimento); Realismo olha para fora (sociedade).',
      fontes: ['Moisés, A literatura brasileira através dos textos', 'Candido, Formação da literatura brasileira'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual obra é de Machado de Assis?', opcoes: ['Iracema', 'O cortiço', 'Dom Casmurro', 'Os sertões'], correta: 2, explicacao: '“Dom Casmurro” é de Machado de Assis.' },
        { tipo: 'judge', enunciado: 'O Romantismo valorizou o sentimento e a subjetividade.', texto: 'Romantismo: sentimento e subjetividade.', correta: true, explicacao: 'O sentimento individual é uma das marcas centrais da escola.' },
        { tipo: 'cloze', enunciado: 'Complete com a obra de Aluísio Azevedo.', antes: 'Aluísio Azevedo escreveu', depois: '.', opcoes: ['O cortiço', 'Iracema', 'Dom Casmurro', 'Os sertões'], correta: 0, explicacao: '“O cortiço” é o romance naturalista de Aluísio Azevedo.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre o Realismo.', resposta: ['O', 'Realismo', 'observou', 'a', 'sociedade', 'com', 'objetividade.'], extras: ['fantasia'], explicacao: 'O Realismo observa o cotidiano e a sociedade com objetividade.' }
      ]
    },
    {
      id: 'parnasianismo-simbolismo', titulo: 'Parnasianismo e Simbolismo', duracao: 7, nivel: 'Desafio',
      resumo: 'Forma rigorosa de um lado, sugestão e musicalidade do outro: dois caminhos para a poesia.',
      aprenda: [
        { titulo: 'Parnasianismo', texto: 'O Parnasianismo valoriza a forma rigorosa, a objetividade e a perfeição do verso. Olavo Bilac é o nome mais lembrado da escola no Brasil.', exemplos: [
          { texto: 'Olavo Bilac.', nota: 'Forma rigorosa e precisão.' },
          { texto: 'Arte pela arte.', nota: 'Lema associado ao Parnasianismo.' }
        ] },
        { titulo: 'Simbolismo', texto: 'O Simbolismo (aprox. 1893 a 1922) prioriza a subjetividade, a musicalidade e a sugestão. Cruz e Sousa, com “Broquéis”, é o grande nome brasileiro.', exemplos: [
          { texto: 'Broquéis.', nota: 'Cruz e Sousa, simbolista.' },
          { texto: 'Sugestão em lugar de descrição.', nota: 'Marca do Simbolismo.' }
        ] }
      ],
      dica: 'Parnasianismo busca a forma perfeita; Simbolismo busca o que não se diz com palavras.',
      fontes: ['Moisés, A literatura brasileira através dos textos', 'Candido, Formação da literatura brasileira'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual autor é o grande nome do Simbolismo brasileiro?', opcoes: ['Olavo Bilac', 'Cruz e Sousa', 'Castro Alves', 'Mário de Andrade'], correta: 1, explicacao: 'Cruz e Sousa, autor de “Broquéis”, é o grande nome simbolista.' },
        { tipo: 'judge', enunciado: 'O Parnasianismo valorizava a forma rigorosa e a objetividade.', texto: 'Parnasianismo: forma rigorosa e objetividade.', correta: true, explicacao: 'Essas são as marcas centrais da escola.' },
        { tipo: 'cloze', enunciado: 'Complete com a característica do Simbolismo.', antes: 'O Simbolismo prioriza a sugestão e a', depois: '.', opcoes: ['musicalidade', 'objetividade', 'crítica', 'ciência'], correta: 0, explicacao: 'A musicalidade do verso é uma marca do Simbolismo.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre o Parnasianismo.', resposta: ['Olavo', 'Bilac', 'é', 'um', 'nome', 'do', 'Parnasianismo.'], extras: ['Romantismo'], explicacao: 'Olavo Bilac é um dos nomes centrais do Parnasianismo brasileiro.' }
      ]
    },
    {
      id: 'modernismo', titulo: 'Modernismo', duracao: 7, nivel: 'Desafio',
      resumo: 'A Semana de Arte Moderna de 1922 e as duas fases do movimento.',
      aprenda: [
        { titulo: 'Semana de 1922 e as fases', texto: 'O Modernismo começa com a Semana de Arte Moderna, em 1922, e propõe liberdade formal e ruptura com o passadismo. A primeira fase tem Mário e Oswald de Andrade e Manuel Bandeira. A segunda, de 1930 a 1945, tem Carlos Drummond de Andrade, Graciliano Ramos e Cecília Meireles.', exemplos: [
          { texto: 'Semana de Arte Moderna de 1922.', nota: 'Marco inicial do movimento.' },
          { texto: 'Carlos Drummond de Andrade.', nota: 'Poeta da segunda fase.' }
        ] },
        { titulo: 'Prosa experimental', texto: 'Guimarães Rosa, com “Grande Sertão: Veredas”, usa neologismos e um regionalismo inventivo. Clarice Lispector explora o intimismo e o fluxo de consciência.', exemplos: [
          { texto: 'Grande Sertão: Veredas.', nota: 'Guimarães Rosa, prosa experimental.' },
          { texto: 'Vidas Secas.', nota: 'Graciliano Ramos, romance social.' }
        ] }
      ],
      dica: 'Pergunte: a obra rompe com a forma tradicional (1922) ou trata da sociedade e da condição humana (segunda fase)?',
      fontes: ['Candido, Formação da literatura brasileira', 'Moisés, A literatura brasileira através dos textos'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual evento marca o início do Modernismo brasileiro?', opcoes: ['Semana de Arte Moderna de 1922', 'Publicação de Iracema', 'Escola de Recife', 'Fundação da Academia Brasileira de Letras'], correta: 0, explicacao: 'A Semana de Arte Moderna, em 1922, é o marco inicial do movimento.' },
        { tipo: 'judge', enunciado: '“Grande Sertão: Veredas” é uma obra de Graciliano Ramos.', texto: 'Grande Sertão: Veredas, de Graciliano Ramos.', correta: false, explicacao: 'A obra é de Guimarães Rosa. Graciliano escreveu “Vidas Secas”.' },
        { tipo: 'cloze', enunciado: 'Complete com a fase do Modernismo.', antes: 'Carlos Drummond de Andrade pertence à', depois: 'do Modernismo.', opcoes: ['segunda fase', 'primeira fase', 'fase do Barroco', 'escola simbolista'], correta: 0, explicacao: 'Drummond é um dos nomes da segunda fase, entre 1930 e 1945.' },
        { tipo: 'order', enunciado: 'Monte uma frase sobre o Modernismo.', resposta: ['O', 'Modernismo', 'rompeu', 'com', 'as', 'formas', 'tradicionais.'], extras: ['Parnasianismo'], explicacao: 'A Semana de 1922 propôs liberdade formal e ruptura com o passadismo.' }
      ]
    }
  ]
});
