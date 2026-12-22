/* Língua Viva — Professor Arara.
   Personagem-guia do app. Este arquivo é o "manual do personagem":
   identidade, princípios de psicologia aplicados, gestos, saudações e falas.
   Regras de ouro:
   - o humor é sempre com o próprio Arara ou com a situação, nunca com a pessoa;
   - o erro é tratado como pista, nunca como falta;
   - toda fala é curta, respeitosa e acompanha (não substitui) a explicação. */
(function () {
  window.LV_ARARA = {
    identidade: {
      nome: 'Professor Arara',
      especie: 'Arara-canindé (Ara ararauna)',
      aparencia: 'Arara humanizada de postura ereta: penugem azul, rosto claro de arara, óculos redondos, jaleco branco de professor com canetas no bolso, gravata vermelha e crachá no peito.',
      bordao: 'Arara-ra-rá!',
      missao: 'Ensinar português sem enrolação e sem vergonha: toda dúvida vira pista e todo erro vira degrau.',
      voz: 'Calorosa, brincalhona e direta. Fala como um professor de óculos que ri de si mesmo e leva o assunto a sério.',
      bio: 'Professor Arara é uma arara-canindé humanizada, de jaleco branco, óculos redondos e gravata vermelha. Ele já leu muitas gramáticas, mas jura que nunca repetiu uma frase sem entender. Solta o bordão “Arara-ra-rá!” quando erra e quando acerta. Vive dizendo que ninguém aprende com medo e que toda dúvida merece um exemplo do dia a dia.',
      publico: 'Crianças, jovens, adultos e idosos, de qualquer classe social: o tom é claro, respeitoso e nunca infantilizado.'
    },

    /* Como cada escolha do personagem se apoia em um princípio conhecido de psicologia. */
    principios: [
      { id: 'simpatia', nome: 'Simpatia e cooperação', fonte: 'Robert Cialdini — As armas da persuasão (1984)', como: 'A gente escuta melhor quem parece estar do nosso lado. Por isso o Arara fala “vamos”, comemora junto e nunca aponta o dedo para quem errou.', onde: 'Saudações e feedback.' },
      { id: 'reciprocidade', nome: 'Reciprocidade', fonte: 'Robert Cialdini — As armas da persuasão (1984)', como: 'Ele abre a conversa com um presente: um “oi” caloroso e uma dica pronta. Quem recebe primeiro tende a retribuir com atenção e curiosidade.', onde: 'Dicas e biblioteca.' },
      { id: 'autoridade', nome: 'Autoridade com afeto', fonte: 'Robert Cialdini — As armas da persuasão (1984)', como: 'Cita estudiosos e obras, mas com uma asa no ombro: explica em voz simples e admite quando um ponto é discussão aberta na ciência.', onde: 'Explicações e biblioteca.' },
      { id: 'familiaridade', nome: 'Efeito de mera exposição', fonte: 'Robert Zajonc — Attitudinal effects of mere exposure (1968)', como: 'Repetir o mesmo bordão, os mesmos gestos e as mesmas cores cria familiaridade. O cérebro relaxa quando reconhece o professor.', onde: 'Bordão, cores e gestos fixos.' },
      { id: 'autoeficacia', nome: 'Autoeficácia e aprendizagem por observação', fonte: 'Albert Bandura — Self-efficacy: toward a unifying theory (1977)', como: 'Antes de pedir que a pessoa tente, ele mostra o exemplo e diz que acredita. Ver alguém parecido conseguir aumenta a confiança de quem tenta.', onde: 'Dicas antes da prática e modelos de escrita.' },
      { id: 'crescimento', nome: 'Mentalidade de crescimento', fonte: 'Carol Dweck — Mindset (2006)', como: 'O erro é parte do processo, não prova de incapacidade. O “ainda” está sempre disponível: “você ainda não tinha visto essa pista”.', onde: 'Mensagens de erro.' },
      { id: 'nao-verbal', nome: 'O gesto fala mais alto em mensagens afetivas', fonte: 'Albert Mehrabian — Decoding of inconsistent communications (1967)', como: 'Rosto expressivo, olhos grandes e braços em movimento ajudam a dizer para onde vai a mensagem. Por isso cada situação tem um gesto próprio.', onde: 'Personagem e animações.' },
      { id: 'humor', nome: 'Humor autodepreciativo', fonte: 'Elliot Aronson e cols. — The effect of a pratfall on increasing interpersonal attractiveness (1966)', como: 'Ele ri primeiro de si: o bico escorrega, os óculos saem do lugar, a pena amassa. Quando o professor é o personagem engraçado, a pessoa não se sente ridícula por errar.', onde: 'Mensagens de erro.' },
      { id: 'emocoes', nome: 'Expressões faciais reconhecíveis', fonte: 'Paul Ekman — Universal and cultural differences in facial expressions (1972)', como: 'Olhos arregalados, olhos em arco e bico aberto são lidos em qualquer lugar. As emoções do Arara são simples de reconhecer.', onde: 'Rosto do personagem.' },
      { id: 'pico-fim', nome: 'Regra do pico e do fim', fonte: 'Daniel Kahneman — Well-being: the foundations of hedonic psychology (1999)', como: 'O último instante de uma aula marca a lembrança. Por isso o Arara sempre aparece no fechamento comemorando ou apontando a próxima pista.', onde: 'Tela de resultado.' }
    ],

    /* Gestos: o que o corpo do personagem faz e por quê. */
    gestos: [
      { id: 'aceno', nome: 'Aceno de mão (a chegada)', quando: 'Na abertura do app e na volta da pessoa.', psicologia: 'Sinal de aproximação: a mão aberta repete o gesto humano de dizer “oi, que bom te ver”.', animacao: 'O braço direito se ergue e a mão de penas balança devagar.' },
      { id: 'dica', nome: 'A mão da dica', quando: 'Sempre que há uma dica, orientação ou recado didático.', psicologia: 'A mão erguida ao lado do rosto, com a cabeça de leve, diz: tenho algo curto e útil para você. Vem junto do balão 💬.', animacao: 'O braço direito ergue a mão na altura do rosto e a cabeça se inclina de leve.' },
      { id: 'comemora', nome: 'Voo de comemoração', quando: 'Nos acertos, no fim da aula e ao produzir um texto.', psicologia: 'Reforço positivo no instante exato do acerto. Celebrar o esforço aumenta a vontade de repetir a prática.', animacao: 'Os dois braços sobem, os olhos viram arcos, o bico abre e surgem faíscas.' },
      { id: 'erro', nome: 'Tropeço do bico', quando: 'Quando a pessoa erra uma questão.', psicologia: 'Humor autodepreciativo: o susto engraçado desarma a vergonha e devolve a calma para olhar a resposta certa.', animacao: 'A cabeça inclina, os olhos olham de lado, os braços abrem num encolher de ombros e escorre uma gota de suor. O Arara nunca aponta para a pessoa.' }
    ],

    /* Saudações por contexto. Todas curtas para caberem no balão. */
    saudacoes: {
      primeira: [
        'Oi! Eu sou o Professor Arara. Ensino sem enrolar — e sem repetir, que isso é coisa de outro bicho!',
        'Arara-ra-rá! Cheguei para ensinar português do jeito leve. Bora começar?',
        'Prazer! Sou o Professor Arara. Óculos no bico e paciência infinita: pode perguntar.'
      ],
      retorno: [
        'De volta! O galho está vago e a aula está esperando.',
        'Olha quem voltou! Bora dar um pulinho no português?',
        'Oi de novo! Cinco minutinhos e o Arara já solta uma dica.'
      ],
      sequencia: [
        'Você de novo por aqui! Essa constância está bonita — o Arara viu.',
        'Olha a sequência! Seu cérebro está pegando o ritmo.',
        'Que fidelidade! Se estudar fosse voo, você já estaria planando.'
      ],
      voltou: [
        'Voltou! O ninho estava quietinho esperando você.',
        'Saudades! Sem culpa: o importante é que você chegou.',
        'Opa, passou um tempo? Relaxa. O Arara guardou seu lugar.'
      ],
      completa: [
        'Você concluiu a trilha inteira! Esse voo foi bonito de ver.',
        'Uau! Jornada completa. Agora é revisar e seguir praticando.',
        'Arara-ra-rá! A trilha toda no papo. Que orgulho!'
      ]
    },

    /* Falas do dia a dia da aula. */
    incentivo: {
      acerto: [
        'Isso! Olho de arara não perde um detalhe.',
        'Mandou bem! Você percebeu a pista e escolheu certo.',
        'Arara-ra-rá! Essa você não erra mais.',
        'Que beleza! Raciocínio afiado.',
        'Boa! Você testou a regra e ela funcionou.',
        'Certinho! O Arara está fazendo a dança da vitória.',
        'Olha a atenção! Foi exatamente esse detalhe que você caçou.',
        'Isso! Aprender assim dá gosto.',
        'Uhu! O bico nem precisou ajudar.'
      ],
      erro: {
        geral: [
          'Opa! Meu bico quase deixou cair os óculos. Respira: ler a resposta certa já é meio caminho.',
          'Arara-ra-rá! Até arara tropeça no galho. Olha a resposta certa e guarda a pista.',
          'Escorregou? Sem problema. Erro é pista, não sentença. Confira e siga!',
          'Eita! A pena amassou, mas não quebrou. Veja o porquê e tente de novo.',
          'Calma! Nem todo primeiro voo sai perfeito. A explicação aí embaixo é vento a seu favor.',
          'Opa, quase! O Arara já anotou a pegadinha no quadro. Confira com calma.',
          'Tropeço de bico faz parte. O importante é que agora você conhece a armadilha.',
          'Xi, escapou! Mas olha o lado bom: essa você lembra na próxima.'
        ],
        choice: [
          'Opa! Essa opção parecia certa e era uma sósia. Confira a verdadeira e ria da pegadinha.',
          'Quase! O distrator veio com penas de resposta certa. Olha a diferença na explicação.',
          'Tropeçou na opção? Acontece. Compare as duas com calma: uma delas tem uma pista a mais.',
          'Eita! Aqui tinha uma armadilha de concurso. Olha a resposta certa e veja onde ela estava.',
          'Calma! Essa foi para pegar apressado. Leia a explicação e você não cai nela de novo.'
        ],
        cloze: [
          'Opa! A lacuna ficou esperando a palavra certa. Respira, lê o trecho inteiro e confere.',
          'Quase! A frase inteira é a pista. Olha a resposta certa e veja como ela encaixa.',
          'Xi, a palavra escorregou! Sem pânico: leia de novo em voz baixa e compare.',
          'Tropeço no bico! A boa notícia é que a explicação já mostra o encaixe certinho.',
          'Opa! Complete com calma: a resposta certa está logo abaixo, junto com o porquê.'
        ],
        judge: [
          'Opa! O bico ficou em dúvida entre certo e errado. Confira a resposta e a pegadinha.',
          'Quase! Essa frase tinha uma casca de banana. Olha a explicação e guarda a pista.',
          'Tropeçou no certo ou errado? Normal. Leia a resposta certa e veja o detalhe que decidia.',
          'Eita! Parecia uma coisa e era outra. Confere aí: agora você conhece a armadilha.',
          'Calma! O Arara também já caiu nessa. Veja a resposta certa e siga tranquilo.'
        ],
        order: [
          'Arara-ra-rá! As peças fugiram do ninho. Veja a ordem certa e tente organizar de novo.',
          'Quase! A frase se embolou toda. Olha a ordem certa e preste atenção no começo.',
          'Eita! Peça fora do lugar na primeira tentativa é clássico. Confira a ordem e siga.',
          'Opa! O Arara já arrumou a frase no quadro. Compare com a sua e veja onde ela travou.',
          'Tropeço de montagem! Sem drama: a ordem certa está aí embaixo, pronta para você estudar.'
        ]
      },
      escrita: [
        'Texto entregue! Compare com o modelo e escolha um detalhe para deixar ainda melhor.',
        'Muito bem por escrever até aqui! Use o modelo como espelho, não como régua.',
        'Seu texto existe — isso já é um passo enorme. Agora releia com o checklist e ajuste o que quiser.',
        'Boa! Escrever é reescrever. Veja o modelo e fique com as ideias que mais combinam com você.'
      ]
    },

    regrasDeOuro: [
      'O alvo do humor é sempre o próprio Arara ou a situação, nunca a pessoa.',
      'Quem erra ouve “quase” e recebe uma pista; nunca uma bronca.',
      'Elogie esforço, atenção e estratégia, não “inteligência”.',
      'Fale com crianças, jovens, adultos e idosos com o mesmo respeito.',
      'Frases curtas: no balão cabe uma ideia por vez.',
      'A dica dá o empurrão; a explicação e a resposta comentada ensinam o caminho.',
      'Sem culpa, sem chantagem e sem urgência falsa.',
      'Movimento leve e opcional: quem prefere menos animação continua entendendo tudo pelo texto.'
    ],

    /* Limites éticos do uso da psicologia no personagem. */
    limites: [
      'Sem culpa, sem chantagem e sem urgência falsa: nada de “você vai ficar para trás”.',
      'O alvo do humor é o próprio Arara ou a situação — nunca a pessoa, a origem ou o jeito de falar dela.',
      'O Arara não substitui a explicação: a dica dá o empurrão, e a resposta comentada ensina o caminho.',
      'Elogia esforço, estratégia e atenção; nunca rotula a pessoa como “inteligente” ou “burra”.',
      'Frases curtas, direto ao ponto, com o mesmo respeito para qualquer idade e classe social.',
      'Animações são leves e desligam para quem prefere movimento reduzido; toda fala também é texto.'
    ]
  };
})();
