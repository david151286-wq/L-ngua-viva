LV.add({
  id: 'variacao', ordem: 9, icone: '🌎', cor: '#9A5B13', corSuave: '#FBF0E0',
  titulo: 'A língua é viva', subtitulo: 'Variação, respeito e adequação',
  descricao: 'A língua muda, varia e tem várias normas. Aprenda a escolher o registro adequado sem preconceito linguístico.',
  aulas: [
    {
      id: 'var-1', titulo: 'Norma-padrão e variação', duracao: 5, nivel: 'Base',
      resumo: 'A língua varia com o tempo, o lugar, os grupos sociais e a situação. A norma-padrão é uma variedade de prestígio, não a única com regras.',
      aprenda: [
        { titulo: 'A língua tem várias roupas', texto: 'A variação linguística é natural. Há variação **histórica** (“vossa mercê” → “você”), **geográfica** (“aipim”, “mandioca”, “macaxeira”; “tu vais” x “você vai”), **sociocultural** (grupos sociais, faixas etárias, gírias) e **situacional** (formal x informal; fala x escrita). Nenhuma variedade é linguisticamente superior; todas têm regras e sistematicidade.', exemplos: [
          { texto: 'Aipim, mandioca, macaxeira.', nota: 'Mesma raiz, nomes diferentes conforme a região: variação geográfica.' },
          { texto: 'Vossa mercê → você.', nota: 'Mudança ao longo do tempo: variação histórica.' },
          { texto: '“E aí, tudo bem?” x “Prezado senhor, bom dia.”', nota: 'Adequação ao contexto: variação situacional.' }
        ] },
        { titulo: 'Norma-padrão não é a única norma', texto: 'A **norma-padrão** é a variedade de prestígio, usada como referência no ensino e em muitos textos públicos. A escola precisa ensiná-la para ampliar possibilidades (concursos, universidade, documentos, imprensa) — não para humilhar a fala do aluno. **Competência comunicativa** é saber usar a variedade adequada a cada situação. Em contextos formais, “nós vamos” ou “a gente vai” funcionam; “nós vai” e “a gente vamos” são formas estigmatizadas.', exemplos: [
          { texto: 'A gente vai ao cinema.', nota: '“A gente” pede verbo na 3ª pessoa do singular. Muito comum na fala e aceita em boa parte da escrita.' },
          { texto: 'Nós vamos ao cinema.', nota: 'Norma-padrão: “nós” + verbo na 1ª pessoa do plural.' },
          { texto: 'Nós vai ao cinema.', tom: 'erro', nota: 'Forma estigmatizada, inadequada em textos formais e avaliada como erro pela norma-padrão.' }
        ] }
      ],
      dica: 'Falar diferente não é falar sem gramática. A norma-padrão é uma ferramenta a mais — não uma sentença contra quem fala diferente.',
      fontes: ['Bagno, Preconceito linguístico', 'Bagno, Nada na língua é por acaso', 'Soares, Linguagem e escola'],
      passos: [
        { tipo: 'choice', enunciado: 'A variação ilustrada por “aipim”, “mandioca” e “macaxeira” é principalmente:', opcoes: ['geográfica', 'histórica', 'situacional', 'estilística'], correta: 0, explicacao: 'Os três nomes convivem no território brasileiro e mudam conforme a região: variação geográfica (ou diatópica).' },
        { tipo: 'judge', enunciado: 'A norma-padrão é a única variedade da língua que possui regras.', correta: false, explicacao: 'Toda variedade tem regras próprias e sistematicidade. A norma-padrão é a variedade de prestígio, não a única com gramática.' },
        { tipo: 'choice', enunciado: 'Qual afirmação está de acordo com a sociolinguística?', opcoes: ['Todas as variedades têm regras; a adequação depende do contexto.', 'Quem fala diferente não sabe a língua.', 'A norma-padrão deve substituir totalmente a fala cotidiana.', 'Somente a escrita tem gramática.'], correta: 0, explicacao: 'A sociolinguística estuda a variação e mostra que todas as variedades têm regras. O que muda é o valor social e a adequação ao contexto.' },
        { tipo: 'cloze', enunciado: 'Complete a ideia.', antes: 'Falar diferente não significa falar sem', depois: '.', opcoes: ['regras', 'vergonha', 'sotaque', 'norma-padrão'], correta: 0, explicacao: 'Toda variedade tem regras. Dizer que quem fala diferente “não tem gramática” é um mito do preconceito linguístico.' }
      ]
    },
    {
      id: 'var-2', titulo: 'Preconceito linguístico: quando a língua vira arma', duracao: 5, nivel: 'Essencial',
      resumo: 'Julgar a inteligência ou o caráter de alguém pela variedade linguística é preconceito. A escola deve ensinar a norma sem desqualificar o falante.',
      aprenda: [
        { titulo: 'O que é preconceito linguístico', texto: 'Preconceito linguístico é julgar pessoas como ignorantes ou inferiores por causa da variedade que falam. Em **Preconceito linguístico** (1999), **Marcos Bagno** critica mitos como “o português do Brasil é uma língua corrompida” ou “as pessoas sem instrução falam tudo errado”. A variação é natural; o valor social das variedades é construído historicamente.', exemplos: [
          { texto: '“Quem fala ‘nós vai’ não pensa direito.”', tom: 'erro', nota: 'Mito: associa uma forma linguística a uma incapacidade de pensamento.' },
          { texto: '“A variação é natural; a norma-padrão é uma escolha de prestígio.”', nota: 'Reconhece a variação sem negar a importância da norma.' }
        ] },
        { titulo: 'Entre o estigma e a norma', texto: 'Formas como “nós vai” são **estigmatizadas**: não são “sem lógica”, mas não são aceitas em textos formais. “A gente vai” é comum e aceita. Na escola, podemos fazer dois movimentos ao mesmo tempo: **compreender** a variedade do estudante e **ensinar** a norma-padrão como ferramenta de acesso. Crítica ao preconceito não é o mesmo que dizer que “vale tudo” em qualquer situação.', exemplos: [
          { texto: '“A gente vai apresentar o projeto.”', nota: 'Adequada em muitos contextos, inclusive formais orais.' },
          { texto: '“Vamos apresentar o projeto.”', nota: 'Norma-padrão e boa escolha para uma entrevista ou redação.' },
          { texto: '“Nós vai apresentar o projeto.”', tom: 'erro', nota: 'Evite em situações formais: a norma-padrão pede “nós vamos”.' }
        ] }
      ],
      dica: 'Nunca corrija uma pessoa em público para “ensinar”. Primeiro pergunte se a situação pede a norma-padrão. Depois, mostre a forma com respeito.',
      fontes: ['Bagno, Preconceito linguístico', 'Soares, Linguagem e escola: uma perspectiva social'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual atitude combate o preconceito linguístico?', opcoes: ['Reconhecer a variedade do falante e ensinar a norma-padrão sem humilhar.', 'Corrigir a fala das pessoas em público.', 'Proibir gírias em qualquer situação.', 'Dizer que quem usa “a gente” não sabe português.'], correta: 0, explicacao: 'Combater o preconceito é reconhecer a legitimidade das variedades. Ensinar a norma-padrão continua sendo importante, mas sem desqualificar quem fala diferente.' },
        { tipo: 'judge', enunciado: 'Para Marcos Bagno, a variação linguística é um fenômeno natural das línguas.', correta: true, explicacao: 'Bagno critica os mitos que tratam a variação como “corrupção” ou “erro”. A variação é constitutiva de toda língua viva.' },
        { tipo: 'choice', enunciado: 'Em uma entrevista de emprego, qual escolha é mais adequada à situação formal?', opcoes: ['Nós vamos apresentar o projeto.', 'Nós vai apresentar o projeto.', 'A gente vamos apresentar o projeto.', 'Nós vai apresentá o projeto.'], correta: 0, explicacao: 'Na norma-padrão e em situação formal, “nós vamos” é a forma adequada. As outras opções são estigmatizadas.' },
        { tipo: 'cloze', enunciado: 'Complete conforme a norma-padrão.', antes: 'A gente', depois: 'o relatório amanhã.', opcoes: ['entrega', 'entregamos', 'entregam', 'entregar'], correta: 0, explicacao: '“A gente” é locução pronominal de 3ª pessoa do singular e pede o verbo na 3ª pessoa do singular: “a gente entrega”. “A gente entregamos” é estigmatizada.' }
      ]
    },
    {
      id: 'var-3', titulo: 'Registro e adequação: falar bem é escolher bem', duracao: 5, nivel: 'Base',
      resumo: 'Não existe uma única forma certa para tudo. Registro é o conjunto de escolhas adequadas à situação, ao interlocutor e ao objetivo.',
      aprenda: [
        { titulo: 'Não existe “lugar certo” para uma única língua', texto: 'O **registro** é o conjunto de escolhas ligadas à situação: grau de formalidade, relação entre os interlocutores, canal (fala ou escrita) e gênero. Em uma conversa entre amigos, “E aí, bora pro cinema?” é natural. Em um e-mail à coordenação, “Prezada coordenação, envio o comprovante em anexo” é adequado. Nenhum dos dois é “melhor” em si: cada um serve a um contexto.', exemplos: [
          { texto: '“E aí, bora pro cinema hoje?”', nota: 'Informal, entre amigos: adequado.' },
          { texto: '“Prezada coordenação, envio o comprovante de matrícula em anexo.”', nota: 'Formal, claro e direto: adequado.' },
          { texto: '“Vimos por meio desta solicitar a Vossa Senhoria que se digne a...”', nota: 'Formal, mas complicado sem necessidade. Clareza também é qualidade.' }
        ] },
        { titulo: 'Clareza acima do enfeite', texto: 'Textos formais não precisam ser difíceis. Prefira frases diretas, ordene as ideias e explique termos técnicos quando o leitor não for especialista. **Gírias** funcionam entre amigos; **jargões**, entre especialistas do mesmo grupo; em textos públicos, traduza o jargão. Falar bem é **adequar, ser claro e respeitar o interlocutor**.', exemplos: [
          { texto: 'Encaminhe o documento até sexta-feira, por favor.', nota: 'Pedido claro e educado.' },
          { texto: 'O projeto usa “metodologia ativa” (aprendizagem com participação ativa dos alunos).', nota: 'Jargão explicado para o leitor.' },
          { texto: 'Segue o arquivo.', nota: 'Curto, direto, adequado em muitos e-mails.' }
        ] }
      ],
      dica: 'Antes de escrever, pergunte: quem lê? onde lê? o que precisa entender? o que deve fazer? As respostas definem o registro.',
      fontes: ['Neves, Guia de uso do português', 'Antunes, Aula de português: encontro & diálogo', 'Bagno, Nada na língua é por acaso'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual mensagem é mais adequada para um e-mail profissional à coordenação da escola?', opcoes: ['Prezada coordenação, envio em anexo o comprovante de matrícula.', 'E aí, coordenação, tá em anexo o papel.', 'Oi, gente, segue o documento aí, beleza?', 'Coordenação, olha o anexo urgente!!!'], correta: 0, explicacao: 'A primeira opção é formal, clara e respeitosa, adequada ao destinatário e ao gênero e-mail profissional.' },
        { tipo: 'judge', enunciado: 'Um texto formal precisa obrigatoriamente de palavras difíceis para ser bom.', correta: false, explicacao: 'Formalidade não é complicação. Um bom texto formal é claro, organizado e adequado ao leitor.' },
        { tipo: 'choice', enunciado: 'Em uma conversa entre amigos, qual registro é mais natural?', opcoes: ['E aí, bora pro cinema hoje?', 'Prezado amigo, solicitamos sua presença no cinema.', 'Comunicamos que haverá sessão cinematográfica.', 'Vimos por meio desta convidá-lo ao cinema.'], correta: 0, explicacao: 'Entre amigos, em situação informal, a linguagem coloquial é natural e fortalece o vínculo. As demais soariam artificiais.' },
        { tipo: 'cloze', enunciado: 'Complete com o termo adequado.', antes: 'Na reunião, o diretor usou', depois: 'técnicos que ninguém entendia; foi preciso explicar.', opcoes: ['jargões', 'provérbios', 'ditados', 'causos'], correta: 0, explicacao: 'Jargão é o vocabulário próprio de um grupo profissional. Quando o público não é especialista, convém explicá-lo.' }
      ]
    },
    {
      id: 'var-4', titulo: 'Gêneros do discurso: escolhas que fazem sentido', duracao: 5, nivel: 'Essencial',
      resumo: 'Gêneros são formas relativamente estáveis de enunciado, ligadas a práticas sociais. Conhecer o gênero ajuda a ler e a escrever melhor.',
      aprenda: [
        { titulo: 'O que é gênero do discurso', texto: 'Para **Mikhail Bakhtin**, os gêneros do discurso são **formas de enunciado relativamente estáveis**, ligadas às esferas da atividade humana: bilhete, receita, notícia, piada, e-mail, requerimento, artigo de opinião, tutorial, podcast. Mudam com a cultura e a tecnologia. Bakhtin chama de **primários** os gêneros simples do cotidiano e de **secundários** os mais elaborados, que podem absorver os primários (um romance pode conter cartas e diálogos).', exemplos: [
          { texto: 'Receita culinária', nota: 'Gênero ligado à esfera doméstica/cotidiana: ingredientes e modo de preparo.' },
          { texto: 'Notícia', nota: 'Gênero jornalístico: fato, lide, fontes.' },
          { texto: 'Romance com cartas dentro', nota: 'Gênero secundário que absorve gêneros primários.' }
        ] },
        { titulo: 'Gênero não é prisão', texto: 'Cada gênero tem características relativamente estáveis, mas flexíveis. Esperamos de uma receita ingredientes e modo de preparo; de uma notícia, um fato e fontes; de um artigo de opinião, tese e argumentos. Mas os gêneros podem se misturar: uma propaganda pode ter forma de receita, uma notícia pode usar ironia. **Luiz Antônio Marcuschi** destaca que os gêneros são eventos textuais flexíveis, ligados a práticas sociais.', exemplos: [
          { texto: '“Receita para um domingo perfeito: 1 xícara de sol, 2 colheres de preguiça...”', nota: 'Propaganda ou crônica com forma de receita: mistura de gêneros.' },
          { texto: '“Receita de bolo de cenoura”', nota: 'Ingredientes, quantidades e modo de preparo: função instrucional.' },
          { texto: '“Artigo: por que ler literatura na escola?”', nota: 'Título de opinião; o corpo deve trazer tese e argumentos.' }
        ] }
      ],
      dica: 'Antes de escrever, identifique o gênero e o propósito: informar, convencer, divertir, pedir, instruir. O resto é consequência.',
      fontes: ['Bakhtin, Estética da criação verbal (Os gêneros do discurso)', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual gênero pede, tipicamente, ingredientes e modo de preparo?', opcoes: ['receita culinária', 'notícia', 'requerimento', 'artigo de opinião'], correta: 0, explicacao: 'A receita é um gênero instrucional: lista ingredientes e ensina o modo de preparo.' },
        { tipo: 'judge', enunciado: 'Segundo Bakhtin, os gêneros são formas de enunciado relativamente estáveis, ligadas às esferas da atividade humana.', correta: true, explicacao: 'Essa é a ideia central de Bakhtin: estabilidade relativa, porque os gêneros mudam historicamente e se adaptam às esferas sociais.' },
        { tipo: 'choice', enunciado: 'Um artigo de opinião se diferencia de uma notícia principalmente porque:', opcoes: ['defende uma tese com argumentos; a notícia relata um fato', 'é sempre mais curto', 'não pode ter título', 'usa apenas linguagem informal'], correta: 0, explicacao: 'A notícia tem compromisso com o relato do fato; o artigo de opinião apresenta uma tese e a sustenta com argumentos.' },
        { tipo: 'order', enunciado: 'Ordene as partes típicas de uma notícia simples.', resposta: ['Título', 'Lide (o quê, quem, quando, onde)', 'Detalhes e declarações', 'Contexto e desdobramentos'], extras: ['Ingredientes'], explicacao: 'A notícia costuma começar pelo título e pelo lide, que resume o fato principal, e depois traz detalhes e contexto. “Ingredientes” pertencem a uma receita.' }
      ]
    }
  ]
});
