LV.add({
  id: 'concordancia', ordem: 5, icone: '🤝', cor: '#1D7A4C', corSuave: '#E8F7EE',
  titulo: 'Concordância sem sustos', subtitulo: 'Tudo no mesmo time',
  descricao: 'Adjetivos que acompanham o substantivo e verbos que seguem o sujeito, inclusive quando a gente se confunde.',
  aulas: [
    {
      id: 'conc-1', titulo: 'Concordância nominal: tudo no mesmo time', duracao: 5, nivel: 'Base',
      resumo: 'Artigo, adjetivo, numeral e pronome acompanham o substantivo. Algumas expressões têm regras próprias.',
      aprenda: [
        { titulo: 'Acompanhe o substantivo', texto: 'Artigo, adjetivo, numeral e pronome adjetivo concordam com o substantivo em gênero e número: “As duas alunas novas chegaram”. **Obrigado** concorda com quem agradece: “Obrigada”, disse ela; “Obrigados”, disseram eles. **Menos** é invariável (“Havia menos pessoas”), e “menas” não existe na norma-padrão.', exemplos: [
          { texto: 'Elas mesmas resolveram o problema.', nota: '“Mesmas” concorda com “elas”.' },
          { texto: 'Havia menos cadeiras na sala.', nota: '“Menos” fica sempre igual.' },
          { texto: 'Obrigada pela ajuda!', nota: 'Quem agradece é mulher: “obrigada”.' }
        ] },
        { titulo: 'Meio, anexo e expressões com “ser”', texto: '**Meio** = um pouco é advérbio invariável (“Ela está meio cansada”); **meia** = metade varia (“Comi meia pizza”). **Anexo** é adjetivo e varia (“Seguem anexas as fotos”); a locução **em anexo** é invariável (“Seguem em anexo as fotos”). Nas expressões “é proibido/necessário/bom + substantivo”, se o substantivo vier com artigo, o adjetivo concorda com ele: “É proibida a entrada”; sem artigo, fica masculino singular: “É proibido entrada”.', exemplos: [
          { texto: 'É necessária a participação de todos.', nota: '“A participação” tem artigo: “necessária” concorda.' },
          { texto: 'É necessário paciência.', nota: 'Sem artigo, o adjetivo fica no masculino singular.' },
          { texto: 'Seguem anexos os documentos.', nota: '“Anexos” concorda com “documentos”.' }
        ] }
      ],
      dica: 'Ache o substantivo e pergunte com quem a palavra precisa combinar. Se a palavra modifica verbo ou adjetivo, como “meio” (= um pouco), ela não varia.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Seguem anexas as fotos do evento.', 'Seguem anexo as fotos do evento.', 'Segue anexas as fotos do evento.', 'Seguem em anexas as fotos do evento.'], correta: 0, explicacao: '“Anexas” é adjetivo e concorda com “fotos”. Também seria correta a locução invariável: “Seguem em anexo as fotos”.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: 'É', depois: 'a participação de todos.', opcoes: ['necessária', 'necessário', 'necessárias', 'necessariam'], correta: 0, explicacao: 'O substantivo “a participação” está com artigo. Por isso o adjetivo concorda: “necessária”.' },
        { tipo: 'judge', enunciado: 'Em “Ela está meio cansada”, “meio” é advérbio e não varia.', texto: 'Ela está meio cansada.', correta: true, explicacao: '“Meio” = um pouco modifica o adjetivo “cansada”. Como advérbio, fica invariável.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Havia menos pessoas na fila.', 'Havia menas pessoas na fila.', 'Havia menos pessoa na fila.', 'Havia menas pessoa na fila.'], correta: 0, explicacao: '“Menos” é invariável e “pessoas” concorda com “pessoas” (plural). “Menas” não existe na norma-padrão.' }
      ]
    },
    {
      id: 'conc-2', titulo: 'Concordância verbal: o verbo segue o sujeito', duracao: 6, nivel: 'Essencial',
      resumo: 'O verbo concorda com o sujeito, mesmo quando está longe. Casos com “a maioria de” e “mais de um” pedem atenção.',
      aprenda: [
        { titulo: 'O verbo segue o sujeito — mesmo de longe', texto: 'O verbo concorda em número e pessoa com o sujeito: “A lista de aprovados **foi** divulgada” (sujeito: “lista”, não “aprovados”); “Os alunos do curso **foram** aprovados” (sujeito: “alunos”); “**Chegaram** os resultados das provas” (sujeito posposto plural).', exemplos: [
          { texto: 'A lista de convidados foi divulgada.', nota: 'Sujeito “a lista” (singular), mesmo com “convidados” perto do verbo.' },
          { texto: 'Chegaram os resultados das provas.', nota: 'Sujeito “os resultados” (plural), mesmo depois do verbo.' },
          { texto: 'Fui eu que resolvi o problema.', nota: 'O verbo concorda com o antecedente do “que”: eu → fui/resolvi.' }
        ] },
        { titulo: 'Casos que pedem atenção', texto: 'Com **a maioria de / grande parte de + plural**, o verbo pode ficar no singular (concordando com o núcleo) ou no plural (concordando com o complemento): “A maioria dos alunos chegou/chegaram”. Com **mais de um**, o verbo fica no singular: “Mais de um aluno faltou”. Com o relativo **que**, o verbo concorda com o antecedente: “Fui eu que paguei”; “Foram eles que pagaram”.', exemplos: [
          { texto: 'A maioria dos estudantes aprovou a proposta.', nota: 'Singular: concorda com “a maioria”. “Aprovaram” também é aceito.' },
          { texto: 'Mais de um candidato desistiu.', nota: 'Com “mais de um”, singular.' },
          { texto: 'Foram eles que organizaram a festa.', nota: '“Eles” pede “foram/organizaram”.' }
        ] }
      ],
      dica: 'Antes de escolher a forma do verbo, encontre o sujeito e ignore o que está entre ele e o verbo. “De aprovados”, “de convidados” e “dos alunos” não mandam no verbo.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete com a forma adequada.', antes: 'A lista de convidados', depois: 'divulgada ontem.', opcoes: ['foi', 'foram', 'fomos', 'fui'], correta: 0, explicacao: 'O sujeito é “A lista” (singular). “De convidados” é complemento do nome e não interfere na concordância.' },
        { tipo: 'judge', enunciado: '“A maioria dos estudantes aprovou a proposta.” O verbo no singular está adequado, pois concorda com “a maioria”.', texto: 'A maioria dos estudantes aprovou a proposta.', correta: true, explicacao: 'A concordância com o núcleo “a maioria” é considerada adequada. O plural “aprovaram” também é aceito, concordando com “estudantes”.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma que concorda com o sujeito.', antes: '', depois: 'eu que resolvi o problema.', opcoes: ['Fui', 'Fomos', 'Foi', 'Foram'], correta: 0, explicacao: 'O antecedente do “que” é “eu”, então o verbo vai para a 1ª pessoa do singular: “Fui eu que resolvi”.' },
        { tipo: 'order', enunciado: 'Monte a frase com o verbo concordando com o sujeito.', resposta: ['Chegaram', 'os', 'resultados', 'das', 'provas.'], extras: ['Chegou'], explicacao: 'O sujeito é “os resultados” (plural) e vem depois do verbo. Por isso: “Chegaram os resultados das provas.”' }
      ]
    },
    {
      id: 'conc-3', titulo: 'Sujeito composto e partículas “se”', duracao: 6, nivel: 'Desafio',
      resumo: 'Como concordar com sujeito composto e como distinguir a partícula apassivadora do índice de indeterminação do sujeito.',
      aprenda: [
        { titulo: 'Sujeito composto', texto: 'Com sujeito composto **anteposto**, o verbo vai para o plural: “O pai e a mãe chegaram”. Com sujeito composto **posposto**, o verbo pode ir para o plural ou concordar com o mais próximo: “Chegaram o pai e a mãe” / “Chegou o pai e a mãe”. Se houver pessoas diferentes, a 1ª pessoa do plural prevalece: “Eu e ela saímos”.', exemplos: [
          { texto: 'Alunos e professores participaram da feira.', nota: 'Sujeito composto anteposto: plural.' },
          { texto: 'Chegaram o diretor e os alunos.', nota: 'Plural. Também aceitável: “Chegou o diretor e os alunos.”' },
          { texto: 'Eu e minha irmã viajamos juntas.', nota: '1ª pessoa + 3ª pessoa → nós (viajamos).' }
        ] },
        { titulo: 'O “se” que muda tudo', texto: 'Com verbo **transitivo direto** + se, temos **partícula apassivadora**: o objeto vira sujeito paciente e o verbo concorda com ele (“Vendem-se casas”; “Alugam-se bicicletas”; “Consertam-se relógios”). Com verbo **transitivo indireto ou intransitivo** + se, temos **índice de indeterminação do sujeito**: o verbo fica na 3ª pessoa do singular (“Precisa-se de médicos”; “Vive-se bem aqui”).', exemplos: [
          { texto: 'Alugam-se bicicletas na praia.', nota: 'Casas? Não: bicicletas são alugadas. Sujeito paciente plural → verbo plural.' },
          { texto: 'Precisa-se de voluntários.', nota: 'Quem precisa? Não se diz. Verbo transitivo indireto + se → singular.' },
          { texto: 'Vive-se tranquilo aqui.', nota: 'Verbo intransitivo + se → índice de indeterminação, singular.' }
        ] }
      ],
      dica: 'Teste da passiva: se a frase puder virar “X são vendidos/alugados”, o “se” é apassivador e o verbo concorda com X. Se não puder, o verbo fica no singular.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está de acordo com a norma-padrão?', opcoes: ['Alugam-se bicicletas na praia.', 'Aluga-se bicicletas na praia.', 'Alugam-se bicicleta na praia.', 'Aluga-se bicicleta na praia.'], correta: 0, explicacao: '“Bicicletas” é o sujeito paciente (bicicletas são alugadas). O verbo deve concordar: “Alugam-se bicicletas”. A forma “Aluga-se bicicleta” também estaria correta, mas não aparece nas opções.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma adequada.', antes: '', depois: '-se de voluntários para a feira.', opcoes: ['Precisa', 'Precisam', 'Precisamos', 'Preciso'], correta: 0, explicacao: '“Precisar de” é transitivo indireto. Com “se”, há índice de indeterminação do sujeito: verbo na 3ª pessoa do singular.' },
        { tipo: 'judge', enunciado: '“Vendem-se casas” está correta porque “casas” é sujeito paciente e o verbo concorda com ele.', texto: 'Vendem-se casas.', correta: true, explicacao: 'Casas são vendidas: sujeito paciente plural. Por isso “vendem-se” fica no plural.' },
        { tipo: 'choice', enunciado: 'Em qual frase o verbo deve ficar no plural?', opcoes: ['Consertam-se relógios antigos.', 'Precisa-se de costureiras.', 'Vive-se tranquilo aqui.', 'Acredita-se em boas notícias.'], correta: 0, explicacao: '“Relógios antigos” é sujeito paciente (relógios são consertados): verbo plural. Nas demais, há índice de indeterminação do sujeito: singular.' }
      ]
    },
    {
      id: 'conc-4', titulo: 'Haver, fazer, existir e companhia', duracao: 5, nivel: 'Essencial',
      resumo: 'Haver (existir) e fazer (tempo) não têm sujeito e ficam no singular. Existir concorda com o sujeito. Ser concorda com horas.',
      aprenda: [
        { titulo: 'Haver e fazer: sem sujeito, sem plural', texto: '**Haver**, no sentido de existir ou acontecer, é impessoal: fica na 3ª pessoa do singular (“Havia muitas pessoas”; “Houve problemas”; “Deve haver soluções”). **Fazer**, indicando tempo decorrido ou clima, também é impessoal (“Faz dois anos que moro aqui”; “Fazia trinta graus ontem”; “Vai fazer dois meses”). **Existir** tem sujeito e concorda com ele: “Existiam muitas pessoas” / “Existe muita gente”. **Bastar** também concorda: “Basta um voto” / “Bastam dois votos”.', exemplos: [
          { texto: 'Havia muitas dúvidas sobre o edital.', nota: 'Haver = existir. Fica no singular.' },
          { texto: 'Existiam muitas dúvidas sobre o edital.', nota: 'Existir concorda com “dúvidas”.' },
          { texto: 'Faz dois anos que estudo aqui.', nota: 'Tempo decorrido: “faz” no singular.' }
        ] },
        { titulo: 'Ser, tratar-se e fenômenos', texto: 'O verbo **ser** concorda com o numeral nas horas e datas: “É uma hora”; “São duas horas”; “É meio-dia e meia” (meio-dia + meia hora). **Tratar-se de** fica no singular: “Trata-se de pessoas competentes”. Verbos de fenômenos da natureza, como chover, nevar e ventar, são impessoais: “Choveu muito”. Se usados em sentido figurado, podem ter sujeito: “Choveram reclamações”.', exemplos: [
          { texto: 'São duas horas e já é meio-dia e meia.', nota: '“Duas horas” → “são”; “meio-dia e meia” → “é”.' },
          { texto: 'Trata-se de pessoas competentes.', nota: 'Verbo fica no singular.' },
          { texto: 'Choveram reclamações contra a medida.', nota: 'Sentido figurado: “reclamações” é sujeito → plural.' }
        ] }
      ],
      dica: 'Haver (existir) e fazer (tempo) são “atletas sem sujeito”: ficam sempre na 3ª pessoa do singular. Existir é como os outros verbos: concorda com o sujeito.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Havia muitas dúvidas sobre o edital.', 'Haviam muitas dúvidas sobre o edital.', 'Havia muitas dúvida sobre o edital.', 'Haviam muita dúvida sobre o edital.'], correta: 0, explicacao: '“Haver”, no sentido de existir, é impessoal e fica no singular: “Havia muitas dúvidas”.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente.', antes: '', depois: 'duas horas que estou esperando.', opcoes: ['Faz', 'Fazem', 'Fizeram', 'Fazendo'], correta: 0, explicacao: '“Fazer” indicando tempo decorrido é impessoal: “Faz duas horas que estou esperando”.' },
        { tipo: 'judge', enunciado: '“Existem muitas pessoas na fila.” O verbo concorda com “pessoas”.', texto: 'Existem muitas pessoas na fila.', correta: true, explicacao: '“Existir” não é impessoal: tem sujeito “muitas pessoas” e concorda com ele no plural.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['São duas horas e já é meio-dia e meia.', 'É duas horas e já é meio-dia e meio.', 'São duas horas e já são meio-dia e meia.', 'São duas hora e já é meio-dia e meia.'], correta: 0, explicacao: '“Duas horas” pede “são”; “meio-dia e meia” (= meio-dia + meia hora) pede “é”. “Meia” concorda com “hora” subentendida.' }
      ]
    }
  ]
});
