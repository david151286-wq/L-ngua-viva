LV.add({
  id: 'verbos', ordem: 2, icone: '🏃', cor: '#0F8B8D', corSuave: '#E6F7F7',
  titulo: 'Verbos em movimento', subtitulo: 'Tempo, modo e ação',
  descricao: 'Entenda como o verbo muda para mostrar quando, como e para quem a ação acontece.',
  aulas: [
    {
      id: 'verb-1', titulo: 'Verbo: o coração da frase', duracao: 5, nivel: 'Base',
      resumo: 'O verbo indica ação, estado ou fenômeno e varia em pessoa, número, tempo, modo e voz.',
      aprenda: [
        { titulo: 'O que o verbo faz', texto: 'O verbo é o centro organizador da oração. Ele pode indicar **ação** (“A menina estuda”), **estado** (“A menina está cansada”), **fenômeno** (“Choveu”) ou **processo** (“O dia amanheceu”). Também localiza o que ocorre no tempo e concorda com o sujeito.', exemplos: [
          { texto: 'Eu estudo. Tu estudas. Ela estuda. Nós estudamos.', nota: 'A forma muda conforme a pessoa.' },
          { texto: 'Você estuda. Vocês estudam. A gente estuda.', nota: '“Você” e “a gente” levam o verbo para a 3ª pessoa.' },
          { texto: 'A menina está cansada. Os meninos estão cansados.', nota: 'O verbo “estar” concorda em número.' }
        ] },
        { titulo: 'Conjugações e formas nominais', texto: 'Há três conjugações: **1ª** em -ar (falar), **2ª** em -er (beber) e **3ª** em -ir (partir). O verbo “pôr” e seus compostos pertencem à 2ª conjugação e são irregulares. Nas **formas nominais**, o verbo não expressa tempo sozinho: infinitivo (-r), gerúndio (-ndo) e particípio (-do).', exemplos: [
          { texto: 'Quero **estudar** mais.', nota: 'Infinitivo: nomeia a ação.' },
          { texto: 'Estou **estudando** agora.', nota: 'Gerúndio: ação em curso.' },
          { texto: 'Tenho **estudado** bastante.', nota: 'Particípio: forma tempos compostos.' }
        ] }
      ],
      dica: 'Para achar o verbo, pergunte: o que acontece? Como alguém está? O que se passa? Depois, veja como a palavra varia.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual palavra é verbo na frase “O dia amanheceu bonito”?', texto: 'O dia amanheceu bonito.', opcoes: ['amanheceu', 'dia', 'bonito', 'O'], correta: 0, explicacao: '“Amanheceu” indica um processo/fenômeno e é o verbo da oração.' },
        { tipo: 'judge', enunciado: '“Você” leva o verbo para a 3ª pessoa, como em “Você estuda”.', correta: true, explicacao: '“Você” é pronome de tratamento que pede verbo na 3ª pessoa. “A gente” também.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma que combina com “nós”.', antes: 'Nós', depois: 'a lição todos os dias.', opcoes: ['estudamos', 'estuda', 'estudam', 'estudar'], correta: 0, explicacao: '“Nós” pede a terminação -mos: estudamos.' },
        { tipo: 'choice', enunciado: 'Qual conjunto traz, respectivamente, infinitivo, gerúndio e particípio?', opcoes: ['cantar, cantando, cantado', 'canto, cantava, cantarei', 'cantar, canta, cantado', 'cantando, cantado, cantar'], correta: 0, explicacao: 'As terminações típicas são -r (infinitivo), -ndo (gerúndio) e -do (particípio).' }
      ]
    },
    {
      id: 'verb-2', titulo: 'Tempos do indicativo: a linha do tempo', duracao: 6, nivel: 'Essencial',
      resumo: 'Presente, pretérito perfeito, imperfeito, mais-que-perfeito, futuro do presente e futuro do pretérito: cada um coloca a ação em um ponto da linha do tempo.',
      aprenda: [
        { titulo: 'Passado, presente e futuro — com nuanças', texto: 'O **presente** indica fato atual ou hábito (“Estudo todo dia”). O **pretérito perfeito** indica ação concluída (“Estudei ontem”). O **pretérito imperfeito** indica hábito, descrição ou ação em andamento no passado (“Estudava à tarde quando era criança”). O **mais-que-perfeito** indica ação anterior a outra ação passada (“Quando cheguei, eles já tinham saído”).', exemplos: [
          { texto: 'Amanhã eu **estudarei** em casa.', nota: 'Futuro do presente: fato futuro.' },
          { texto: 'Se eu tivesse tempo, **estudaria** mais.', nota: 'Futuro do pretérito: hipótese.' },
          { texto: 'Você **poderia** me ajudar?', nota: 'Futuro do pretérito: pedido educado.' }
        ] },
        { titulo: 'Locuções que afinam o tempo', texto: 'Com os auxiliares **ter** e **haver**, o particípio forma tempos compostos. “Tenho estudado” mostra uma ação que se repete e chega até o presente. “Tinha estudado” indica ação anterior a outra no passado. “Terei estudado” aponta uma ação concluída antes de um momento futuro.', exemplos: [
          { texto: 'Tenho revisado o conteúdo todas as noites.', nota: 'Começou antes e continua até agora.' },
          { texto: 'Quando a prova começou, eu já tinha revisado tudo.', nota: 'A revisão terminou antes de a prova começar.' },
          { texto: 'Até dezembro, terei entregado o projeto.', nota: 'Conclusão prevista antes de um ponto no futuro.' }
        ] }
      ],
      dica: 'Não decore só a lista de nomes. Localize o momento da ação em relação a “agora” e em relação às outras ações da frase.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'choice', enunciado: 'Em “Quando cheguei, eles já tinham saído”, o que aconteceu primeiro?', texto: 'Quando cheguei, eles já tinham saído.', opcoes: ['Eles saíram.', 'Eu cheguei.', 'As duas ações foram ao mesmo tempo.', 'Nenhuma das duas aconteceu.'], correta: 0, explicacao: '“Tinham saído” é mais-que-perfeito composto: a saída foi anterior à chegada.' },
        { tipo: 'cloze', enunciado: 'Complete com o tempo que indica hábito repetido no passado.', antes: 'Quando eu era criança,', depois: 'à piscina todos os sábados.', opcoes: ['ia', 'fui', 'irei', 'iria'], correta: 0, explicacao: '“Ia” é pretérito imperfeito e mostra um hábito que se repetia no passado. “Fui” apresentaria o fato como concluído.' },
        { tipo: 'judge', enunciado: '“Você poderia me ajudar?” é um pedido educado, e “poderia” está no futuro do pretérito.', correta: true, explicacao: 'O futuro do pretérito é muito usado para hipóteses e pedidos polidos, suavizando a solicitação.' },
        { tipo: 'choice', enunciado: 'Qual frase indica uma ação que começou antes e continua até agora?', opcoes: ['Tenho estudado bastante para a prova.', 'Estudei bastante para a prova.', 'Estudarei bastante para a prova.', 'Estudava bastante para a prova.'], correta: 0, explicacao: '“Tenho estudado” (pretérito perfeito composto) mostra repetição/continuidade que chega ao presente.' }
      ]
    },
    {
      id: 'verb-3', titulo: 'Modos verbais: certeza, desejo e ordem', duracao: 6, nivel: 'Essencial',
      resumo: 'O indicativo apresenta fatos; o subjuntivo, desejos, dúvidas e hipóteses; o imperativo, ordens, pedidos e conselhos.',
      aprenda: [
        { titulo: 'Três modos, três atitudes', texto: 'O **indicativo** apresenta o fato como certo, real: “Você chegou”. O **subjuntivo** apresenta desejo, dúvida, hipótese ou possibilidade: “Espero que você chegue”. O **imperativo** expressa ordem, pedido ou conselho: “Chegue cedo”.', exemplos: [
          { texto: 'Ela estuda com dedicação.', nota: 'Indicativo: fato.' },
          { texto: 'Talvez ela estude com dedicação.', nota: 'Subjuntivo: possibilidade.' },
          { texto: 'Estude com dedicação.', nota: 'Imperativo: conselho/ordem.' }
        ] },
        { titulo: 'Subjuntivo em três tempos e imperativo', texto: 'No subjuntivo: **presente** (“que eu estude”), **pretérito imperfeito** (“se eu estudasse”) e **futuro** (“quando eu estudar”). Correlações frequentes: “Se estudasse, passaria” e “Quando estudar, passará”. No imperativo, use “Estude!” e “Não estude tanto!” para “você”.', exemplos: [
          { texto: 'Se eu tivesse mais tempo, viajaria pelo Brasil.', nota: 'Pretérito imperfeito do subjuntivo + futuro do pretérito.' },
          { texto: 'Quando você chegar, avise-me.', nota: 'Futuro do subjuntivo + presente.' },
          { texto: 'Feche a janela, por favor.', nota: 'Imperativo afirmativo para “você”.' }
        ] }
      ],
      dica: 'Se + pretérito imperfeito do subjuntivo pede futuro do pretérito na outra parte: “Se eu pudesse, viajaria”. Quando + futuro do subjuntivo pede futuro do presente: “Quando eu puder, viajarei”.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase expressa desejo ou possibilidade?', opcoes: ['Espero que a reunião seja tranquila.', 'A reunião foi tranquila.', 'A reunião será tranquila.', 'A reunião é tranquila.'], correta: 0, explicacao: '“Espero que... seja” traz um desejo e usa o subjuntivo (“seja”). As outras afirmam fatos.' },
        { tipo: 'cloze', enunciado: 'Complete: “Se eu ___ mais tempo, viajaria pelo Brasil.”', antes: 'Se eu', depois: 'mais tempo, viajaria pelo Brasil.', opcoes: ['tivesse', 'tenho', 'terei', 'tenha'], correta: 0, explicacao: 'A hipótese com “se” pede pretérito imperfeito do subjuntivo (“tivesse”), combinado com o futuro do pretérito (“viajaria”).' },
        { tipo: 'judge', enunciado: '“Quando você fizer a tarefa, avise-me.” A forma “fizer” está no futuro do subjuntivo.', correta: true, explicacao: '“Fizer” é futuro do subjuntivo de “fazer”. Ele aparece em orações temporais futuras como “quando”, “assim que” e “depois que”.' },
        { tipo: 'order', enunciado: 'Monte um pedido educado no imperativo.', resposta: ['Feche', 'a', 'janela,', 'por', 'favor.'], extras: ['fechar.'], explicacao: '“Feche” é imperativo para “você”. “Fechar” é infinitivo e não serve aqui.' }
      ]
    },
    {
      id: 'verb-4', titulo: 'Formas nominais e locuções verbais', duracao: 5, nivel: 'Essencial',
      resumo: 'Infinitivo, gerúndio e particípio participam das locuções verbais. Aprenda a evitar formas como “tinha chego”.',
      aprenda: [
        { titulo: 'Três formas, três funções', texto: 'O **infinitivo** (-r) nomeia a ação: “Estudar faz bem”. O **gerúndio** (-ndo) mostra ação em curso: “Estou estudando”. O **particípio** (-do) aparece em tempos compostos e na voz passiva: “Tenho estudado”; “A prova foi corrigida”.', exemplos: [
          { texto: 'Vou viajar nas férias.', nota: 'Locução verbal: “vou” (auxiliar) + “viajar” (principal).' },
          { texto: 'Estou lendo um bom livro.', nota: '“Estou lendo”: ação em curso.' },
          { texto: 'A encomenda foi entregue cedo.', nota: '“Entregue” é particípio irregular.' }
        ] },
        { titulo: 'Particípios que pedem atenção', texto: 'Muitos verbos têm particípio irregular: **aberto, coberto, dito, escrito, feito, posto, visto, vindo, pago, entregue, aceito, ganho**. Nesses casos, evite a forma regular no lugar da irregular: “tinha chegado” (e não “tinha chego”), “havia trazido” (e não “havia trago”).', exemplos: [
          { texto: 'Eu já tinha chegado quando a reunião começou.', nota: 'Particípio regular “chegado”.' },
          { texto: 'Eu já tinha chego quando a reunião começou.', tom: 'erro', nota: '“Chego” não é particípio. Use “chegado”.' },
          { texto: 'O portão já estava aberto.', nota: 'Particípio irregular de “abrir”.' }
        ] }
      ],
      dica: 'Depois de ter, haver ou ter/haver em tempos compostos, use o particípio. Na dúvida entre “chego” e “chegado”, fique com “chegado”.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase está na norma-padrão?', opcoes: ['Eu já tinha chegado quando a reunião começou.', 'Eu já tinha chego quando a reunião começou.', 'Eu já tinha chegava quando a reunião começou.', 'Eu já tinha chegar quando a reunião começou.'], correta: 0, explicacao: 'O tempo composto com “tinha” pede o particípio “chegado”. As outras formas não são particípios.' },
        { tipo: 'cloze', enunciado: 'Complete com o particípio adequado.', antes: 'Quando acordei, o portão já estava', depois: '.', opcoes: ['aberto', 'abrido', 'abrir', 'abrindo'], correta: 0, explicacao: '“Aberto” é o particípio de “abrir”. “Abrido” não existe na norma-padrão.' },
        { tipo: 'judge', enunciado: 'Em “Vou estudar mais tarde”, “vou estudar” é uma locução verbal.', correta: true, explicacao: '“Vou” é verbo auxiliar e “estudar” é o verbo principal no infinitivo. Juntos, formam uma locução verbal.' },
        { tipo: 'choice', enunciado: 'Em qual frase o gerúndio indica ação em curso?', opcoes: ['Estou revisando a lição.', 'Terminei a lição.', 'Vou revisar a lição.', 'Revisarei a lição.'], correta: 0, explicacao: '“Estou revisando” é locução verbal com gerúndio, mostrando a ação acontecendo naquele momento.' }
      ]
    },
    {
      id: 'verb-5', titulo: 'Irregulares de todos os dias', duracao: 6, nivel: 'Desafio',
      resumo: 'Ver, vir, ter, fazer, pôr e ser: formas que aparecem o tempo todo e tropeçam muita gente, sobretudo no futuro do subjuntivo.',
      aprenda: [
        { titulo: 'Ver e vir não são gêmeos', texto: '**Ver**: vejo, vi, via, verei, que eu veja. No futuro do subjuntivo: “se eu vir”, “quando eu vir”. **Vir**: venho, vim, vinha, virei, que eu venha. No futuro do subjuntivo: “se eu vier”, “quando eu vier”.', exemplos: [
          { texto: 'Eu **vi** o filme ontem.', nota: 'Ver, pretérito perfeito: eu vi.' },
          { texto: 'Eu **vim** de casa a pé.', nota: 'Vir, pretérito perfeito: eu vim.' },
          { texto: 'Quando eu **vir** o resultado, aviso você.', nota: 'Ver no futuro do subjuntivo: quando eu vir.' }
        ] },
        { titulo: 'Ter, fazer, pôr e ser', texto: '**Ter**: tenho, tive, tinha, terei, que eu tenha; futuro do subjuntivo **tiver**. **Fazer**: faço, fiz, fazia, farei, que eu faça; futuro do subjuntivo **fizer**. **Pôr**: ponho, pus, punha, porei, que eu ponha; futuro do subjuntivo **puser**. **Ser/ir**: sou/fui/era, serei, que eu seja; futuro do subjuntivo **for**.', exemplos: [
          { texto: 'Se eu **tiver** tempo, eu vou à feira.', nota: 'Futuro do subjuntivo de “ter”.' },
          { texto: 'Quando você **fizer** a tarefa, descanse.', nota: 'Futuro do subjuntivo de “fazer”.' },
          { texto: 'Se ela **puser** o casaco, não passa frio.', nota: 'Futuro do subjuntivo de “pôr”.' }
        ] }
      ],
      dica: 'Desconfie de “se eu ver”, “se eu pôr” e “quando ele faze”. No futuro do subjuntivo: se eu vir, se eu puser, quando ele fizer.',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Complete: “Se eu ___ o filme, conto o final para você.”', antes: 'Se eu', depois: 'o filme, conto o final para você.', opcoes: ['vir', 'ver', 'veja', 'via'], correta: 0, explicacao: '“Vir” é o futuro do subjuntivo de “ver”. A forma “ver” não é usada nessa construção na norma-padrão.' },
        { tipo: 'cloze', enunciado: 'Complete: “Quando você ___ a tarefa, descanse.”', antes: 'Quando você', depois: 'a tarefa, descanse.', opcoes: ['fizer', 'faz', 'fará', 'faça'], correta: 0, explicacao: '“Quando” + futuro do subjuntivo: “quando você fizer”.' },
        { tipo: 'judge', enunciado: '“Eu vim de Recife” usa o verbo VIR; “Eu vi o mar” usa o verbo VER.', correta: true, explicacao: '“Vim” é pretérito de “vir” (vem de); “vi” é pretérito de “ver” (enxergar).' },
        { tipo: 'choice', enunciado: 'Qual frase segue a norma-padrão?', opcoes: ['Se eu puser o casaco, não passo frio.', 'Se eu pôr o casaco, não passo frio.', 'Se eu ponha o casaco, não passo frio.', 'Se eu pondo o casaco, não passo frio.'], correta: 0, explicacao: 'O futuro do subjuntivo de “pôr” é “puser”. “Pôr” é infinitivo e “ponha” é presente do subjuntivo.' }
      ]
    }
  ]
});
