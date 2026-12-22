LV.add({
  id: 'ortografia', ordem: 4, icone: '🔤', cor: '#7B5CD6', corSuave: '#F2EEFF',
  titulo: 'Acentuação e ortografia', subtitulo: 'Acento no lugar certo',
  descricao: 'Regras de acentuação, mudanças do Acordo Ortográfico, porquês e palavras que confundem.',
  aulas: [
    {
      id: 'orto-1', titulo: 'Por que acentuamos?', duracao: 5, nivel: 'Base',
      resumo: 'O acento gráfico sinaliza a sílaba tônica, o timbre da vogal e, às vezes, ajuda a diferenciar palavras.',
      aprenda: [
        { titulo: 'A força da voz', texto: 'Toda palavra com duas ou mais sílabas tem uma **sílaba tônica**, pronunciada com mais força. Conforme a posição dela, a palavra é **oxítona** (última: ca-FÉ), **paroxítona** (penúltima: ca-DEI-ra) ou **proparoxítona** (antepenúltima: MÚ-si-ca). O acento gráfico não cria a tônica: ele apenas a sinaliza.', exemplos: [
          { texto: 'café', nota: 'Oxítona: a última sílaba é a tônica.' },
          { texto: 'janela', nota: 'Paroxítona: a penúltima sílaba é a tônica. Não leva acento.' },
          { texto: 'lâmpada', nota: 'Proparoxítona: a antepenúltima sílaba é a tônica. Todas levam acento.' }
        ] },
        { titulo: 'Acento que muda o som e o sentido', texto: 'O acento também diferencia palavras com a mesma escrita, e o timbre (aberto/fechado) de algumas vogais. Compare **sábia** (mulher sábia), **sabia** (verbo saber no passado) e **sabiá** (ave). **Pôde** é passado; **pode** é presente. **Pôr** é verbo; **por** é preposição.', exemplos: [
          { texto: 'Ela é uma pessoa sábia.', nota: 'Sábia: adjetivo feminino, tônica em “sá”.' },
          { texto: 'Ele sabia a resposta.', nota: 'Sabia: pretérito imperfeito de saber, tônica em “bi”.' },
          { texto: 'O sabiá cantou no quintal.', nota: 'Sabiá: ave, oxítona terminada em “a”.' }
        ] }
      ],
      dica: 'Fale a palavra devagar, sem exagerar na força, e observe qual sílaba se destaca. Classifique antes de decidir se há acento.',
      fontes: ['Cunha & Cintra, Nova Gramática do Português Contemporâneo', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual é a sílaba tônica de “lâmpada”?', texto: 'lâmpada', opcoes: ['lâm', 'pa', 'da', 'lâm-pa'], correta: 0, explicacao: 'A palavra é proparoxítona: LÂM-pa-da. A sílaba tônica é “lâm”.' },
        { tipo: 'judge', enunciado: '“Café” é uma palavra oxítona.', texto: 'café', correta: true, explicacao: 'A sílaba tônica é a última: ca-FÉ. Oxítonas terminadas em -a(s), -e(s), -o(s), -em, -ens são acentuadas.' },
        { tipo: 'choice', enunciado: 'Qual trio é formado só por proparoxítonas?', opcoes: ['música, médico, ônibus', 'janela, café, sofá', 'lápis, fácil, tênis', 'papel, hotel, avião'], correta: 0, explicacao: 'MÚ-si-ca, MÉ-di-co e Ô-ni-bus têm a tônica na antepenúltima sílaba. Todas as proparoxítonas são acentuadas.' },
        { tipo: 'cloze', enunciado: 'Complete com as formas corretas: “Ontem ele ___ do time, mas hoje não ___ mais.”', antes: 'Ontem ele', depois: 'do time, mas hoje não', opcoes: ['pôde / pode', 'pode / pôde', 'pôde / pôde', 'pode / pode'], correta: 0, explicacao: '“Ontem” pede o pretérito “pôde”; “hoje” pede o presente “pode”. O acento diferencial marca o passado.' }
      ]
    },
    {
      id: 'orto-2', titulo: 'Oxítonas, paroxítonas e proparoxítonas', duracao: 6, nivel: 'Essencial',
      resumo: 'Três caixas de regras resolvem a maioria dos acentos: proparoxítonas (todas), oxítonas (algumas terminações) e paroxítonas (o resto).',
      aprenda: [
        { titulo: 'Oxítonas e monossílabos', texto: 'Acentuam-se as **oxítonas** terminadas em **a(s), e(s), o(s), em, ens**: café, Paraná, você, também, parabéns. Também são acentuados os ditongos abertos éi, éu, ói: herói, chapéu, anéis. Não se acentuam as oxítonas terminadas em i(s), u(s), um, uns: aqui, caju, urubu. Os **monossílabos tônicos** terminados em a(s), e(s), o(s) levam acento: pá, pé, pó, mês, só.', exemplos: [
          { texto: 'O armazém fechou.', nota: 'Oxítona terminada em “em”.' },
          { texto: 'Ele estuda aqui.', nota: 'Oxítona terminada em “i”: sem acento.' },
          { texto: 'Ela tem razão.', nota: '“Tem” monossílabo átono; “razão” oxítona terminada em “ão”.' }
        ] },
        { titulo: 'Paroxítonas e proparoxítonas', texto: 'As **paroxítonas** são acentuadas quando **não** terminam em a(s), e(s), o(s), em, ens. Recebem acento as terminadas em i(s) (lápis), u(s) (vírus), l (fácil), n (hífen), r (caráter), x (tórax), ps (bíceps), ã(s) (ímã), ão(s) (órgão), um (fórum) e ditongo (história, série). Já as **proparoxítonas** são todas acentuadas: música, lâmpada, médico, ônibus.', exemplos: [
          { texto: 'O jovem chegou.', nota: 'Paroxítona terminada em “em”: sem acento. O mesmo vale para “homem”, “item” e “viagem”.' },
          { texto: 'O fórum começou.', nota: 'Paroxítona terminada em “um”: com acento.' },
          { texto: 'O trânsito parou.', nota: 'Proparoxítona: sempre acentuada.' }
        ] }
      ],
      dica: 'Se a palavra é proparoxítona, acento nela. Se é paroxítona e termina em a, e, o, em (e plurais), não acentue. Se é oxítona, acentue só nas terminações da lista.',
      fontes: ['Bechara, Moderna Gramática Portuguesa', 'Acordo Ortográfico da Língua Portuguesa (1990)'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual palavra é acentuada porque é oxítona terminada em “em”?', opcoes: ['armazém', 'jovem', 'homem', 'viagem'], correta: 0, explicacao: '“Armazém” é oxítona terminada em “em”. “Jovem”, “homem” e “viagem” são paroxítonas terminadas em “em” e não recebem acento.' },
        { tipo: 'cloze', enunciado: 'Complete corretamente: “Ele é um ___ esforçado.”', antes: 'Ele é um', depois: 'esforçado.', opcoes: ['jovem', 'jóvem', 'jovém', 'jovên'], correta: 0, explicacao: '“Jovem” é paroxítona terminada em “em”; pela regra, não leva acento.' },
        { tipo: 'judge', enunciado: '“Fórum” é acentuada porque é uma paroxítona terminada em “um”.', texto: 'fórum', correta: true, explicacao: 'Paroxítonas terminadas em “um” recebem acento: fórum, álbum, vírus (terminado em “us”).' },
        { tipo: 'choice', enunciado: 'Qual dupla tem as duas palavras corretamente acentuadas?', opcoes: ['música, lápis', 'muzica, lapis', 'música, lapis', 'muzica, lápis'], correta: 0, explicacao: '“Música” é proparoxítona e “lápis” é paroxítona terminada em “is”.' }
      ]
    },
    {
      id: 'orto-3', titulo: 'Hiatos, ditongos e o Acordo', duracao: 6, nivel: 'Essencial',
      resumo: 'Hiato é vogal em sílaba separada. Ditongo aberto é vogal + semivogal na mesma sílaba. O Acordo Ortográfico simplificou vários acentos.',
      aprenda: [
        { titulo: 'Hiato e ditongo aberto', texto: 'Em **sa-í-da**, o i está sozinho em uma sílaba: é **hiato**. Acentuam-se o i e o u tônicos em hiato, sozinhos ou com s: saída, baú, país, Itaú, viúva. Não se acentuam quando seguidos de nh (rainha, moinho) ou quando formam ditongo com a vogal anterior (juiz, cair). Ditongos abertos éi, éu, ói são acentuados em oxítonas (herói, chapéu, anéis), mas não em paroxítonas (ideia, assembleia, jiboia, heroico).', exemplos: [
          { texto: 'A saída é por ali.', nota: 'Hiato: sa-í-da. Acento no i tônico.' },
          { texto: 'A rainha chegou.', nota: 'O i está antes de nh: sem acento.' },
          { texto: 'A ideia é boa.', nota: 'Ditongo aberto em paroxítona: sem acento desde o Acordo.' }
        ] },
        { titulo: 'O que o Acordo mudou (e o que ficou)', texto: 'O Acordo Ortográfico de 1990 entrou em vigor no Brasil em 2009. Ele **eliminou o trema** (linguiça, frequente, tranquilo, aguentar), tirou o acento de paroxítonas com ditongos abertos (ideia, jiboia) e de hiatos depois de ditongo (feiura, baiuca), e removeu acentos diferenciais como em “para” (verbo), “pelo” (substantivo) e “polo”. Continuam **pôde/pode**, **pôr/por**, **têm/tem**, **vêm/vem**, **dê/lê/vê**.', exemplos: [
          { texto: 'Ele não pôde ir, mas hoje pode.', nota: 'Acento diferencial mantido: passado x presente.' },
          { texto: 'Eles têm razão; ele tem pressa.', nota: '“Têm” e “vêm” continuam acentuadas no plural.' },
          { texto: 'Comemos linguiça e feijão.', nota: 'Sem trema em “linguiça”; “feijão” é oxítona terminada em “ão”.' }
        ] }
      ],
      dica: 'Na dúvida, consulte o dicionário. O Acordo tem exceções e o uso varia em algumas palavras. Para provas e textos formais, siga a grafia atual.',
      fontes: ['Acordo Ortográfico da Língua Portuguesa (1990)', 'Bechara, Moderna Gramática Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual palavra deve receber acento gráfico?', opcoes: ['saída', 'rainha', 'juiz', 'feiura'], correta: 0, explicacao: '“Saída” tem i tônico em hiato, sozinho na sílaba: sa-í-da. “Rainha” tem “i” antes de nh; “juiz” e “feiura” não recebem acento conforme o Acordo.' },
        { tipo: 'choice', enunciado: 'Qual palavra está escrita conforme a grafia atual?', opcoes: ['ideia', 'idéia', 'idêia', 'ideía'], correta: 0, explicacao: '“Ideia” é paroxítona com ditongo aberto “ei”. Desde o Acordo, não recebe mais acento.' },
        { tipo: 'judge', enunciado: 'A palavra “linguiça” não leva mais trema.', texto: 'linguiça', correta: true, explicacao: 'O trema foi eliminado. O “u” continua sendo pronunciado em “linguiça”, mas não recebe mais o sinal.' },
        { tipo: 'choice', enunciado: 'Em qual frase o acento está correto?', opcoes: ['Ele não pôde ir ontem, mas hoje pode.', 'Ele não pôde ir ontem, mas hoje pôde.', 'Ele não pode ir ontem, mas hoje pode.', 'Ele não podê ir ontem, mas hoje pode.'], correta: 0, explicacao: '“Ontem” pede “pôde” (passado). “Hoje” pede “pode” (presente). O acento diferencial continua.' }
      ]
    },
    {
      id: 'orto-4', titulo: 'Porquês, mas, mais, há e a', duracao: 5, nivel: 'Essencial',
      resumo: 'Quatro porquês, “mas” x “mais”, “há” x “a”: palavras pequenas que mudam tudo.',
      aprenda: [
        { titulo: 'Os quatro porquês', texto: '**Porque** é conjunção: introduz resposta, causa ou explicação (“Estudei porque quis”). **Por que** aparece em perguntas (“Por que você estuda?”) e equivale a “por qual motivo” (“O motivo por que luto”). **Por quê** aparece no fim da frase ou antes de pausa (“Você estuda por quê?”). **Porquê** é substantivo, com artigo: “O porquê da pressa”.', exemplos: [
          { texto: 'Por que você acordou cedo?', nota: 'Pergunta: por qual motivo.' },
          { texto: 'Acordei cedo porque quero estudar.', nota: 'Resposta/causa.' },
          { texto: 'Não entendi o porquê da pressa.', nota: 'Substantivo: o motivo.' }
        ] },
        { titulo: 'Mas, mais, há e a', texto: '**Mas** indica oposição (“Estudei, mas fiquei nervoso”). **Mais** indica quantidade/intensidade, oposto de menos (“Quero mais tempo”); **más** é plural de má. **Há** indica existência (“Há livros aqui”) ou tempo decorrido (“Moro aqui há dois anos”). **A** pode ser artigo, preposição ou marcar distância/futuro (“Daqui a duas horas”). “Ah!” é interjeição.', exemplos: [
          { texto: 'Estudei muito, mas ainda tenho dúvidas.', nota: 'Oposição.' },
          { texto: 'Moro aqui há cinco anos.', nota: 'Tempo decorrido: faz cinco anos.' },
          { texto: 'Daqui a duas horas começa a prova.', nota: 'Tempo futuro / distância.' }
        ] }
      ],
      dica: 'Para os porquês: pergunta = por que (separado); resposta = porque (junto); fim de frase = por quê (com acento); nome com artigo = porquê (junto e com acento).',
      fontes: ['Cegalla, Novíssima Gramática da Língua Portuguesa', 'Neves, Guia de uso do português'],
      passos: [
        { tipo: 'cloze', enunciado: 'Complete a pergunta.', antes: '', depois: 'você quer aprender português?', opcoes: ['Por que', 'Porque', 'Por quê', 'Porquê'], correta: 0, explicacao: 'No início de uma pergunta, separa-se: “Por que...?” = por qual motivo.' },
        { tipo: 'cloze', enunciado: 'Complete a resposta.', antes: 'Estudo', depois: 'quero passar no concurso.', opcoes: ['porque', 'por que', 'por quê', 'porquê'], correta: 0, explicacao: 'Introduzindo causa/explicação, usa-se “porque” junto e sem acento.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Moro aqui há cinco anos.', 'Moro aqui a cinco anos.', 'Moro aqui há cinco anos atrás.', 'Moro aqui à cinco anos.'], correta: 0, explicacao: '“Há” marca tempo decorrido e não se combina com “atrás” nessa construção. “A” marca futuro/distância.' },
        { tipo: 'judge', enunciado: 'Em “Quero mais tempo, mas tenho pouco”, “mais” indica quantidade e “mas” indica oposição.', texto: 'Quero mais tempo, mas tenho pouco.', correta: true, explicacao: '“Mais” é o oposto de menos (quantidade). “Mas” liga ideias contrárias: querer tempo x ter pouco.' }
      ]
    },
    {
      id: 'orto-5', titulo: 'Hífen e escritas que confundem', duracao: 6, nivel: 'Desafio',
      resumo: 'Os casos de hífen que mais aparecem e pares como “senão/se não”, “tampouco/tão pouco” e “acerca de/há cerca de”.',
      aprenda: [
        { titulo: 'Hífen: os casos que mais aparecem', texto: 'Usa-se hífen com os prefixos **ex-, vice-, além-, aquém-, recém-, sem-, pós-, pré-, pró-** (ex-presidente, vice-campeã, recém-casado, sem-teto, pós-graduação, pré-escola). Também quando o segundo elemento começa com **h** (anti-higiênico, super-homem) ou quando o prefixo termina com a mesma letra que inicia o segundo (micro-ondas, anti-inflamatório, contra-ataque). Em **bem-vindo, bem-estar, mal-estar** há hífen. Não há em coautor, coedição, reabrir, reencontrar, autoestima, antiaéreo.', exemplos: [
          { texto: 'O ex-presidente chegou ontem.', nota: '“Ex-” sempre com hífen.' },
          { texto: 'Preciso de um micro-ondas.', nota: '“Micro” + “ondas”: vogais iguais.' },
          { texto: 'Ela pratica cooperativismo e coautoria.', nota: 'Sem hífen em “coautoria”.' }
        ] },
        { titulo: 'Pares que mudam de sentido', texto: '**Senão** = do contrário, a não ser, mas (“Estude, senão você se arrepende”). **Se não** = se + não (“Se não chover, vamos à praia”). **Tampouco** = também não (“Ele não veio e eu tampouco”). **Tão pouco** = intensidade/quantidade (“Estudou tão pouco que ficou nervoso”). **Acerca de** = sobre (“Conversamos acerca do projeto”). **Há cerca de** = faz aproximadamente (“Há cerca de duas semanas”).', exemplos: [
          { texto: 'Estude agora, senão você pode se arrepender.', nota: 'Do contrário.' },
          { texto: 'Se não estudar, você pode se arrepender.', nota: 'Condição negativa: se + não.' },
          { texto: 'Conversamos acerca da segurança da escola.', nota: 'Sobre a segurança.' }
        ] }
      ],
      dica: 'Hífen tem exceções e o uso varia em alguns compostos. Na dúvida, consulte o dicionário. Já “senão/se não” e “tampouco/tão pouco” mudam de sentido: leia a frase inteira.',
      fontes: ['Acordo Ortográfico da Língua Portuguesa (1990)', 'Cegalla, Novíssima Gramática da Língua Portuguesa'],
      passos: [
        { tipo: 'choice', enunciado: 'Qual frase usa o hífen corretamente?', opcoes: ['O ex-presidente chegou ontem.', 'O exp-Presidente chegou ontem.', 'O ex presidente chegou ontem.', 'O exp Presidente chegou ontem.'], correta: 0, explicacao: 'O prefixo “ex-” é escrito com hífen: ex-presidente. As demais formas estão incorretas.' },
        { tipo: 'cloze', enunciado: 'Complete com a forma que significa “do contrário”.', antes: 'Estude agora,', depois: 'você pode se arrepender.', opcoes: ['senão', 'se não', 'se não,', 'senão,'], correta: 0, explicacao: '“Senão” junto equivale a “do contrário”. “Se não” seria uma condição negativa.' },
        { tipo: 'judge', enunciado: 'Em “Estudou tão pouco que não aprendeu”, “tão pouco” indica intensidade/quantidade.', texto: 'Estudou tão pouco que não aprendeu.', correta: true, explicacao: 'Aqui “tão” intensifica “pouco”, que indica quantidade de estudo. “Tampouco” significaria “também não”.' },
        { tipo: 'choice', enunciado: 'Qual frase está correta?', opcoes: ['Conversamos acerca da segurança da escola.', 'Conversamos a cerca da segurança da escola.', 'Conversamos há cerca de segurança da escola.', 'Conversamos acerca a segurança da escola.'], correta: 0, explicacao: '“Acerca de” significa “sobre”: acerca da segurança = sobre a segurança. “A cerca” é o objeto; “há cerca de” indica tempo aproximado.' }
      ]
    }
  ]
});
