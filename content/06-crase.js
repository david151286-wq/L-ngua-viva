LV.add({
  id: 'crase', ordem: 6, icone: '🎯', cor: '#C2295C', corSuave: '#FDEDF3',
  titulo: 'Crase e regência', subtitulo: 'O “a” e seus parceiros',
  descricao: 'Quando o acento grave aparece, quando não aparece e quais preposições os verbos e nomes pedem.',
  aulas: [
    {
      id: 'crase-1', titulo: 'Crase: quando o “a” se encontra', duracao: 5, nivel: 'Essencial',
      resumo: 'Crase é a fusão de dois “a”: uma preposição e um artigo (ou pronome demonstrativo). O teste do masculino ajuda a enxergar.',
      aprenda: [
        { titulo: 'A fusão de dois “a”s', texto: 'A crase é o encontro da preposição **a** com o artigo **a(s)** ou com o **a** de “aquela, aquele, aquilo”. Assim: “Vou a + a escola = Vou **à** escola”; “Entreguei o livro a + a aluna = **à** aluna”. Para testar, troque o termo feminino por um masculino: se aparecer **ao**, há crase (“Vou à escola” → “Vou ao colégio”). Se não aparecer, não há (“Vou a pé” → “Vou a cavalo”).', exemplos: [
          { texto: 'Voltei à cidade ontem.', nota: 'Voltei a + a cidade. Troca: “Voltei ao bairro” → tem “ao” → crase.' },
          { texto: 'Entreguei o presente à professora.', nota: 'Entreguei o presente a + a professora.' },
          { texto: 'Ele andou a cavalo.', nota: '“Cavalo” é masculino; não há artigo “a”. Sem crase.' }
        ] },
        { titulo: 'Onde a crase é obrigatória', texto: 'A crase é obrigatória antes de substantivo feminino definido (“Voltei à escola”), antes de **aquela(s), aquele(s), aquilo** (“Referiu-se àquela proposta”; “Não assisti àquele filme”), antes de **a qual / as quais** (“A pessoa à qual me refiro”) e em locuções femininas como **à noite, à tarde, às vezes, à direita, à mão, à medida que**. Também em “à moda de” e “à maneira de”.', exemplos: [
          { texto: 'Não assisti àquele filme.', nota: 'Preposição “a” + pronome “aquele” = “àquele”.' },
          { texto: 'Às vezes, preciso de silêncio.', nota: 'Locução adverbial feminina plural: “às vezes”.' },
          { texto: 'Um bife à moda da casa.', nota: '“À moda de” tem crase, mesmo com palavra masculina, porque “moda” está subentendida.' }
        ] }
      ],
      dica: 'Troque o feminino por um masculino. Se aparecer “ao”, use crase: à praia / ao parque; à professora / ao professor. Se não aparecer, não use: a pé / a cavalo.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'Vou', depois: 'escola.', opcoes: ['à', 'a', 'há', 'aa'], correta: 0, explicacao: 'Vou a + a escola = vou à escola. O teste “Vou ao colégio” confirma a crase.' },
        { tipo: 'choice', enunciado: 'Qual frase usa a crase corretamente?', opcoes: ['Entreguei o presente à professora.', 'Entreguei o presente a professora.', 'Entreguei o presente há professora.', 'Entreguei o presente à professor.'], correta: 0, explicacao: 'Há a preposição “a” (entregar algo a alguém) + o artigo “a” de “a professora”: “à professora”.' },
        { tipo: 'judge', enunciado: 'Em “Referiu-se àquele livro”, há crase porque “aquele” começa com “a” e houve fusão com a preposição.', texto: 'Referiu-se àquele livro.', correta: true, explicacao: '“Referir-se a” + “aquele” resulta em “àquele”. O acento grave marca essa fusão.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'Chegamos', depois: 'cidade ontem.', opcoes: ['à', 'a', 'há', 'em'], correta: 0, explicacao: '“Chegar a” + “a cidade” = “à cidade”. O teste “Chegamos ao centro” confirma.' }
      ]
    },
    {
      id: 'crase-2', titulo: 'Crase que não vai (e a opcional)', duracao: 6, nivel: 'Desafio',
      resumo: 'Não há crase antes de verbo, masculino, pronomes pessoais e “entre”. Casa, terra e distância têm regras próprias. Alguns casos são opcionais.',
      aprenda: [
        { titulo: 'Lugares seguros para não usar crase', texto: 'Não há crase antes de **verbo** (“Começou a estudar”), de **palavra masculina** em geral (“Andou a cavalo”; “Foi a pé”), de **pronome pessoal** (“Entreguei a ela”; “Isso não interessa a mim”), de **pronome relativo** (“A resposta a que me refiro”), de **“entre”** (“entre a porta e a janela”) e de **plural sem artigo definido** (“Referiu-se a pessoas”, não a pessoas específicas). Com “aquela/aquele/aquilo”, porém, há crase (“àquela”, “àquele”, “àquilo”).', exemplos: [
          { texto: 'Começou a chover.', nota: 'Antes de verbo não há crase.' },
          { texto: 'Entreguei o livro a ela.', nota: 'Pronome pessoal não admite artigo “a” antes.' },
          { texto: 'Ele se referiu àquilo.', nota: 'Exceção: “a” + “aquilo” = “àquilo”.' }
        ] },
        { titulo: 'Casa, terra, distância e casos opcionais', texto: '**Casa**: “Vou a casa” (minha casa, sem artigo) / “Vou à casa de meu tio” (com determinante). **Terra**: “Chegaram a terra” (terra firme) / “Voltaram à terra natal”. **Distância**: “Estou à distância” (sem medida) / “Estou a dez metros de distância” (com medida). A crase é **facultativa** antes de possessivo feminino singular (“Entreguei a/à minha amiga”), antes de nome próprio feminino de pessoa (“Refiro-me a/à Ana”) e depois de “até” (“Fui até a/à escola”).', exemplos: [
          { texto: 'Voltei à terra natal.', nota: '“Terra natal” está determinada: crase.' },
          { texto: 'Estou a duas quadras do centro.', nota: 'Distância especificada: sem crase.' },
          { texto: 'Entreguei o livro à minha irmã.', nota: 'Antes de “minha”, a crase é facultativa. “A minha irmã” também estaria correto.' }
        ] }
      ],
      dica: 'Se o “a” não puder virar “ao” ao trocar por um masculino, desconfie: provavelmente não há crase. E cuidado com as “armadilhas” que pedem crase sem serem femininas, como “à moda de”.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Em qual frase NÃO deve haver crase?', opcoes: ['Começou a chover.', 'Voltei à casa dos meus pais.', 'Fui à Bahia.', 'Referiu-se àquela ideia.'], correta: 0, explicacao: 'Antes de verbo não há crase: “Começou a chover”. Nas demais, há preposição + artigo “a” (ou pronome “aquela”).' },
        { tipo: 'judge', enunciado: 'Em “Estou a duas quadras do centro”, não há crase porque a distância está especificada.', texto: 'Estou a duas quadras do centro.', correta: true, explicacao: 'A crase é usada em “à distância” (sem medida). Quando a distância é indicada (“a duas quadras”, “a dez metros”), não há crase.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'Ela voltou', depois: 'terra natal.', opcoes: ['à', 'a', 'há', 'em'], correta: 0, explicacao: '“Terra natal” está determinada pelo adjetivo, então há artigo: “à terra natal”. Sem determinante, “chegar a terra” (terra firme) não tem crase.' },
        { tipo: 'choice', enunciado: 'Em qual frase a crase é facultativa?', opcoes: ['Entreguei o livro à minha irmã.', 'Voltei à escola.', 'Fui à Bahia.', 'Estou à espera.'], correta: 0, explicacao: 'Antes de possessivo feminino singular (“minha irmã”), a crase é facultativa: “à minha irmã” ou “a minha irmã”. Nos outros casos, a crase é obrigatória.' }
      ]
    },
    {
      id: 'crase-3', titulo: 'Regência verbal: o verbo e seus parceiros', duracao: 6, nivel: 'Desafio',
      resumo: 'Regência é a relação entre o verbo e seu complemento. Alguns verbos mudam de sentido quando mudam de parceiro.',
      aprenda: [
        { titulo: 'Por que “assistir ao filme”?', texto: '**Regência** é a relação de dependência entre um termo regente (verbo ou nome) e seu complemento, com ou sem preposição. Alguns verbos mudam de sentido conforme a regência: **assistir** = ver/presenciar pede “a” (“Assisti ao filme”); = prestar assistência é transitivo direto (“O médico assistiu o paciente”); = morar é “assistir em” (“Assiste em Salvador”, uso formal). **Aspirar** = sorver é transitivo direto (“Aspirou o ar”); = desejar é “aspirar a” (“Aspira ao cargo”).', exemplos: [
          { texto: 'Assisti ao jogo ontem.', nota: 'Assistir = ver: assistir a algo.' },
          { texto: 'O enfermeiro assistiu o paciente.', nota: 'Assistir = prestar assistência: transitivo direto.' },
          { texto: 'Ela aspira ao cargo de diretora.', nota: 'Aspirar = desejar: aspirar a algo.' }
        ] },
        { titulo: 'Mais verbos que pedem preposição', texto: '**Preferir** A a B (“Prefiro chá a café”); evite “prefiro mais A do que B”. **Obedecer/desobedecer a** (“Obedeça às regras”). **Referir-se a** (“Referiu-se ao problema”). **Precisar de** (“Precisamos de ajuda”). **Gostar de**. **Ir/chegar a**: a norma-padrão prefere “Cheguei a São Paulo”; “Cheguei em São Paulo” é uso corrente no Brasil, mas evite em textos formais. **Esquecer/lembrar**: transitivo direto (“Esqueci o livro”) ou pronominal + de (“Esqueci-me do livro”).', exemplos: [
          { texto: 'Prefiro ler a assistir à televisão.', nota: 'Preferir uma coisa a outra.' },
          { texto: 'Obedeça às regras de trânsito.', nota: 'Obedecer a + as regras = às regras.' },
          { texto: 'Esqueci-me do horário.', nota: 'Forma pronominal pede a preposição “de”.' }
        ] }
      ],
      dica: 'Não decore listas enormes. Aprenda o verbo dentro de uma frase-modelo e consulte o guia quando estiver na dúvida. Observe também se o verbo mudou de sentido.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete com a forma adequada.', antes: 'Assisti', depois: 'filme ontem.', opcoes: ['ao', 'o', 'a', 'no'], correta: 0, explicacao: '“Assistir” no sentido de ver pede a preposição “a”. “A” + “o” = “ao”.' },
        { tipo: 'choice', enunciado: 'Qual frase está de acordo com a norma-padrão?', opcoes: ['Prefiro ler a assistir à televisão.', 'Prefiro ler do que assistir à televisão.', 'Prefiro mais ler que assistir à televisão.', 'Prefiro ler a assistir televisão.'], correta: 0, explicacao: '“Preferir” pede a estrutura “preferir X a Y”. As formas “do que” e “mais... que” não são recomendadas nessa construção.' },
        { tipo: 'judge', enunciado: 'Em “O menino aspirava o ar puro da montanha”, “aspirar” é transitivo direto e significa “sorver”.', texto: 'O menino aspirava o ar puro da montanha.', correta: true, explicacao: 'Aspirar = sorver, inalar é transitivo direto: aspirava o ar. Com “ao” (“aspirava ao prêmio”), o sentido seria desejar.' },
        { tipo: 'choice', enunciado: 'Em qual frase “assistir” significa “prestar assistência” e é transitivo direto?', opcoes: ['O médico assistiu o paciente.', 'Assisti ao jogo.', 'Assisto em Curitiba.', 'Assisti à peça.'], correta: 0, explicacao: '“Assistir o paciente” = prestar assistência, sem preposição. “Assistir ao jogo/à peça” = ver; “assistir em Curitiba” = morar.' }
      ]
    },
    {
      id: 'crase-4', titulo: 'Regência nominal e expressões frequentes', duracao: 5, nivel: 'Essencial',
      resumo: 'Nomes e adjetivos também pedem preposição. E “ao encontro de” e “de encontro a” são quase opostos.',
      aprenda: [
        { titulo: 'O nome também tem parceiros', texto: 'Substantivos e adjetivos pedem complementos com preposição: **acesso a** (“O acesso à biblioteca é gratuito”), **obediência a** (“Obediência às normas”), **necessidade de** (“Necessidade de descanso”), **medo de** (“Medo de errar”), **orgulho de** (“Orgulho do trabalho”), **dúvida sobre/acerca de** (“Dúvidas sobre o resultado”), **respeito a/por** (“Respeito pelas regras”), **capacidade de/para** (“Capacidade de resolver problemas”). Muitos nomes admitem mais de uma preposição; a escolha depende do sentido e do uso.', exemplos: [
          { texto: 'O acesso à biblioteca é gratuito.', nota: 'Acesso a + a biblioteca = à biblioteca.' },
          { texto: 'Tenho dúvidas sobre o resultado.', nota: 'Dúvida sobre/acerca de algo.' },
          { texto: 'A proposta vai ao encontro das necessidades da comunidade.', nota: '“Ao encontro de” = a favor de, conforme.' }
        ] },
        { titulo: 'Pares que trocam o sentido', texto: '**Ao encontro de** = a favor de, conforme, na direção de (“A decisão veio ao encontro do que queríamos”). **De encontro a** = contra (“O carro bateu de encontro ao muro”; “A proposta vai de encontro aos interesses da comunidade”). **Implicar**: no sentido de acarretar, é transitivo direto (“A decisão implica mudanças”); “implicar com” significa ter implicância (“Ele implica com o irmão”).', exemplos: [
          { texto: 'A nova regra veio ao encontro dos anseios dos alunos.', nota: 'Foi ao encontro: concordou, atendeu.' },
          { texto: 'A medida vai de encontro aos interesses da comunidade.', nota: 'Vai contra os interesses.' },
          { texto: 'A mudança implica novos gastos.', nota: 'Implicar = acarretar, sem preposição.' }
        ] }
      ],
      dica: '“Ao encontro de” = a favor, juntinho. “De encontro a” = contra, batida. E “implicar” no sentido de “acarretar” não pede preposição.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'O acesso', depois: 'biblioteca é gratuito.', opcoes: ['à', 'a', 'há', 'ao'], correta: 0, explicacao: '“Acesso a” + “a biblioteca” = “à biblioteca”. O teste “acesso ao prédio” confirma a crase.' },
        { tipo: 'choice', enunciado: 'Complete: “A nova proposta veio ___ necessidades da comunidade.” (isto é, atendeu ao que a comunidade precisava)', antes: '', depois: '', opcoes: ['ao encontro das', 'de encontro às', 'ao encontro as', 'em encontro das'], correta: 0, explicacao: '“Ao encontro de” indica que algo vai a favor de, conforme. “De encontro a” indicaria oposição.' },
        { tipo: 'judge', enunciado: 'Em “A proposta vai de encontro aos interesses dos estudantes”, a ideia é de oposição.', texto: 'A proposta vai de encontro aos interesses dos estudantes.', correta: true, explicacao: '“De encontro a” significa contra. Se a proposta fosse favorável, diríamos “ao encontro dos interesses”.' },
        { tipo: 'cloze', enunciado: 'Complete com a preposição adequada.', antes: 'Tenho dúvidas', depois: 'o resultado das provas.', opcoes: ['sobre', 'de', 'em', 'a'], correta: 0, explicacao: '“Dúvida sobre/acerca de” é a regência mais usual para indicar o assunto da dúvida: “dúvidas sobre o resultado”.' }
      ]
    }
  ]
});
