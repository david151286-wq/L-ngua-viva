LV.add({
  id: 'coesao', ordem: 8, icone: '🔗', cor: '#0B7C8C', corSuave: '#E6F6F9',
  titulo: 'Textos que fazem sentido', subtitulo: 'Coesão, coerência e leitura',
  descricao: 'Veja como as ideias se costuram, por que um texto pode ser contraditório e como ler além do que está escrito.',
  aulas: [
    {
      id: 'coes-1', titulo: 'Coesão: os fios do texto', duracao: 5, nivel: 'Essencial',
      resumo: 'Coesão é a ligação entre as partes do texto: pronomes, substituições, elipses, repetições e conectivos.',
      aprenda: [
        { titulo: 'O texto não é um saco de frases', texto: '**Coesão** é a ligação entre palavras, frases e partes do texto. Os principais recursos são: **referência** (pronomes, sinônimos), **substituição**, **elipse** (omitir o que já está claro), **reiteração** (repetir de propósito) e **conectivos**. A **anáfora** retoma o que já foi dito (“Maria chegou. Ela sorriu”); a **catáfora** anuncia o que vem depois (“Só quero isto: descansar”).', exemplos: [
          { texto: 'Maria chegou cedo. Ela trouxe os documentos.', nota: '“Ela” retoma “Maria”: referência anafórica.' },
          { texto: 'Só quero isto: sossego.', nota: '“Isto” anuncia “sossego”: catáfora.' },
          { texto: 'Pedro comprou o pão e trouxe o bolo.', nota: 'Elipse do sujeito: “Pedro” fica subentendido na segunda oração.' }
        ] },
        { titulo: 'Pronomes que costuram o texto', texto: '**Ele/ela** retomam pessoas ou coisas; **isso** resume uma ideia inteira (“Estudou muito e foi aprovado. Isso me deixou feliz”). **O qual/a qual** retomam com precisão e ajudam a evitar ambiguidade. **Cujo/cuja** ligam posse entre dois nomes, sem artigo depois (“O livro cujo autor admiro”; “A aluna cuja redação venceu”). **Onde** retoma lugar; para ideias, prefira **em que** (“A situação em que estamos”).', exemplos: [
          { texto: 'Choveu durante toda a viagem. Isso não estragou o passeio.', nota: '“Isso” resume a chuva inteira, não só uma palavra.' },
          { texto: 'O escritor cujo livro li é brasileiro.', nota: '“Cujo” liga “livro” a “escritor”: o livro do escritor.' },
          { texto: 'A situação em que vivemos mudou.', nota: '“Situação” não é lugar; use “em que”, não “onde”.' }
        ] }
      ],
      dica: 'Antes de usar “ele”, “isso” ou “o qual”, pergunte: o leitor sabe exatamente a que se refere? Se houver dois candidatos, escolha um nome ou reformule.',
      fontes: ['Koch & Travaglia, A coesão textual', 'Antunes, Lutar com palavras: coesão e coerência'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Ana encontrou Bia e disse que ela tinha esquecido a chave”, o pronome “ela” é ambíguo porque pode retomar:', texto: 'Ana encontrou Bia e disse que ela tinha esquecido a chave.', opcoes: ['Ana ou Bia', 'apenas Bia', 'apenas Ana', 'a chave'], correta: 0, explicacao: 'Há dois nomes femininos antes de “ela”. O leitor não sabe se a chave foi esquecida por Ana ou por Bia. A coesão falha por ambiguidade.' },
        { tipo: 'cloze', enunciado: 'Complete com o pronome que retoma a ideia toda.', antes: 'Choveu durante toda a viagem.', depois: 'não estragou o passeio.', opcoes: ['Isso', 'Ela', 'Eles', 'Aquele'], correta: 0, explicacao: '“Isso” resume a ideia da frase anterior (o fato de ter chovido durante a viagem toda).' },
        { tipo: 'judge', enunciado: 'Em “O escritor cujo livro li é brasileiro”, o pronome “cujo” liga “livro” a “escritor” e não leva artigo depois.', texto: 'O escritor cujo livro li é brasileiro.', correta: true, explicacao: '“Cujo” indica posse: o livro do escritor. Depois dele não se usa artigo (“cujo o livro” está errado).' },
        { tipo: 'choice', enunciado: 'Em “Meu irmão comprou um carro novo. Ele estava economizando há anos.”, “Ele” retoma:', opcoes: ['meu irmão', 'o carro', 'o dinheiro', 'a compra'], correta: 0, explicacao: 'Quem economizava há anos é o irmão, não o carro. O pronome retoma o sujeito da frase anterior.' }
      ]
    },
    {
      id: 'coes-2', titulo: 'Conectivos: o mapa das ideias', duracao: 6, nivel: 'Essencial',
      resumo: 'Cada conectivo sinaliza uma relação: adição, oposição, causa, consequência, conclusão, condição, concessão, tempo, finalidade.',
      aprenda: [
        { titulo: 'Cada conector, uma seta', texto: '**Adição**: e, além disso, também. **Oposição**: mas, porém, entretanto, contudo, no entanto. **Causa**: porque, já que, pois, como (no início). **Consequência**: por isso, por conseguinte, de modo que. **Conclusão**: portanto, logo, assim, em resumo. **Condição**: se, caso, desde que. **Concessão**: embora, ainda que, mesmo que, apesar de. **Finalidade**: para que, a fim de que. **Tempo**: quando, enquanto, assim que, depois que. **Explicação**: isto é, ou seja, por exemplo.', exemplos: [
          { texto: 'O bairro ganhou uma biblioteca. Além disso, a praça foi reformada.', nota: 'Adição: soma de informações.' },
          { texto: 'Estudei muito, mas não passei.', nota: 'Oposição: resultado contrário ao esperado.' },
          { texto: 'Como não havia ônibus, voltamos a pé.', nota: 'Causa: “como” no início equivale a “porque”.' }
        ] },
        { titulo: 'Armadilhas de conexão', texto: '**Mas** marca oposição; **portanto** marca conclusão. “Estudei muito, mas não passei” / “Estudei muito; portanto, passei”. **Embora** marca concessão; **porque** marca causa. “Embora chovesse, saímos” / “Saímos porque queríamos”. **Pois** pode explicar/causar (“Não saí, pois estava doente”). **Como** pode ser causa (“Como chovia, ficamos em casa”) ou comparação (“Ela canta como a irmã”).', exemplos: [
          { texto: 'Estudou muito; portanto, foi aprovado.', nota: 'Conclusão coerente com a causa.' },
          { texto: 'Embora estivesse chovendo, fomos ao parque.', nota: 'Concessão: a chuva não impediu o passeio.' },
          { texto: 'Ela canta como a irmã.', nota: 'Comparação.' }
        ] }
      ],
      dica: 'Não escolha o conectivo pelo som nem pelo costume. Olhe para os dois lados da frase e pergunte que relação existe entre eles.',
      fontes: ['Koch & Travaglia, A coesão textual', 'Antunes, Lutar com palavras: coesão e coerência'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete com a ideia de conclusão.', antes: 'Estudou muito;', depois: 'foi aprovado.', opcoes: ['portanto', 'embora', 'mas', 'caso'], correta: 0, explicacao: '“Portanto” introduz a conclusão lógica de ter estudado muito.' },
        { tipo: 'choice', enunciado: 'Qual conectivo completa melhor? “___ estivesse chovendo, fomos ao parque.”', opcoes: ['Embora', 'Porque', 'Portanto', 'Assim que'], correta: 0, explicacao: 'A chuva não impediu o passeio: há uma relação de concessão, marcada por “embora”.' },
        { tipo: 'judge', enunciado: 'Em “Como não havia ônibus, voltamos a pé”, “como” indica causa.', texto: 'Como não havia ônibus, voltamos a pé.', correta: true, explicacao: '“Como” no início da frase pode equivaler a “porque”: a falta de ônibus foi a causa de voltarmos a pé.' },
        { tipo: 'choice', enunciado: 'Qual relação de sentido “além disso” estabelece em “O bairro ganhou uma biblioteca. Além disso, a praça foi reformada”?', opcoes: ['adição', 'oposição', 'conclusão', 'concessão'], correta: 0, explicacao: '“Além disso” soma uma nova informação à anterior: adição.' }
      ]
    },
    {
      id: 'coes-3', titulo: 'Coerência: o texto faz sentido?', duracao: 5, nivel: 'Essencial',
      resumo: 'Coerência é o sentido global do texto: continuidade temática, progressão, não contradição, pertinência e articulação.',
      aprenda: [
        { titulo: 'Coesão não basta', texto: 'Um texto pode ter conectivos e continuar sem sentido: “Meu avô nasceu na Itália. Portanto, o mar é azul.” **Coerência** é a unidade de sentido: as ideias precisam se encaixar, sem contradição, com progressão (informação nova) e pertinência ao tema. É possível haver texto coerente sem muitos conectivos, mas não há boa leitura quando as partes não dialogam.', exemplos: [
          { texto: 'A Amazônia é importante. Ela abriga grande biodiversidade e ajuda a regular o clima.', nota: 'Coerente: tema + explicações pertinentes.' },
          { texto: 'Estudei muito, portanto fui reprovado.', nota: 'Incoerente: “portanto” não combina com estudar muito → reprovação. Use “mas”.' },
          { texto: 'O carro é velho. Ele é novo.', nota: 'Contradição.' }
        ] },
        { titulo: 'Consertando o sentido', texto: 'Para avaliar coerência, leia como se não soubesse nada: **cada frase puxa a próxima?** O tema se mantém? Há contradição? A conclusão decorre das premissas? Se a resposta for “não”, troque o conectivo, acrescente a informação que falta ou corte o que não pertence ao texto.', exemplos: [
          { texto: 'Choveu forte a noite toda. De manhã, as ruas estavam alagadas.', nota: 'Causa e consequência pertinentes.' },
          { texto: 'Estudei muito, mas não entendi tudo. Pedi ajuda à professora.', nota: 'Progressão: problema → atitude.' },
          { texto: 'Gosto de ler. Meu time ganhou ontem.', nota: 'Tópicos soltos: falta articulação.' }
        ] }
      ],
      dica: 'Leia em voz alta. Se você precisar “voltar atrás” para entender por que uma frase está ali, provavelmente falta um elo de sentido.',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Lutar com palavras: coesão e coerência'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual sequência é coerente?', opcoes: ['Choveu forte a noite toda. De manhã, as ruas estavam alagadas.', 'Choveu forte a noite toda. Portanto, o deserto é seco.', 'Estudei muito. Portanto, não entendi nada.', 'O carro é antigo. Ele foi fabricado ontem.'], correta: 0, explicacao: 'A chuva forte explica o alagamento: há relação de causa e consequência. As outras sequências têm conclusão incoerente ou contradição.' },
        { tipo: 'judge', enunciado: 'Basta usar conectivos para que um texto seja coerente.', correta: false, explicacao: 'Os conectivos ajudam na coesão, mas não garantem sentido. É preciso que as ideias se relacionem de modo pertinente e sem contradição.' },
        { tipo: 'cloze', enunciado: 'Complete de modo coerente.', antes: 'O time jogou bem,', depois: 'perdeu por um detalhe.', opcoes: ['mas', 'portanto', 'porque', 'assim'], correta: 0, explicacao: 'Jogar bem e perder são ideias opostas: o conectivo adequado é “mas”.' },
        { tipo: 'order', enunciado: 'Toque nas frases na ordem que forma um texto coerente.', resposta: ['Dormi pouco naquela noite.', 'No dia seguinte, acordei cansado.', 'Por isso, precisei de um café reforçado.'], extras: ['O café estava caro na padaria.'], explicacao: 'A ordem segue causa (dormi pouco), consequência (acordei cansado) e nova consequência (café reforçado). A frase sobre o preço do café não se liga às anteriores.' }
      ]
    },
    {
      id: 'coes-4', titulo: 'Interpretar: do que está dito ao que se deduz', duracao: 6, nivel: 'Desafio',
      resumo: 'Ideia central, tese, argumento, fato e opinião, inferência, denotação e conotação, ironia: ferramentas para ler com precisão.',
      aprenda: [
        { titulo: 'Ler é caçar pistas', texto: '**Ideia central** é o assunto principal defendido no texto. **Tese** é a opinião que o autor quer provar; **argumentos** são as razões e exemplos usados. **Fato** é verificável; **opinião** é uma avaliação. **Inferência** é concluir algo que não está escrito, mas tem apoio no texto. **Denotação** é o sentido literal; **conotação** é o sentido figurado ou afetivo.', exemplos: [
          { texto: 'A leitura não deveria ser privilégio de poucos.', nota: 'Tese: opinião defendida pelo autor.' },
          { texto: 'Bibliotecas abertas nos bairros aproximam livros de quem nunca teve acesso a eles.', nota: 'Argumento/exemplo que sustenta a tese.' },
          { texto: 'Ele é um leão na defesa dos direitos.', nota: '“Leão” tem sentido conotativo: coragem, força.' }
        ] },
        { titulo: 'Ironia e inferência', texto: 'A **ironia** diz o contrário do que quer sugerir, muitas vezes com humor ou crítica: “Que belo trânsito! Duas horas para três quarteirões”. A **inferência** precisa de apoio no texto: se “a mesa estava posta e ninguém tocou na comida”, podemos supor que algo interrompeu o jantar ou que ninguém estava com fome — mas isso é uma hipótese, não um fato afirmado.', exemplos: [
          { texto: 'Que maravilha! Outra reunião que podia ser um e-mail.', nota: 'Ironia: a fala elogia, mas critica a reunião desnecessária.' },
          { texto: 'A mesa estava posta e ninguém tocou na comida.', nota: 'Inferência possível: algo aconteceu ou ninguém estava com fome.' },
          { texto: 'Ele estuda com afinco.', nota: 'Não diz que foi aprovado, mas permite supor esforço.' }
        ] }
      ],
      dica: 'Não confunda inferência com chute: toda conclusão precisa ter apoio em uma pista do texto. E não confunda opinião com fato: opinião avalia; fato pode ser conferido.',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Aula de português: encontro & diálogo', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Leia: “Ler é viajar sem sair do lugar — diz o ditado. A imagem é bonita, mas esconde uma verdade incômoda: quem não tem acesso a livros dificilmente parte. Por isso, bibliotecas de bairro e rodas de leitura fazem mais pela formação de leitores do que campanhas que apenas repetem que ler é importante.” Qual é a ideia central?', texto: 'Ler é viajar sem sair do lugar — diz o ditado. A imagem é bonita, mas esconde uma verdade incômoda: quem não tem acesso a livros dificilmente parte. Por isso, bibliotecas de bairro e rodas de leitura fazem mais pela formação de leitores do que campanhas que apenas repetem que ler é importante.', opcoes: ['Bibliotecas e rodas de leitura são formas concretas de formar leitores.', 'Ler é viajar sem sair do lugar.', 'Campanhas publicitárias nunca funcionam.', 'Livros são caros no Brasil.'], correta: 0, explicacao: 'O texto usa o ditado como ponto de partida e defende que ações concretas (bibliotecas, rodas de leitura) formam mais leitores do que campanhas que só repetem a importância da leitura.' },
        { tipo: 'choice', enunciado: 'No trecho “A imagem é bonita, mas esconde uma verdade incômoda”, a palavra “mas” introduz uma:', texto: 'A imagem é bonita, mas esconde uma verdade incômoda.', opcoes: ['oposição', 'conclusão', 'causa', 'finalidade'], correta: 0, explicacao: '“Mas” liga uma ideia positiva (a imagem bonita) a uma ideia contrária (a verdade incômoda).' },
        { tipo: 'judge', enunciado: 'Pode-se inferir do texto que apenas dizer que ler é importante não basta para formar leitores.', texto: 'Campanhas que apenas repetem que ler é importante fazem menos pela formação de leitores do que bibliotecas de bairro e rodas de leitura.', correta: true, explicacao: 'O texto afirma que ações concretas “fazem mais” do que campanhas que só repetem a importância da leitura. A inferência tem apoio no texto.' },
        { tipo: 'choice', enunciado: 'Em “Ele é um leão na defesa dos direitos”, “leão” foi usado em sentido:', opcoes: ['conotativo', 'denotativo', 'literal', 'instrutivo'], correta: 0, explicacao: 'Ele não é um leão de verdade: a palavra foi usada em sentido figurado para destacar coragem e força. Sentido conotativo.' }
      ]
    }
  ]
});
