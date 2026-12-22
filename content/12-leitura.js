LV.add({
  id: 'leitura', ordem: 11, icone: '🔎', cor: '#1A6B8A', corSuave: '#E8F4FA',
  titulo: 'Leitura em camadas', subtitulo: 'Interpretar é olhar de perto',
  descricao: 'Tema, tese, fatos, inferências, ironia e comparação de textos: ferramentas para ler com precisão.',
  aulas: [
    {
      id: 'lei-1', titulo: 'Tema, tese e ideia central', duracao: 6, nivel: 'Essencial',
      resumo: 'Tema é o assunto. Tese é a opinião defendida. Ideia central é a mensagem que resume o texto. Separar esses três evita resumos errados.',
      aprenda: [
        { titulo: 'Três perguntas que organizam a leitura', texto: '**Tema** é sobre o que o texto fala, em poucas palavras. **Tese** é o que o autor defende sobre esse tema: uma opinião, uma proposta. **Ideia central** é a mensagem principal que resume o texto. Em textos argumentativos, a tese costuma ser o coração da ideia central.', exemplos: [
          { texto: 'O celular na sala de aula divide opiniões. Para alguns educadores, ele dispersa a atenção; para outros, é uma ferramenta de pesquisa. O problema não é o aparelho em si, mas a falta de regras claras. Uma escola que combina uso e limites ensina tecnologia e convivência.', tom: 'neutro', nota: 'Tema: o celular na escola. Tese: o problema não é o aparelho, mas a falta de regras claras.' },
          { texto: 'Muitos jovens chegam à vida adulta sem saber controlar um orçamento. Por isso, a educação financeira deveria ser ensinada desde o ensino fundamental.', tom: 'neutro', nota: 'Tese: a educação financeira deveria ser ensinada desde cedo. O primeiro período é o argumento que a sustenta.' }
        ] },
        { titulo: 'Tese não é tema', texto: '“Educação financeira nas escolas” é um **tema**: cabe em um título. “Educação financeira deveria ser obrigatória no ensino médio” é uma **tese**: traz uma posição e pode ser defendida ou contestada. Uma tese forte é específica e discutível.', exemplos: [
          { texto: 'Tema: leitura literária na escola.', nota: 'Assunto geral.' },
          { texto: 'Tese: a leitura literária deve ter espaço garantido no currículo.', nota: 'Posição clara sobre o tema.' },
          { texto: 'Tese fraca: “a leitura é importante”.', tom: 'erro', nota: 'É uma opinião tão geral que quase ninguém discordaria. Falta foco e força de discussão.' }
        ] }
      ],
      dica: 'Transforme o tema em pergunta: “O que o autor pensa sobre...?”. A resposta, em uma frase completa, é a tese.',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Aula de português: encontro & diálogo', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é o tema do texto?', texto: 'O celular na sala de aula divide opiniões. Para alguns educadores, ele dispersa a atenção; para outros, é uma ferramenta de pesquisa. O problema não é o aparelho em si, mas a falta de regras claras. Uma escola que combina uso e limites ensina tecnologia e convivência.', opcoes: ['O uso do celular na escola', 'A invenção do celular', 'A história da educação brasileira', 'O preço dos aparelhos eletrônicos'], correta: 0, explicacao: 'Todo o texto gira em torno do celular na sala de aula. Esse é o assunto geral, ou seja, o tema.' },
        { tipo: 'choice', enunciado: 'Qual é a tese defendida no texto?', texto: 'O celular na sala de aula divide opiniões. Para alguns educadores, ele dispersa a atenção; para outros, é uma ferramenta de pesquisa. O problema não é o aparelho em si, mas a falta de regras claras. Uma escola que combina uso e limites ensina tecnologia e convivência.', opcoes: ['O problema não é o celular, mas a falta de regras claras.', 'O celular deve ser proibido em todas as escolas.', 'Todos os professores usam tecnologia.', 'Os alunos não sabem usar celulares.'], correta: 0, explicacao: 'O autor reconhece os dois lados e toma uma posição: o problema está na falta de regras, não no aparelho. Essa é a tese.' },
        { tipo: 'judge', enunciado: 'Em um texto, o tema é o assunto geral; a tese é a opinião defendida sobre ele.', correta: true, explicacao: 'O tema pode ser escrito como um título (“celular na escola”). A tese é uma frase com posição (“o problema é a falta de regras”).' },
        { tipo: 'choice', enunciado: 'Qual é a tese do texto?', texto: 'Muitos jovens chegam à vida adulta sem saber controlar um orçamento. Por isso, a educação financeira deveria ser ensinada desde o ensino fundamental.', opcoes: ['A educação financeira deveria ser ensinada desde cedo.', 'Os jovens gastam muito com supérfluos.', 'O orçamento familiar é complicado.', 'A escola deve ensinar apenas matemática.'], correta: 0, explicacao: 'O primeiro período apresenta o problema; o segundo traz a proposta do autor. A proposta é a tese.' },
        { tipo: 'choice', enunciado: 'Qual frase é uma tese, e não apenas um tema?', opcoes: ['A leitura literária deve ter espaço garantido na escola.', 'A leitura no Brasil.', 'Livros e bibliotecas.', 'O hábito de ler.'], correta: 0, explicacao: 'As outras opções são apenas assuntos. A primeira apresenta uma posição completa sobre o tema: algo que pode ser defendido com argumentos.' }
      ]
    },
    {
      id: 'lei-2', titulo: 'Fato, opinião e argumento', duracao: 6, nivel: 'Essencial',
      resumo: 'Fato pode ser conferido. Opinião é uma avaliação. Argumento é a razão que sustenta uma tese. Não misture os três.',
      aprenda: [
        { titulo: 'Fato, opinião e argumento', texto: '**Fato** é algo que pode ser verificado: “A biblioteca municipal abriu em 1998 e tem 12 mil livros”. **Opinião** é uma avaliação: “A biblioteca é o espaço mais acolhedor do bairro”. **Argumento** é a razão que sustenta uma tese, muitas vezes com um dado, um exemplo, uma comparação ou uma autoridade.', exemplos: [
          { texto: 'A biblioteca abriu em 1998.', nota: 'Fato: pode ser conferido em documentos.' },
          { texto: 'A biblioteca é o melhor lugar do bairro.', nota: 'Opinião: expressa uma avaliação.' },
          { texto: 'A biblioteca deveria abrir aos sábados. No ano passado, foi o espaço mais procurado por estudantes, segundo a secretaria.', nota: 'Tese + argumento com dado.'

          }
        ] },
        { titulo: 'O que sustenta uma opinião', texto: 'Argumentos podem usar **dados e estatísticas**, **exemplos**, **comparações**, **autoridade** (fala de especialista ou instituição) e relações de **causa e consequência**. Um exemplo isolado ilustra, mas não prova uma regra geral. “Todo mundo pensa assim” não é argumento: é apelo à maioria.', exemplos: [
          { texto: 'Segundo a pesquisa da universidade, sete em cada dez estudantes melhoraram a escrita após participar do clube do livro.', nota: 'Dado atribuído a uma fonte.' },
          { texto: 'O projeto funcionou em uma escola do interior; seria possível adaptá-lo a outras realidades.', nota: 'Exemplo e comparação.' },
          { texto: 'É bom porque todo mundo gosta.', tom: 'erro', nota: 'Apelo à maioria: não explica por que é bom.' }
        ] }
      ],
      dica: 'Pergunte: isso pode ser conferido? Se sim, é fato. Se expressa avaliação, é opinião. Se explica por que a tese vale, é argumento.',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Aula de português: encontro & diálogo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual trecho apresenta um fato, isto é, algo que pode ser conferido?', texto: 'A biblioteca municipal abriu em 1998 e tem 12 mil livros. Para o coordenador, o espaço é o mais acolhedor do bairro. Faltam, porém, atividades que atraiam o público jovem.', opcoes: ['A biblioteca municipal abriu em 1998 e tem 12 mil livros.', 'O espaço é o mais acolhedor do bairro.', 'Faltam atividades que atraiam o público jovem.', 'O coordenador é a pessoa mais simpática da cidade.'], correta: 0, explicacao: 'Ano de abertura e quantidade de livros podem ser conferidos. “Mais acolhedor” é avaliação; a falta de atividades é uma avaliação do coordenador; a simpatia dele nem aparece no texto.' },
        { tipo: 'judge', enunciado: '“Todo mundo sabe que ler é melhor do que assistir a filmes.” Esse trecho é um argumento forte, porque apresenta um dado verificável.', correta: false, explicacao: 'O trecho é uma opinião apoiada na ideia de que “todo mundo” pensa assim. Não há dado, pesquisa ou explicação. É um apelo à maioria.' },
        { tipo: 'choice', enunciado: 'Qual trecho funciona como argumento para a tese “a escola deve ter mais aulas de leitura”?', opcoes: ['Alunos que leem com frequência ampliam o vocabulário e compreendem melhor outras disciplinas.', 'A leitura é muito boa.', 'Eu gosto de ler desde criança.', 'Muitas pessoas têm livros em casa.'], correta: 0, explicacao: 'O primeiro trecho apresenta um benefício concreto que sustenta a tese. “A leitura é muito boa” é apenas uma opinião; gostar de ler é experiência pessoal; ter livros em casa não se liga diretamente à aula de leitura.' },
        { tipo: 'choice', enunciado: 'No texto, o dado “1.200 pessoas” funciona como:', texto: 'O bairro ganhou uma biblioteca. No primeiro mês, 1.200 pessoas passaram por lá, segundo a prefeitura. O investimento vale a pena.', opcoes: ['um argumento que sustenta a opinião de que o investimento vale a pena', 'uma opinião pessoal do autor', 'a tese principal do texto', 'um contra-argumento contra a biblioteca'], correta: 0, explicacao: 'O número é uma evidência usada para justificar a avaliação final (“o investimento vale a pena”). Funciona, portanto, como argumento.' },
        { tipo: 'judge', enunciado: 'Uma opinião pode ser discutida com argumentos, mas não pode ser “conferida” do mesmo modo que um dado.', correta: true, explicacao: 'Fatos podem ser verificados. Opiniões são avaliações: podemos concordar ou discordar delas, e usamos argumentos para isso.' }
      ]
    },
    {
      id: 'lei-3', titulo: 'Inferência e pressuposto', duracao: 6, nivel: 'Desafio',
      resumo: 'Inferência é concluir com apoio em pistas do texto. Pressuposto é a informação tomada como verdadeira para que uma frase faça sentido.',
      aprenda: [
        { titulo: 'O que está escrito x o que se deduz', texto: '**Inferência** é uma conclusão apoiada em pistas do texto, mesmo que ela não esteja escrita com todas as letras. Em “O time comemorou no vestiário. No placar, 3 a 0”, podemos inferir que o time venceu. Mas cuidado: “Ana hesitou antes de entrar” não autoriza afirmar com certeza que ela estava com medo; isso é uma hipótese.', exemplos: [
          { texto: 'O time comemorou no vestiário. No placar, 3 a 0.', nota: 'Inferência segura: o time venceu a partida.' },
          { texto: 'A porta estava entreaberta e as luzes acesas.', nota: 'Inferência segura: a porta não estava totalmente fechada e havia luz no local.' },
          { texto: 'Ana hesitou antes de entrar.', tom: 'neutro', nota: 'Hipótese: talvez estivesse com medo ou dúvida. O texto não afirma isso.' }
        ] },
        { titulo: 'Pressuposto: a informação que vem de carona', texto: '**Pressuposto** é o que precisa ser verdade para a frase fazer sentido. “Pedro parou de fumar” pressupõe que Pedro fumava antes. “A diretora voltou a elogiar o projeto” pressupõe que ela já havia elogiado. “Meu vizinho continua reclamando do barulho” pressupõe que ele já reclamava. Em geral, o pressuposto permanece mesmo se a frase for negada.', exemplos: [
          { texto: 'Pedro parou de fumar.', nota: 'Pressuposto: Pedro fumava antes.' },
          { texto: 'Pedro não parou de fumar.', nota: 'O pressuposto continua: Pedro fumava antes.' },
          { texto: 'A diretora voltou a elogiar o projeto.', nota: 'Pressuposto: ela já havia elogiado o projeto.' }
        ] }
      ],
      dica: 'Para achar o pressuposto, pergunte: o que precisa ser verdade para essa frase fazer sentido? Para inferir, pergunte: que pista do texto sustenta minha conclusão?',
      fontes: ['Koch & Travaglia, A coerência textual', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'O que se pode inferir do texto?', texto: 'O time comemorou no vestiário. No placar, 3 a 0.', opcoes: ['O time venceu a partida.', 'O time perdeu por pouco.', 'O jogo empatou.', 'O time jogou sem torcida.'], correta: 0, explicacao: 'A comemoração no vestiário, junto ao placar favorável de 3 a 0, sustenta a conclusão de que o time venceu. Nada no texto fala de torcida.' },
        { tipo: 'choice', enunciado: 'Em “Pedro parou de fumar”, o pressuposto é:', texto: 'Pedro parou de fumar.', opcoes: ['Pedro fumava antes.', 'Pedro nunca fumou.', 'Pedro vai voltar a fumar.', 'Pedro fuma escondido.'], correta: 0, explicacao: 'Para “parar de fumar”, é preciso ter fumado antes. Essa informação vem “de carona” no verbo “parou de”.' },
        { tipo: 'judge', enunciado: 'Em “Meu vizinho continua reclamando do barulho”, o verbo “continua” indica que ele já reclamava antes.', texto: 'Meu vizinho continua reclamando do barulho.', correta: true, explicacao: '“Continuar” pressupõe que a ação já vinha acontecendo. O pressuposto é que o vizinho já reclamava.' },
        { tipo: 'judge', enunciado: 'Se alguém diz “A reunião terminou às 18h”, podemos concluir com certeza que ela começou às 17h.', texto: 'A reunião terminou às 18h.', correta: false, explicacao: 'O texto informa apenas o horário de término. A duração é desconhecida. Supor que durou uma hora seria um chute, não uma inferência apoiada em pista.' },
        { tipo: 'choice', enunciado: 'O que se pode inferir do texto?', texto: 'Quando Sofia abriu a geladeira, suspirou. O prato que preparara na véspera não estava mais lá.', opcoes: ['Alguém comeu ou retirou a comida que Sofia havia deixado.', 'Sofia não gostava do prato que preparou.', 'A geladeira estava quebrada.', 'Sofia preparou o prato naquele mesmo dia.'], correta: 0, explicacao: '“Não estava mais lá” e o suspiro indicam que a comida foi retirada por alguém. As outras conclusões não têm apoio: o prato foi feito na véspera, e nada se diz sobre a geladeira ou sobre o gosto de Sofia.' }
      ]
    },
    {
      id: 'lei-4', titulo: 'Ironia, humor e ponto de vista', duracao: 6, nivel: 'Desafio',
      resumo: 'A ironia diz o contrário do que quer sugerir. O ponto de vista aparece nas escolhas de palavras, exemplos e detalhes. O propósito orienta o texto.',
      aprenda: [
        { titulo: 'Quando a frase quer dizer o contrário', texto: 'A **ironia** diz o contrário do que se pretende sugerir, apoiada no contexto e no tom: “Que belo serviço público! Três horas de fila para tirar um documento”. O elogio aparente critica a demora. O **humor** pode nascer da ironia, do exagero ou da quebra de expectativa. Nem toda ironia é ofensa; ela pode ser leve ou crítica.', exemplos: [
          { texto: 'Que belo serviço público! Três horas de fila para tirar um documento.', nota: 'Ironia: o elogio expressa crítica à demora.' },
          { texto: 'Que trânsito maravilhoso! Duas horas para três quarteirões.', nota: 'Ironia parecida, agora sobre o trânsito.' }
        ] },
        { titulo: 'Quem fala, de onde fala e para quê?', texto: 'O **ponto de vista** é a posição de quem escreve. Ele aparece na escolha das palavras, nos adjetivos, nos exemplos e no que é destacado ou omitido. O **propósito** pode ser informar, convencer, divertir, criticar, instruir ou vender. Um mesmo fato pode ser contado de modos diferentes conforme o olhar de quem conta.', exemplos: [
          { texto: 'A nova praça foi entregue com grande festa. Os discursos duraram duas horas. Os bancos, que deveriam receber os visitantes, já nasceram quebrados.', tom: 'neutro', nota: 'O contraste entre a festa e os bancos quebrados revela uma visão crítica.' },
          { texto: 'A prefeitura entregou a praça reformada, com novos bancos e iluminação.', tom: 'neutro', nota: 'A mesma obra sob outro olhar: o foco está na entrega e nos equipamentos.' }
        ] }
      ],
      dica: 'Leia procurando o contraste entre o que é dito e a situação. Depois pergunte: quem escreve? O que quer que eu pense ou faça?',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Aula de português: encontro & diálogo', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é a intenção principal da frase?', texto: 'Que belo serviço público! Três horas de fila para tirar um documento.', opcoes: ['Criticar o atendimento por meio da ironia', 'Elogiar sinceramente a rapidez do serviço', 'Informar um dado científico', 'Ensinar como tirar documentos'], correta: 0, explicacao: 'O elogio (“que belo”) contrasta com a demora de três horas. A intenção é criticar com ironia.' },
        { tipo: 'choice', enunciado: 'Qual marca revela a crítica do autor?', texto: 'A nova praça foi entregue com grande festa. Os discursos duraram duas horas. Os bancos, que deveriam receber os visitantes, já nasceram quebrados.', opcoes: ['O contraste entre a festa e os bancos quebrados.', 'O uso de números e datas.', 'A presença de discursos.', 'A palavra “praça”.'], correta: 0, explicacao: 'O autor aproxima a solenidade de entrega e o defeito imediato dos bancos. Esse contraste produz a crítica.' },
        { tipo: 'judge', enunciado: 'Em “Que trânsito maravilhoso! Duas horas para três quarteirões”, a exclamação e a situação descrita ajudam a perceber a ironia.', texto: 'Que trânsito maravilhoso! Duas horas para três quarteirões.', correta: true, explicacao: 'O elogio é desmentido pela situação: duas horas para percorrer três quarteirões. O contraste é a pista da ironia.' },
        { tipo: 'choice', enunciado: 'Qual é o propósito principal de uma bula de remédio?', opcoes: ['Instruir o paciente sobre o uso seguro do medicamento', 'Convencer o leitor a comprar um carro', 'Divertir com uma história de ficção', 'Criticar o sistema de saúde'], correta: 0, explicacao: 'A bula é um texto instrucional: informa composição, dosagem, cuidados e efeitos. Seu propósito principal é orientar o uso seguro.' },
        { tipo: 'choice', enunciado: 'Qual frase usa a palavra “forno” em sentido conotativo?', opcoes: ['A cidade virou um forno hoje.', 'A temperatura chegou a 38 graus.', 'O forno da padaria foi consertado.', 'A cidade tem cinco bairros.'], correta: 0, explicacao: '“Virou um forno” é uma metáfora para o calor intenso. Nas demais, “forno” está no sentido literal ou as frases são apenas informativas.' }
      ]
    },
    {
      id: 'lei-5', titulo: 'Comparar textos e perceber a intenção', duracao: 6, nivel: 'Desafio',
      resumo: 'Comparar é identificar tema comum, teses diferentes, argumentos e propósitos. Um texto pode dialogar com outro para concordar, discordar ou brincar.',
      aprenda: [
        { titulo: 'Dois textos, dois olhares', texto: 'Quando dois textos tratam do mesmo tema, eles podem chegar a conclusões diferentes. **Comparar** é perceber o que têm em comum e o que os separa: tese, argumentos, tom, público e propósito. A **intertextualidade** acontece quando um texto dialoga com outro — cita, parodia, responde ou complementa.', exemplos: [
          { texto: 'Texto A: “As redes sociais podem ser aliadas da leitura. Grupos de leitores compartilham resenhas e organizam encontros.”', tom: 'neutro', nota: 'Olhar otimista: destaca o potencial das redes.' },
          { texto: 'Texto B: “Publicar a foto de um livro não transforma ninguém em leitor. A leitura exige tempo, e nenhuma curtida substitui páginas viradas.”', tom: 'neutro', nota: 'Olhar crítico: alerta que a aparência de leitura não é leitura.' }
        ] },
        { titulo: 'Perguntas para comparar', texto: 'Diante de dois textos, faça sempre as mesmas perguntas: **Qual é o tema comum? Qual é a tese de cada um? Que argumento cada um usa? A quem se dirigem? Que efeito querem produzir?** Assim você não mistura as opiniões dos autores.', exemplos: [
          { texto: 'Tema comum: redes sociais e leitura.', nota: 'Os dois falam do mesmo assunto.' },
          { texto: 'Tese de A: as redes podem ajudar a formar leitores.', nota: 'Argumento: grupos compartilham resenhas e encontros.' },
          { texto: 'Tese de B: a leitura exige prática, não só exposição nas redes.', nota: 'Argumento: a leitura pede tempo e atenção; curtidas não substituem páginas.' }
        ] }
      ],
      dica: 'Faça uma tabela mental com quatro colunas: tema, tese, argumento e propósito. Preencha uma linha para cada texto antes de concluir qualquer coisa.',
      fontes: ['Koch & Travaglia, A coerência textual', 'Antunes, Lutar com palavras: coesão e coerência', 'Marcuschi, Produção textual, análise de gêneros e compreensão'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é o tema comum aos dois textos?', texto: 'Texto A: As redes sociais podem ser aliadas da leitura. Grupos de leitores compartilham resenhas, trocam indicações e organizam encontros. Para quem tem pouco tempo, uma indicação certeira já é um convite a abrir um livro.\n\nTexto B: Publicar a foto de um livro não transforma ninguém em leitor. O gesto pode até incentivar, mas a leitura exige tempo e atenção, coisas que nenhuma curtida substitui. Sem páginas viradas, a literatura fica só na vitrine.', opcoes: ['A relação entre redes sociais e leitura', 'O preço dos livros no Brasil', 'A história da internet', 'O trabalho dos jornalistas'], correta: 0, explicacao: 'Os dois textos discutem como as redes sociais se relacionam com a leitura: um destaca o potencial, o outro faz uma ressalva.' },
        { tipo: 'choice', enunciado: 'Qual alternativa apresenta as teses dos textos A e B, respectivamente?', texto: 'Texto A: As redes sociais podem ser aliadas da leitura. Grupos de leitores compartilham resenhas, trocam indicações e organizam encontros. Para quem tem pouco tempo, uma indicação certeira já é um convite a abrir um livro.\n\nTexto B: Publicar a foto de um livro não transforma ninguém em leitor. O gesto pode até incentivar, mas a leitura exige tempo e atenção, coisas que nenhuma curtida substitui. Sem páginas viradas, a literatura fica só na vitrine.', opcoes: ['As redes podem ajudar a ler; curtidas não substituem a leitura.', 'As redes devem ser proibidas; os livros são caros.', 'Os livros são melhores que a internet; resenhas são inúteis.', 'Grupos de leitura substituem a escola; a literatura está morta.'], correta: 0, explicacao: 'O texto A vê as redes como possíveis aliadas; o B alerta que publicar livros não é o mesmo que ler. As outras alternativas exageram ou inventam ideias.' },
        { tipo: 'judge', enunciado: 'Os dois textos defendem exatamente a mesma opinião sobre as redes sociais.', texto: 'Texto A: As redes sociais podem ser aliadas da leitura. Grupos de leitores compartilham resenhas, trocam indicações e organizam encontros.\n\nTexto B: Publicar a foto de um livro não transforma ninguém em leitor. O gesto pode até incentivar, mas a leitura exige tempo e atenção, coisas que nenhuma curtida substitui.', correta: false, explicacao: 'Os textos não dizem a mesma coisa. A reconhece o incentivo possível; B chama a atenção para o limite desse incentivo. Eles discordam do peso das redes.' },
        { tipo: 'choice', enunciado: 'No texto B, a palavra “vitrine” foi usada em sentido:', texto: 'Sem páginas viradas, a literatura fica só na vitrine.', opcoes: ['conotativo, para dizer que o livro fica só na aparência', 'denotativo, pois descreve uma loja', 'científico, pois apresenta um dado', 'jurídico, pois cita uma lei'], correta: 0, explicacao: '“Vitrine” está no sentido figurado: o livro aparece, é exibido, mas não é lido. É uma metáfora crítica.' },
        { tipo: 'order', enunciado: 'Ordene um roteiro para comparar dois textos com segurança.', resposta: ['Identificar o tema comum', 'Resumir a tese de cada texto', 'Conferir os argumentos usados', 'Concluir em que concordam e em que divergem'], extras: ['Escolher o texto mais bonito'], explicacao: 'A comparação começa pelo tema, passa pelas teses e pelos argumentos e termina com uma conclusão sobre semelhanças e diferenças. Gostar mais de um texto é uma reação pessoal, não um critério de análise.' }
      ]
    }
  ]
});
