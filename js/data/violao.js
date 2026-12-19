// Curso de violão do zero ao avançado (conteúdo original).
// Acordes: f = casas da 6ª corda (Mi grave) até a 1ª (Mi aguda), x = não tocar; d = dedos (1 indicador … 4 mínimo).
// Para casas acima de 9, separe com hífen: '3-x-3-4-3-x'. barre = casa da pestana; n = nome exibido.
// Passos das aulas: text, chords, strum (batida), pick (dedilhado), tab, tuner, practice, quiz (a 1ª opção é a certa).
window.CHORDS = {
  C: { f: 'x32010', d: '032010' }, D: { f: 'xx0232', d: '000132' }, E: { f: '022100', d: '023100' }, G: { f: '320003', d: '210003' },
  A: { f: 'x02220', d: '001230' }, Em: { f: '022000', d: '023000' }, Am: { f: 'x02210', d: '002310' }, Dm: { f: 'xx0231', d: '000231' },
  E7: { f: '020100', d: '020100' }, A7: { f: 'x02020', d: '002030' }, D7: { f: 'xx0212', d: '000213' }, B7: { f: 'x21202', d: '021304' },
  G7: { f: '320001', d: '320001' }, C7: { f: 'x32310', d: '032410' },
  F: { f: '133211', d: '134211', barre: 1 }, Fmaj7: { f: 'xx3210', d: '003210', n: 'F7M' }, Bm: { f: 'x24432', d: '013421', barre: 2, barreFrom: 5 },
  Bb: { f: 'x13331', d: '012341', barre: 1, barreFrom: 5 }, B: { f: 'x24442', d: '012341', barre: 2, barreFrom: 5 },
  'F#m': { f: '244222', d: '134111', barre: 2 }, Gm: { f: '355333', d: '134111', barre: 3 }, Cm: { f: 'x35543', d: '013421', barre: 3, barreFrom: 5 },
  'C#m': { f: 'x46654', d: '013421', barre: 4, barreFrom: 5 }, 'G#m': { f: '466444', d: '134111', barre: 4 },
  Am7: { f: 'x02010', d: '002010' }, Dm7: { f: 'xx0211', d: '000211' }, Em7: { f: '022030', d: '012030' }, Bm7: { f: 'x20202', d: '020304' },
  Cmaj7: { f: 'x32000', d: '032000', n: 'C7M' }, Gmaj7: { f: '320002', d: '320001', n: 'G7M' }, Dmaj7: { f: 'xx0222', d: '000111', n: 'D7M' }, Amaj7: { f: 'x02120', d: '002130', n: 'A7M' },
  'F#m7': { f: '242222', d: '131111', barre: 2 },
  Asus2: { f: 'x02200', d: '001200' }, Asus4: { f: 'x02230', d: '001230' }, Dsus2: { f: 'xx0230', d: '000130' }, Dsus4: { f: 'xx0233', d: '000134' }, Cadd9: { f: 'x32030', d: '021030', n: 'C(9)' },
  E5: { f: '022xxx', d: '012000' }, A5: { f: 'x022xx', d: '001200' }, G5: { f: '355xxx', d: '134000' }, C5: { f: 'x355xx', d: '013400' }, D5: { f: 'x-5-7-7-x-x', d: '013400' }, F5: { f: '133xxx', d: '134000' },
  // Bossa nova (formas de 4 vozes com baixo alternado)
  Dm7b: { f: 'x-5-7-5-6-x', d: 'x13120', n: 'Dm7', alt: 6, altFret: 5 }, G7b: { f: '3-x-3-4-3-x', d: '2x341x', n: 'G7', alt: 5, altFret: 5 },
  Cmaj7b: { f: 'x-3-5-4-5-x', d: 'x1324x', n: 'C7M', alt: 6, altFret: 3 }, A7b: { f: '5-x-5-6-5-x', d: '2x341x', n: 'A7', alt: 5, altFret: 7 },
  Am7b: { f: 'x-0-5-5-5-x', d: '001110', n: 'Am7', alt: 6, altFret: 0 }
};

(function () {
  const T = (title, html) => ({ t: 'text', title, html });
  const C = (chords, title, html) => ({ t: 'chords', chords, title, html });
  const Q = (q, opts, why, extra) => ({ t: 'quiz', q, opts, why, ...(extra || {}) });
  const P = (title, html, minutes, extra) => ({ t: 'practice', title, html, minutes, ...(extra || {}) });
  const S = (title, pattern, chords, bpm, html, extra) => ({ t: 'strum', title, pattern, chords, bpm, html, ...(extra || {}) });
  const K = (title, pattern, chords, bpm, html, extra) => ({ t: 'pick', title, pattern, chords, bpm, html, ...(extra || {}) });
  const TAB = (title, tab, bpm, html, extra) => ({ t: 'tab', title, tab, bpm, html, ...(extra || {}) });

  Music.makeCourse({
    id: 'violao', instrument: 'guitar', title: 'Violão do zero ao avançado', icon: '🎸', color: '#b45309',
    brandName: 'Violão', brandSub: '0 → avançado', headline: 'Do primeiro acorde à bossa nova',
    desc: 'Aulas práticas com afinador, demonstrações de batidas e dedilhados com som, acordes, escalas e técnica.',
    mapIntro: 'São 4 níveis. Cada aula leva uns 15 minutos; depois, pratique o que ela pede por mais 10 a 20 minutos. Avance só quando a aula anterior estiver confortável.',
    tip: 'Dica: use fones de ouvido ou uma caixa de som para ouvir bem as demonstrações. O afinador usa o microfone do aparelho.',
    earTuning: `<p>Afine a 6ª corda (Mi grave) com o botão de referência. Depois:</p><ol>
<li>Aperte a 6ª corda na <b>5ª casa</b>: o som deve ser igual ao da 5ª corda solta (Lá).</li>
<li>5ª corda na 5ª casa = 4ª corda solta (Ré).</li><li>4ª corda na 5ª casa = 3ª corda solta (Sol).</li>
<li>3ª corda na <b>4ª casa</b> = 2ª corda solta (Si). Esta é a exceção!</li><li>2ª corda na 5ª casa = 1ª corda solta (Mi agudo).</li></ol>`,
    chordGroups: [
      ['Maiores e menores abertos', ['C', 'D', 'E', 'G', 'A', 'Em', 'Am', 'Dm']],
      ['Com sétima', ['E7', 'A7', 'D7', 'B7', 'G7', 'C7']],
      ['Com pestana', ['F', 'Bm', 'Bb', 'B', 'F#m', 'Gm', 'Cm', 'C#m', 'G#m']],
      ['Tétrades (7M e m7)', ['Cmaj7', 'Gmaj7', 'Dmaj7', 'Amaj7', 'Fmaj7', 'Am7', 'Dm7', 'Em7', 'Bm7', 'F#m7']],
      ['Suspensos e com nona', ['Asus2', 'Asus4', 'Dsus2', 'Dsus4', 'Cadd9']],
      ['Power chords', ['E5', 'A5', 'G5', 'C5', 'D5', 'F5']],
      ['Formas de bossa nova', ['Am7b', 'Dm7b', 'G7b', 'Cmaj7b', 'A7b']]
    ],
    levels: [
      {
        id: 'v1', short: 'Nível 1', title: 'Nível 1 · Primeiros passos', desc: 'Postura, afinação, os dedos das duas mãos, os primeiros acordes e as primeiras batidas.',
        lessons: [
          { id: 'v1-01', icon: '🎸', title: 'Conhecendo o violão', goal: 'Saber as partes do violão, o nome das cordas e a postura certa.',
            homework: 'Sente com o violão na postura certa por 5 minutos e toque cada corda solta, da 6ª para a 1ª, dizendo o nome dela.',
            steps: [
              T('As partes do violão', `<p><b>Corpo</b> (a caixa que amplifica o som), <b>boca</b> (o furo), <b>cavalete</b> (onde as cordas se prendem no corpo), <b>braço</b> com os <b>trastes</b> (as barrinhas de metal), <b>pestana</b> (a peça branca no início do braço), <b>cabeça</b> e <b>tarraxas</b> (que afinam as cordas).</p>
<p>O espaço entre dois trastes é a <b>casa</b>. A 1ª casa é a mais perto da cabeça.</p>`),
              T('As seis cordas', `<p>As cordas são numeradas de baixo para cima <b>olhando para o chão</b>: a <b>1ª</b> é a mais fina (som agudo) e a <b>6ª</b> é a mais grossa (som grave).</p>
<table class="tbl"><tr><th>Corda</th><td>6ª</td><td>5ª</td><td>4ª</td><td>3ª</td><td>2ª</td><td>1ª</td></tr><tr><th>Nota</th><td>Mi (E)</td><td>Lá (A)</td><td>Ré (D)</td><td>Sol (G)</td><td>Si (B)</td><td>Mi (E)</td></tr></table>
<p>Frase para decorar: <i>“<b>E</b>u <b>A</b>mo <b>D</b>ormir <b>G</b>ostoso <b>B</b>em <b>E</b>ncolhido”</i>.</p>`),
              { t: 'tab', title: 'Ouça cada corda solta', tab: '6:0 5:0 4:0 3:0 2:0 1:0', bpm: 50, sub: 1, html: '<p>Toque ▶ e acompanhe: da 6ª (grave) até a 1ª (aguda).</p>' },
              T('Postura', `<ul><li>Sente na ponta da cadeira, costas retas, ombros soltos.</li><li>A curva do violão apoia na <b>perna direita</b> (para destros). O braço do violão sobe um pouco, apontando para a altura do ombro.</li>
<li>O <b>antebraço direito</b> repousa na borda do corpo; a mão cai sobre a boca do violão.</li><li>O <b>polegar esquerdo</b> fica atrás do braço, mais ou menos atrás do dedo médio. Não aperte o braço como quem segura uma vassoura.</li>
<li>Canhoto? Você pode inverter tudo (violão canhoto ou cordas invertidas) ou aprender como destro. As duas opções funcionam.</li></ul>`),
              Q('Qual é a 1ª corda do violão?', ['A mais fina, Mi agudo', 'A mais grossa, Mi grave', 'A do meio, Ré', 'A 5ª, Lá'], 'A numeração começa pela corda mais fina.'),
              Q('Qual a nota da 5ª corda solta?', ['Lá (A)', 'Ré (D)', 'Mi (E)', 'Sol (G)'], 'E-A-D-G-B-E, da 6ª para a 1ª.'),
              Q('O que é uma “casa”?', ['O espaço entre dois trastes', 'O furo do corpo', 'A peça que prende as cordas', 'O nome da 6ª corda'])
            ] },
          { id: 'v1-02', icon: '🎚️', title: 'Afinando o violão', goal: 'Afinar sozinho com o afinador e conferir de ouvido.',
            homework: 'Afine o violão sempre que for estudar. Em poucos dias você faz isso em menos de 1 minuto.',
            steps: [
              T('Por que afinar sempre', '<p>As cordas desafinam com o tempo, com a temperatura e com o uso. Tocar desafinado atrapalha o ouvido e faz parecer que você errou o acorde. Afine <b>antes de toda prática</b>.</p><p>Girar a tarraxa num sentido <b>aperta</b> a corda (o som sobe); no outro, <b>afrouxa</b> (o som desce). Gire devagar, um pouquinho de cada vez, tocando a corda enquanto gira.</p>'),
              { t: 'tuner', title: 'Afine agora', html: '<p>Ligue o afinador, permita o microfone e toque a <b>6ª corda solta</b>. A agulha no centro (e “✔ Afinado”) significa que está certo. Faça isso com as 6 cordas. Os botões tocam o som de referência de cada corda.</p><p class="muted small">Se a nota mostrada estiver muito longe (por exemplo Ré em vez de Mi), a corda está bem frouxa: aperte até chegar perto.</p>' },
              T('Afinação de ouvido (método da 5ª casa)', `<p>Sem afinador? Afine só a 6ª corda por uma referência e compare:</p><ol><li>6ª corda na 5ª casa = 5ª solta</li><li>5ª na 5ª casa = 4ª solta</li><li>4ª na 5ª casa = 3ª solta</li><li><b>3ª na 4ª casa</b> = 2ª solta</li><li>2ª na 5ª casa = 1ª solta</li></ol><p>Quando duas notas estão quase iguais você ouve um “tremido” (batimento). Ele some quando ficam iguais.</p>`),
              Q('A corda soa mais grave que a referência. O que fazer?', ['Apertar a tarraxa devagar', 'Afrouxar a tarraxa', 'Trocar de corda', 'Tocar mais forte'], 'Corda mais apertada = som mais agudo.'),
              Q('No método de ouvido, qual corda usa a 4ª casa em vez da 5ª?', ['A 3ª corda (Sol), para afinar a 2ª (Si)', 'A 6ª corda', 'A 5ª corda', 'A 1ª corda'])
            ] },
          { id: 'v1-03', icon: '🖐️', title: 'Mão direita: p, i, m, a', goal: 'Tocar as cordas soltas com os dedos certos.',
            homework: 'Repita o dedilhado em cordas soltas 10 vezes por dia, sem olhar para a mão.',
            steps: [
              T('Os dedos da mão direita', `<p>No violão os dedos da mão que toca têm letras (do espanhol): <b>p</b> = polegar, <b>i</b> = indicador, <b>m</b> = médio, <b>a</b> = anelar.</p>
<p>Regra básica: o <b>polegar</b> cuida das cordas graves (6ª, 5ª e 4ª). <b>i</b> toca a 3ª, <b>m</b> a 2ª e <b>a</b> a 1ª corda.</p><p>O polegar toca “empurrando” para baixo; os outros dedos puxam a corda para dentro da mão, como quem fecha a mão devagar.</p>`),
              K('Cordas soltas: p-i-m-a', 'p5 i3 m2 a1 p4 i3 m2 a1', null, 60, '<p>Ouça e depois toque junto, devagar. Cada dedo fica “em casa”: i na 3ª, m na 2ª, a na 1ª.</p>', { sub: 2, loop: true }),
              K('Ida e volta: p-i-m-a-m-i', 'p6 i3 m2 a1 m2 i3', null, 70, '<p>Este é o desenho do dedilhado mais usado em baladas. O polegar troca de corda; os outros ficam no lugar.</p>', { sub: 2, loop: true }),
              P('Pratique os dois padrões', '<p>Toque cada padrão por 1 minuto e meio, sem parar, junto com o metrônomo a 60 bpm (uma nota por clique). Mantenha a mão relaxada e o pulso solto.</p>', 3, { bpm: 60 }),
              Q('Qual dedo toca as cordas graves (6ª, 5ª e 4ª)?', ['p (polegar)', 'i (indicador)', 'm (médio)', 'a (anelar)']),
              Q('Na tablatura de dedilhado, “m2” significa:', ['dedo médio na 2ª corda', 'casa 2 com o médio', 'mínimo na 2ª casa', 'tocar 2 vezes'])
            ] },
          { id: 'v1-04', icon: '🤚', title: 'Mão esquerda e o exercício 1-2-3-4', goal: 'Apertar as casas com som limpo e dar independência aos dedos.',
            homework: 'Faça o exercício 1-2-3-4 por 3 minutos todos os dias antes de tocar. Suba 5 bpm quando sair limpo.',
            steps: [
              T('Como apertar uma casa', `<ul><li>Use a <b>ponta do dedo</b>, com o dedo arqueado como um martelinho.</li><li>Aperte <b>logo atrás do traste</b> (não em cima, nem no meio da casa). Assim precisa de pouca força.</li>
<li>Unhas da mão esquerda curtas.</li><li>Dedos numerados: <b>1</b> indicador, <b>2</b> médio, <b>3</b> anelar, <b>4</b> mínimo.</li><li>Dor na ponta dos dedos nas primeiras semanas é normal: formam-se calos. Pare se doer no pulso.</li></ul>`),
              TAB('Exercício cromático 1-2-3-4', '6:1 6:2 6:3 6:4 | 5:1 5:2 5:3 5:4 | 4:1 4:2 4:3 4:4 | 3:1 3:2 3:3 3:4 | 2:1 2:2 2:3 2:4 | 1:1 1:2 1:3 1:4', 60,
                '<p>Um dedo por casa: dedo 1 na casa 1, dedo 2 na casa 2 e assim por diante. Deixe os dedos perto das cordas mesmo quando não estão apertando.</p>', { sub: 1 }),
              TAB('E na volta', '1:4 1:3 1:2 1:1 | 2:4 2:3 2:2 2:1 | 3:4 3:3 3:2 3:1 | 4:4 4:3 4:2 4:1 | 5:4 5:3 5:2 5:1 | 6:4 6:3 6:2 6:1', 60, '<p>Agora do agudo para o grave, de 4 para 1.</p>', { sub: 1 }),
              P('Exercício com metrônomo', '<p>Uma nota por clique, ida e volta, sem pressa. Se alguma nota “trastejar” (zumbido), aproxime o dedo do traste.</p>', 3, { bpm: 60 }),
              Q('Onde o dedo deve apertar a corda?', ['Logo atrás do traste', 'Em cima do traste', 'No meio exato da casa', 'Na pestana']),
              Q('Na mão esquerda, o dedo 3 é o…', ['anelar', 'médio', 'mínimo', 'indicador'])
            ] },
          { id: 'v1-05', icon: '🎵', title: 'Primeiros acordes: Mi menor e Lá menor', goal: 'Montar Em e Am e trocar entre eles.',
            homework: 'Troque Em ↔ Am 30 vezes por dia, devagar. Monte os dedos todos juntos, não um por um.',
            steps: [
              T('O que é um acorde', '<p>Acorde = três ou mais notas tocadas juntas. A <b>cifra</b> é o nome: letra maiúscula para a nota principal (C, D, E, F, G, A, B = Dó, Ré, Mi, Fá, Sol, Lá, Si) e <b>m</b> minúsculo para menor. <b>Em</b> = Mi menor; <b>Am</b> = Lá menor.</p><p>Acordes maiores soam “alegres”; menores soam “tristes” ou mais sérios.</p>'),
              C(['Em', 'Am'], 'Em e Am', '<p>No <b>Em</b>, toque as 6 cordas. No <b>Am</b>, não toque a 6ª corda (×). Repare que o desenho é parecido: os dedos 2 e 3 só descem uma corda e o 1 entra na 2ª corda.</p>'),
              S('Troca com batida para baixo', 'DDDD', ['Em', 'Am'], 60, '<p>Uma batida para baixo em cada tempo, 1 compasso de cada acorde. Use o polegar ou uma palheta, passando por todas as cordas do acorde.</p>', { sub: 1 }),
              P('Pratique a troca', '<p>Toque 4 batidas de Em e 4 de Am, sem parar entre eles. Se precisar, comece a 50 bpm. Confira se todas as cordas soam limpas (toque uma por uma para checar).</p>', 3, { bpm: 60, chords: ['Em', 'Am'] }),
              Q('Qual é este acorde?', ['Am', 'Em', 'C', 'D'], null, { chord: 'Am' }),
              Q('Ouça: o acorde é maior ou menor?', ['Menor', 'Maior'], 'Em tem aquele som mais triste.', { play: { chord: 'Em' } })
            ] },
          { id: 'v1-06', icon: '🎵', title: 'Acordes C, G e D', goal: 'Montar os três acordes maiores mais usados.',
            homework: 'Faça as trocas C ↔ G e G ↔ D, 20 vezes cada, todos os dias.',
            steps: [
              C(['C', 'G', 'D'], 'Dó, Sol e Ré maiores', '<p><b>C</b>: não toque a 6ª corda. <b>G</b>: todas as cordas. <b>D</b>: só as 4 mais finas (a 4ª é a mais grave).</p><p>Dica do G: use os dedos 2, 1 e 3 (ou 3, 2 e 4, que facilita ir para o C depois).</p>'),
              S('C, G e D com batidas para baixo', 'DDDD', ['C', 'G', 'D', 'G'], 60, '<p>Uma batida por tempo. Tente antecipar o próximo acorde: comece a mover os dedos no último tempo.</p>', { sub: 1 }),
              Q('Qual é este acorde?', ['C', 'G', 'Am', 'D'], null, { chord: 'C' }),
              Q('Qual é este acorde?', ['D', 'Dm', 'C', 'E'], null, { chord: 'D' }),
              Q('No acorde D, a nota mais grave tocada é…', ['a 4ª corda solta (Ré)', 'a 6ª corda', 'a 5ª corda', 'a 1ª corda']),
              P('Os quatro acordes', '<p>Toque Em, Am, C, G e D, 4 batidas cada, em qualquer ordem. Depois escolha as duas trocas mais difíceis e repita só elas.</p>', 4, { bpm: 60, chords: ['Em', 'Am', 'C', 'G', 'D'] })
            ] },
          { id: 'v1-07', icon: '🥁', title: 'Ritmo: contar e bater ↓↑', goal: 'Tocar no tempo, contando “1 e 2 e”.',
            homework: 'Toque a batida ↓↑ com G e C por 5 minutos, sempre com metrônomo.',
            steps: [
              T('Pulso e contagem', '<p>Toda música tem um <b>pulso</b> constante, como um relógio. Contamos os tempos: “1, 2, 3, 4”. Entre um tempo e outro há o “e”: “1 e 2 e 3 e 4 e”.</p><p>Regra de ouro: a mão direita <b>desce no número</b> e <b>sobe no “e”</b>. Ela não para nunca, como um pêndulo, mesmo quando não encosta nas cordas.</p>'),
              S('Só para baixo, nos números', 'D.D.D.D.', ['G', 'C'], 70, '<p>A mão sobe no “e” sem encostar nas cordas (o ponto).</p>'),
              S('Para baixo e para cima', 'DUDUDUDU', ['G', 'C'], 70, '<p>Agora encoste também na subida. Na subida, pegue só as 3 ou 4 cordas mais finas.</p>'),
              Q('Quando a mão direita desce?', ['Nos números (1, 2, 3, 4)', 'Nos “e”', 'Só no 1', 'Quando der vontade']),
              P('Batida ↓↑ com troca', '<p>G e C, 1 compasso cada, a 70 bpm. Mantenha o pêndulo da mão mesmo durante a troca.</p>', 3, { bpm: 70, chords: ['G', 'C'] })
            ] },
          { id: 'v1-08', icon: '🥁', title: 'A batida pop: ↓ ↓↑ ↑↓↑', goal: 'Tocar a batida mais usada no pop, no rock e no sertanejo.',
            homework: 'Toque a progressão G, D, Em, C com a batida pop até conseguir 2 minutos sem parar.',
            steps: [
              T('A batida', '<p>Conte “1 e 2 e 3 e 4 e”. A batida é: <b>↓ (1) · ↓ (2) ↑ (e) · ↑ (e) ↓ (4) ↑ (e)</b>. No “3” a mão desce <b>sem tocar</b>, por isso vêm duas subidas seguidas.</p><p>Fale em voz alta: “baixo, baixo-cima, cima-baixo-cima”.</p>'),
              S('Batida pop em G', 'D.DU.UDU', ['G'], 70, '<p>Primeiro só no G, até o movimento ficar automático.</p>'),
              S('G, D, Em e C', 'D.DU.UDU', ['G', 'D', 'Em', 'C'], 70, '<p>Esta sequência (I–V–vi–IV) aparece em centenas de músicas. Um compasso de cada acorde.</p>'),
              Q('Em que tempo a mão passa sem tocar nessa batida?', ['No 3', 'No 1', 'No 2', 'No 4']),
              P('Batida pop', '<p>Comece a 60 bpm. Quando fizer 4 voltas sem errar, suba para 70 e depois 80.</p>', 4, { bpm: 60, chords: ['G', 'D', 'Em', 'C'] })
            ] },
          { id: 'v1-09', icon: '🖐️', title: 'Primeiro dedilhado com acordes', goal: 'Dedilhar uma progressão usando o baixo de cada acorde.',
            homework: 'Dedilhe C, Am, Em, G por 5 minutos. Depois tente o mesmo dedilhado em G, D, Em, C.',
            steps: [
              T('Polegar no baixo', '<p>Ao dedilhar um acorde, o polegar toca o <b>baixo</b>: a corda mais grave do acorde (no C, a 5ª corda; no G e no Em, a 6ª; no D, a 4ª). Na tablatura isso aparece como <b>pB</b>.</p><p>i, m e a continuam nas cordas 3, 2 e 1.</p>'),
              K('Dedilhado p-i-m-i-a-i-m-i', 'pB i3 m2 i3 a1 i3 m2 i3', ['C', 'Am', 'Em', 'G'], 70, '<p>Oito notas por compasso, uma por “1 e 2 e…”. Ouça e acompanhe a coluna destacada.</p>'),
              Q('No acorde C, qual corda o polegar toca?', ['5ª corda (Dó)', '6ª corda', '4ª corda', '1ª corda'], 'O C não usa a 6ª corda; o baixo é a 5ª corda na 3ª casa.'),
              P('Dedilhado completo', '<p>Toque a progressão inteira, 4 vezes seguidas. Deixe as notas soarem: não tire os dedos da mão esquerda antes da hora.</p>', 4, { bpm: 60, chords: ['C', 'Am', 'Em', 'G'] }),
              Q('Revisão: qual destes é um acorde menor?', ['Am', 'C', 'G', 'D']),
              Q('Revisão: na batida pop, a sequência é…', ['↓ ↓↑ ↑↓↑', '↓↓↓↓', '↑↓↑↓', '↓↑↑↓'])
            ] }
        ]
      },
      {
        id: 'v2', short: 'Nível 2', title: 'Nível 2 · Básico', desc: 'Cifras e tablaturas, todos os acordes abertos, ritmo, escala maior, campo harmônico e novos dedilhados.',
        lessons: [
          { id: 'v2-01', icon: '📄', title: 'Lendo cifras e tablaturas', goal: 'Entender cifras, símbolos e tablaturas de qualquer site de música.',
            steps: [
              T('Cifra', `<p>Letras = notas: <b>A</b> Lá · <b>B</b> Si · <b>C</b> Dó · <b>D</b> Ré · <b>E</b> Mi · <b>F</b> Fá · <b>G</b> Sol.</p>
<ul><li><b>m</b> = menor (Am)</li><li><b>7</b> = sétima (G7) · <b>7M</b> ou <b>maj7</b> = sétima maior (C7M)</li><li><b>#</b> sustenido (meio tom acima) · <b>b</b> bemol (meio tom abaixo): F#m, Bb</li>
<li><b>/</b> = baixo diferente: <b>C/G</b> é Dó com Sol no baixo</li><li><b>sus4, sus2, add9, (9)</b> = notas acrescentadas ou trocadas</li></ul>`),
              T('Tablatura', '<p>São 6 linhas, uma por corda. <b>A linha de cima é a 1ª corda</b> (Mi aguda), a de baixo é a 6ª. Os números dizem a casa: 0 = corda solta. Lemos da esquerda para a direita; números na mesma coluna são tocados juntos.</p><p>Símbolos comuns: <b>h</b> hammer-on, <b>p</b> pull-off, <b>/</b> slide, <b>b</b> bend, <b>~</b> vibrato, <b>x</b> nota abafada.</p>'),
              TAB('Leia e toque', '1:0 2:1 3:0 4:2 | 5:3 4:2 3:0 2:1 | 1:0+2:1+3:0', 60, '<p>Isto é um acorde de C tocado nota a nota e depois três notas juntas.</p>', { sub: 1 }),
              Q('O que significa “C/G”?', ['Acorde de Dó com Sol no baixo', 'Dó ou Sol, tanto faz', 'Dó menor', 'Sol com sétima']),
              Q('Na tablatura, a linha de cima é…', ['a 1ª corda (Mi aguda)', 'a 6ª corda (Mi grave)', 'a 3ª corda', 'o ritmo']),
              Q('“F#m” é…', ['Fá sustenido menor', 'Fá maior', 'Fá bemol menor', 'Fá com sétima']),
              Q('Um “0” na tablatura quer dizer…', ['corda solta', 'não tocar', 'pausa', 'casa 10'])
            ] },
          { id: 'v2-02', icon: '🎵', title: 'Mi maior, Lá maior e Ré menor', goal: 'Completar os acordes abertos maiores e menores.',
            homework: 'Toque A, D, E com a batida pop por 5 minutos. Depois Am, Dm, E.',
            steps: [
              C(['E', 'A', 'Dm'], 'E, A e Dm', '<p><b>E</b>: é o Em com o dedo 1 na 3ª corda, 1ª casa. <b>A</b>: três dedos lado a lado na 2ª casa (cordas 4, 3, 2); se não couberem, incline os dedos. <b>Dm</b>: só as 4 cordas finas.</p>'),
              S('A, D e E com batida pop', 'D.DU.UDU', ['A', 'D', 'E', 'A'], 70, '<p>A, D e E são o I, IV e V do tom de Lá: a base de muito rock e blues.</p>'),
              S('Am, Dm e E', 'D.DU.UDU', ['Am', 'Dm', 'E', 'Am'], 70, '<p>Agora em Lá menor. Repare como o E (maior) “puxa” de volta para o Am.</p>'),
              Q('Qual é este acorde?', ['E', 'Em', 'A', 'Am'], null, { chord: 'E' }),
              Q('Qual é este acorde?', ['Dm', 'D', 'Am', 'C'], null, { chord: 'Dm' }),
              Q('Ouça os dois acordes. Qual é a diferença?', ['O primeiro é maior e o segundo menor', 'O primeiro é menor e o segundo maior', 'São iguais'], 'E (maior) e depois Em (menor).', { play: { chords: ['E', 'Em'] } })
            ] },
          { id: 'v2-03', icon: '🎵', title: 'Acordes com sétima', goal: 'Usar E7, A7, D7, B7, G7 e C7.',
            homework: 'Toque a sequência Em, B7, Em, E7, Am, B7, Em por 5 minutos.',
            steps: [
              T('O que a sétima faz', '<p>O acorde com <b>7</b> tem uma nota a mais que cria tensão e “pede” para ir a outro acorde. G7 quer ir para C; E7 quer ir para Am ou A; B7 quer ir para Em ou E.</p><p>É a cor do blues, do samba e da música sertaneja de raiz.</p>'),
              C(['E7', 'A7', 'D7', 'B7', 'G7', 'C7'], 'Seis acordes com sétima'),
              S('Tensão e resolução', 'D.DU.UDU', ['Em', 'B7', 'Em', 'E7', 'Am', 'B7'], 70, '<p>Ouça como o B7 “resolve” no Em.</p>'),
              Q('Para qual acorde o G7 costuma ir?', ['C', 'G', 'D', 'Em'], 'Sol é o 5º grau de Dó: G7 → C é a resolução mais comum da música.'),
              Q('Qual é este acorde?', ['B7', 'E7', 'A7', 'D7'], null, { chord: 'B7' }),
              P('Trocas com sétima', '<p>Foque na troca Em → B7 (é a mais difícil). Repita 20 vezes devagar.</p>', 3, { bpm: 60, chords: ['Em', 'B7'] })
            ] },
          { id: 'v2-04', icon: '⏱️', title: 'Figuras rítmicas e contagem', goal: 'Entender semínima, colcheia e semicolcheia e tocar cada uma.',
            steps: [
              T('As figuras', `<table class="tbl"><tr><th>Figura</th><th>Duração (em 4/4)</th><th>Contagem</th></tr>
<tr><td>Semibreve 𝅝</td><td>4 tempos</td><td>1-2-3-4</td></tr><tr><td>Mínima 𝅗𝅥</td><td>2 tempos</td><td>1-2</td></tr><tr><td>Semínima ♩</td><td>1 tempo</td><td>1</td></tr>
<tr><td>Colcheia ♪</td><td>½ tempo</td><td>1 e</td></tr><tr><td>Semicolcheia 𝅘𝅥𝅯</td><td>¼ de tempo</td><td>1 i e a</td></tr></table>
<p><b>Compasso 4/4</b>: 4 tempos por compasso, cada tempo vale uma semínima. <b>3/4</b>: valsa. <b>2/4</b>: samba, baião, marchinha. <b>6/8</b>: balada “embalada”.</p>`),
              S('Semínimas', 'DDDD', ['G'], 70, null, { sub: 1 }),
              S('Colcheias', 'DUDUDUDU', ['G'], 70),
              S('Semicolcheias', 'DUDUDUDUDUDUDUDU', ['G'], 60, '<p>Quatro movimentos por tempo: “1 i e a”. Mantenha o braço leve; o movimento vem do pulso.</p>', { sub: 4 }),
              Q('Quantas colcheias cabem num tempo de semínima?', ['2', '4', '1', '3']),
              Q('Num compasso 3/4, quantos tempos há?', ['3', '4', '2', '6']),
              Q('Qual figura vale 2 tempos?', ['Mínima', 'Semínima', 'Colcheia', 'Semibreve'])
            ] },
          { id: 'v2-05', icon: '🎼', title: 'A escala de Dó maior', goal: 'Tocar a escala maior e entender tons e semitons.',
            homework: 'Toque a escala de Dó subindo e descendo, 5 vezes, a 60 bpm. Diga o nome das notas em voz alta.',
            steps: [
              T('Tons e semitons', '<p>Cada casa do violão = <b>1 semitom</b> (meio tom). Duas casas = 1 tom.</p><p>A escala maior segue a fórmula <b>T T S T T T S</b>. Em Dó: Dó-Ré (T), Ré-Mi (T), Mi-Fá (S), Fá-Sol (T), Sol-Lá (T), Lá-Si (T), Si-Dó (S). É a escala do “dó-ré-mi”, só com as notas naturais.</p>'),
              TAB('Escala de Dó, 1ª posição', '5:3 4:0 4:2 4:3 3:0 3:2 2:0 2:1 | 2:1 2:0 3:2 3:0 4:3 4:2 4:0 5:3', 70, '<p>Dó Ré Mi Fá Sol Lá Si Dó, e volta. Dedo 1 na 1ª casa, 2 na 2ª, 3 na 3ª.</p>', { sub: 1 }),
              Q('Entre Mi e Fá há…', ['1 semitom', '1 tom', '2 tons', 'nenhuma distância']),
              Q('Qual é a fórmula da escala maior?', ['T T S T T T S', 'T S T T S T T', 'S T T T S T T', 'T T T S T T S']),
              Q('Ouça: a escala é subindo ou descendo?', ['Subindo', 'Descendo'], null, { play: { notes: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'] } }),
              P('Escala com metrônomo', '<p>Uma nota por clique. Depois tente duas notas por clique (colcheias).</p>', 3, { bpm: 60 })
            ] },
          { id: 'v2-06', icon: '🧭', title: 'Campo harmônico maior', goal: 'Saber quais acordes combinam num tom e por quê.',
            homework: 'Toque I–IV–V–I e I–vi–IV–V em G, depois em C e em D.',
            steps: [
              T('Os acordes de um tom', `<p>Montando um acorde sobre cada nota da escala maior temos o <b>campo harmônico</b>: <b>I maior · ii menor · iii menor · IV maior · V maior · vi menor</b> (e vii diminuto, pouco usado).</p>
<table class="tbl"><tr><th>Tom</th><th>I</th><th>ii</th><th>iii</th><th>IV</th><th>V</th><th>vi</th></tr>
<tr><td>C</td><td>C</td><td>Dm</td><td>Em</td><td>F</td><td>G</td><td>Am</td></tr><tr><td>G</td><td>G</td><td>Am</td><td>Bm</td><td>C</td><td>D</td><td>Em</td></tr>
<tr><td>D</td><td>D</td><td>Em</td><td>F#m</td><td>G</td><td>A</td><td>Bm</td></tr><tr><td>A</td><td>A</td><td>Bm</td><td>C#m</td><td>D</td><td>E</td><td>F#m</td></tr></table>
<p>Por isso G, C, D e Em soam tão bem juntos: estão todos no tom de Sol.</p>`),
              S('I – IV – V – I em Sol', 'D.DU.UDU', ['G', 'C', 'D', 'G'], 75),
              S('I – vi – IV – V em Sol', 'D.DU.UDU', ['G', 'Em', 'C', 'D'], 75, '<p>A progressão dos anos 50, ainda muito usada.</p>'),
              Q('No tom de Sol, qual é o acorde V?', ['D', 'C', 'Em', 'A']),
              Q('No tom de Dó, qual é o vi (sexto grau)?', ['Am', 'Em', 'Dm', 'G']),
              Q('Em qualquer tom maior, os acordes I, IV e V são…', ['maiores', 'menores', 'com sétima', 'diminutos'])
            ] },
          { id: 'v2-07', icon: '🖐️', title: 'Dedilhados em 4/4 e 6/8', goal: 'Dedilhar baladas em 6/8 e arpejos completos.',
            homework: 'Escolha uma progressão do campo harmônico e toque com o dedilhado em 6/8 por 5 minutos.',
            steps: [
              K('Arpejo p-i-m-a-m-i', 'pB i3 m2 a1 m2 i3', ['Am', 'Em', 'G', 'D'], 80, '<p>Seis notas por compasso: é o 6/8. Conte “<b>1</b> 2 3 <b>4</b> 5 6”, com mais peso no 1 e no 4.</p>', { sub: 3 }),
              K('Polegar e pinça', 'pB+a1 i3 m2 i3 pA i3 m2 i3', ['C', 'G', 'Am', 'F'], 70, '<p>No tempo 1, polegar e anelar tocam juntos (“pinça”). No tempo 3, o polegar vai para o <b>baixo alternado</b>, a corda vizinha (pA).</p>'),
              Q('Num compasso 6/8 contamos…', ['6 colcheias, acentuando o 1 e o 4', '6 tempos iguais', '3 tempos', '8 tempos']),
              P('Dedilhado em 6/8', '<p>Toque Am, Em, G, D com o arpejo p-i-m-a-m-i. Mantenha o polegar firme no baixo de cada acorde.</p>', 4, { bpm: 70, chords: ['Am', 'Em', 'G', 'D'] })
            ] },
          { id: 'v2-08', icon: '⚡', title: 'Trocas rápidas de acorde', goal: 'Trocar acordes sem parar o ritmo.',
            homework: 'Anote quantas trocas você faz em 1 minuto em cada par. Repita amanhã e compare.',
            steps: [
              T('O minuto de troca', '<p>Escolha dois acordes e troque entre eles por <b>1 minuto</b>, batendo uma vez em cada. Conte quantas trocas fez. Repita todo dia: o número sobe rápido.</p><ul><li><b>Dedo-guia</b>: se um dedo fica na mesma corda nos dois acordes, deslize-o em vez de levantar (ex.: Am ↔ C, dedo 1 fica no lugar).</li><li><b>Mova em bloco</b>: forme o desenho no ar e pouse os dedos juntos.</li><li>Olhe para onde os dedos vão, não para onde estão.</li></ul>'),
              P('Minuto de troca 1: C ↔ G', '<p>1 minuto, conte as trocas.</p>', 1, { chords: ['C', 'G'] }),
              P('Minuto de troca 2: D ↔ A', '<p>1 minuto, conte as trocas.</p>', 1, { chords: ['D', 'A'] }),
              P('Minuto de troca 3: Am ↔ E', '<p>1 minuto, conte as trocas.</p>', 1, { chords: ['Am', 'E'] }),
              S('Tudo no tempo', 'D.DU.UDU', ['C', 'G', 'Am', 'E', 'D', 'A'], 70, '<p>Agora sem parar o ritmo. Se não der tempo, use o último “↑” para trocar: tudo bem tocar cordas soltas nele.</p>')
            ] },
          { id: 'v2-09', icon: '🎸', title: 'Balada e rock: abafando com a palma', goal: 'Usar palm mute e acentos para mudar o clima.',
            steps: [
              T('Palm mute', '<p>Apoie a lateral da mão direita (o lado do mínimo) levemente sobre as cordas, bem em cima do cavalete. O som fica curto e “abafado”, muito usado no rock.</p><p>Se o som some, a mão está longe do cavalete; se nada muda, está perto demais.</p>'),
              S('Colcheias abafadas', 'MMMMMMMM', ['E', 'A', 'D', 'A'], 100, '<p>Todas as batidas para baixo, abafadas. Mantenha constante.</p>'),
              S('Balada com acento', 'D.DUDUDU', ['D', 'A', 'Bm', 'G'], 72, '<p>Acentue o 1 e deixe o resto mais leve.</p>'),
              S('Abafado com corte', 'D.XUD.XU', ['G', 'C', 'D', 'C'], 80, '<p>No ✕ a palma bate nas cordas e corta o som (“chuck”). Dá um efeito de caixa de bateria nos tempos 2 e 4.</p>'),
              Q('Onde apoiar a mão para o palm mute?', ['Sobre as cordas, perto do cavalete', 'Na boca do violão', 'No braço', 'Nos trastes']),
              Q('Revisão do nível: qual é o V do tom de Dó?', ['G', 'F', 'Am', 'D']),
              Q('Revisão do nível: qual é este acorde?', ['A', 'E', 'D', 'Am'], null, { chord: 'A' })
            ] }
        ]
      },
      {
        id: 'v3', short: 'Nível 3', title: 'Nível 3 · Intermediário', desc: 'Pestana, power chords, pentatônica, ligados, ritmos brasileiros, Travis e tétrades.',
        lessons: [
          { id: 'v3-01', icon: '💪', title: 'Pestana: Fá e Si menor', goal: 'Fazer a pestana soar limpa.',
            homework: 'Monte o F e toque corda por corda. Corrija as que não soam. 5 minutos por dia; pare se doer o pulso.',
            steps: [
              T('Como fazer a pestana', '<ul><li>Deite o <b>dedo 1</b> sobre todas as cordas, colado ao traste.</li><li>Use a lateral óssea do dedo (levemente virado para a cabeça), não a parte macia.</li><li>A força vem do <b>peso do braço</b> puxando para trás, não de apertar com o polegar.</li><li>Polegar atrás do braço, mais ou menos na altura do dedo 2.</li><li>Leva algumas semanas. Treine pouco tempo, várias vezes por dia.</li></ul>'),
              C(['F', 'Bm'], 'F e Bm', '<p>O <b>F</b> é a forma do E com pestana na 1ª casa. O <b>Bm</b> é a forma do Am com pestana na 2ª casa (sem a 6ª corda).</p>'),
              S('F no meio de acordes abertos', 'D.DU.UDU', ['C', 'F', 'G', 'C'], 65),
              S('Bm no tom de Ré', 'D.DU.UDU', ['D', 'Bm', 'G', 'A'], 65),
              P('Teste corda por corda', '<p>Monte o F, toque uma corda de cada vez e corrija as que não soam. Faça o mesmo com o Bm.</p>', 3, { chords: ['F', 'Bm'] }),
              Q('Qual é este acorde?', ['F', 'E', 'Bm', 'G'], null, { chord: 'F' }),
              Q('De onde vem a força da pestana?', ['Do peso do braço puxando para trás', 'Do polegar apertando forte', 'Do pulso dobrado', 'Da mão direita'])
            ] },
          { id: 'v3-02', icon: '🧩', title: 'Formas móveis: tocando qualquer acorde', goal: 'Achar qualquer acorde maior ou menor pelo braço.',
            steps: [
              T('A ideia', `<p>Com pestana, um desenho vira um molde que você arrasta pelo braço:</p><ul><li><b>Forma de E</b> (baixo na 6ª corda): F na 1ª casa, F# na 2ª, G na 3ª, A na 5ª…</li><li><b>Forma de A</b> (baixo na 5ª corda): Bb na 1ª casa, B na 2ª, C na 3ª, D na 5ª…</li></ul>
<p>Notas na 6ª corda: 0 E · 1 F · 3 G · 5 A · 7 B · 8 C · 10 D · 12 E. Na 5ª corda: 0 A · 2 B · 3 C · 5 D · 7 E · 8 F · 10 G · 12 A. Para menor, use os moldes de Em e Am.</p>`),
              C(['F#m', 'Gm', 'Bb', 'B', 'Cm', 'C#m'], 'Exemplos de formas móveis'),
              S('Tom de Mi com pestanas', 'D.DU.UDU', ['E', 'C#m', 'A', 'B'], 70),
              Q('Forma de E com pestana na 3ª casa é qual acorde?', ['G', 'F', 'A', 'C'], 'Na 6ª corda, a 3ª casa é Sol.'),
              Q('Forma de Am com pestana na 5ª casa (baixo na 5ª corda) é…', ['Dm', 'Em', 'Am', 'Gm']),
              Q('Qual é este acorde?', ['Bb', 'B', 'C', 'A'], null, { chord: 'Bb' })
            ] },
          { id: 'v3-03', icon: '🤘', title: 'Power chords e riffs', goal: 'Tocar power chords com palm mute e um riff.',
            steps: [
              T('Power chord', '<p>São só duas ou três notas: a fundamental e a quinta (por isso o nome “5”: E5, A5). Não é maior nem menor. Dedo 1 no baixo, dedos 3 e 4 duas casas acima nas cordas seguintes. O mesmo desenho anda pelo braço.</p>'),
              C(['E5', 'A5', 'G5', 'C5', 'D5', 'F5'], 'Power chords'),
              S('Rock em colcheias', 'MMMMMMDD', ['E5', 'G5', 'A5', 'C5'], 110, '<p>Seis abafadas e duas abertas no fim do compasso.</p>'),
              TAB('Riff original em Mi', '6:0 6:0 6:3 6:0 6:5 6:0 6:3 6:2 | 6:0 6:0 6:3 6:0 6:5+5:7 . 6:3+5:5 .', 100, '<p>Riff na 6ª corda com power chords no final. Use palheta, tudo para baixo.</p>', { loop: true }),
              Q('Um power chord tem…', ['a fundamental e a quinta', 'três notas de acorde maior', 'só a terça', 'quatro notas']),
              P('Riff e power chords', '<p>Toque o riff 8 vezes e depois a sequência E5, G5, A5, C5 com palm mute.</p>', 4, { bpm: 100 })
            ] },
          { id: 'v3-04', icon: '🎼', title: 'Pentatônica menor', goal: 'Tocar a escala mais usada para solos.',
            homework: 'Toque a pentatônica de Lá menor subindo e descendo, 10 vezes, com palheta alternada.',
            steps: [
              T('A escala', '<p>Pentatônica = 5 notas. A de <b>Lá menor</b>: Lá, Dó, Ré, Mi, Sol. A forma 1 começa na 5ª casa da 6ª corda e tem duas notas por corda. Ela serve para rock, blues, pop e MPB.</p><p>Use <b>palheta alternada</b> (↓↑↓↑) ou os dedos i-m alternados.</p>'),
              TAB('Pentatônica de Lá menor, forma 1', '6:5 6:8 5:5 5:7 4:5 4:7 3:5 3:7 2:5 2:8 1:5 1:8 | 1:8 1:5 2:8 2:5 3:7 3:5 4:7 4:5 5:7 5:5 6:8 6:5', 80, '<p>Dedo 1 na 5ª casa, dedo 3 na 7ª, dedo 4 na 8ª.</p>'),
              TAB('Frase curta', '3:7 3:5 4:7 4:5 . 3:5 3:7 . | 2:5 2:8 2:5 3:7 . . 3:5 .', 80, '<p>Uma frase dentro da escala. Repare como termina na nota Lá (3ª corda, casa 7… ou 4ª corda, casa 7).</p>'),
              Q('Quais notas formam a pentatônica de Lá menor?', ['Lá, Dó, Ré, Mi, Sol', 'Lá, Si, Dó, Ré, Mi', 'Dó, Ré, Mi, Sol, Lá, Si', 'Lá, Dó#, Mi']),
              Q('Quantas notas tem uma escala pentatônica?', ['5', '7', '6', '12']),
              P('Escala com metrônomo', '<p>Duas notas por clique a 60 bpm. Quando sair limpo, 70 e depois 80.</p>', 3, { bpm: 60 })
            ] },
          { id: 'v3-05', icon: '🔗', title: 'Ligados: hammer-on, pull-off e slide', goal: 'Tocar notas sem palhetar todas.',
            steps: [
              T('As técnicas', '<ul><li><b>Hammer-on (h)</b>: toque uma nota e “martele” outro dedo numa casa mais aguda, sem palhetar de novo.</li><li><b>Pull-off (p)</b>: com dois dedos apertados, puxe o de cima levemente para baixo, “beliscando” a corda.</li><li><b>Slide (/)</b>: toque e deslize o dedo até outra casa sem soltar a pressão.</li></ul>'),
              TAB('Hammer-on e pull-off', '3:5 3:7h 3:5 3:7h | 3:7 3:5p 3:7 3:5p | 2:5 2:8h 2:8 2:5p 3:7 . . .', 70, '<p>Só a primeira nota de cada par é palhetada.</p>'),
              TAB('Slide', '3:5 3:7/ . . 2:5 2:7/ . . | 2:7 2:5/ 3:7 . . . . .', 70, '<p>Mantenha a pressão durante todo o deslize.</p>'),
              Q('No hammer-on, a segunda nota é feita…', ['martelando o dedo, sem palhetar', 'palhetando de novo', 'com a outra mão', 'puxando a corda']),
              P('Ligados na pentatônica', '<p>Suba a pentatônica de Lá menor usando hammer-on em cada corda (palhete só a primeira nota da corda) e desça com pull-off.</p>', 4, { bpm: 60 })
            ] },
          { id: 'v3-06', icon: '🇧🇷', title: 'Ritmo de baião', goal: 'Tocar a levada de baião no violão.',
            homework: 'Toque o baião em A, D, E por 5 minutos. Comece devagar e marque bem o baixo.',
            steps: [
              T('O baião', '<p>Ritmo nordestino em <b>2/4</b>. O baixo segue o desenho do zabumba: “<b>tum</b> . . <b>tum</b> . . <b>tum</b> .” (3 + 3 + 2 semicolcheias). Entre os baixos, a mão faz batidas curtas.</p><p>Na grade abaixo, <b>P</b> é o polegar no baixo, <b>p</b> o polegar no baixo alternado.</p>'),
              S('Levada de baião', 'B.UbD.BU', ['A', 'D', 'E', 'A'], 70, '<p>Cada compasso tem 2 tempos com 4 subdivisões cada. Ouça o baixo primeiro.</p>', { sub: 4, beats: 2, bars: 2 }),
              S('Baião em menor', 'B.UbD.BU', ['Am', 'Dm', 'E7', 'Am'], 70, null, { sub: 4, beats: 2, bars: 2 }),
              Q('O baião é tocado em qual compasso?', ['2/4', '3/4', '6/8', '5/4']),
              P('Baião', '<p>Primeiro só o baixo (P . . p . . P .) por 1 minuto. Depois acrescente as batidas.</p>', 4, { bpm: 60, chords: ['A', 'D', 'E'] })
            ] },
          { id: 'v3-07', icon: '🇧🇷', title: 'Ritmo de samba', goal: 'Tocar uma levada simples de samba.',
            steps: [
              T('O samba no violão', '<p>Também em <b>2/4</b>. O polegar marca os dois tempos alternando o baixo (P no 1, p no 2), como o surdo. Os dedos (ou a mão) fazem o “teleco-teco” nas cordas agudas, com acento no contratempo.</p><p>Esta é uma levada <b>simplificada</b> para começar; cada violonista tem a sua variação.</p>'),
              S('Levada de samba', 'B.UUbU.U', ['C', 'A7', 'Dm', 'G7'], 70, '<p>Ouça várias vezes antes de tocar. Mantenha o polegar regular como um relógio.</p>', { sub: 4, beats: 2, bars: 2 }),
              C(['C', 'A7', 'Dm', 'G7'], 'A sequência do samba', '<p>I – VI7 – ii – V7: a progressão mais típica do samba e do choro.</p>'),
              Q('No samba, o polegar imita qual instrumento?', ['O surdo', 'O pandeiro', 'O tamborim', 'O cavaquinho']),
              P('Samba', '<p>Só o baixo alternado por 1 minuto, depois a levada completa.</p>', 4, { bpm: 60, chords: ['C', 'A7', 'Dm', 'G7'] })
            ] },
          { id: 'v3-08', icon: '🖐️', title: 'Dedilhado Travis (baixo alternado)', goal: 'Manter o polegar independente dos outros dedos.',
            homework: 'Toque só o polegar (pB pA pB pA) por 2 minutos sem pensar. Depois acrescente os dedos.',
            steps: [
              T('Como funciona', '<p>O polegar toca <b>em todos os tempos</b>, alternando entre o baixo do acorde e outra corda grave (como um metrônomo). Os dedos i e m tocam <b>entre</b> as batidas do polegar. É a base do folk e do fingerstyle.</p>'),
              K('Só o polegar', 'pB . pA . pB . pA .', ['C', 'G'], 70, '<p>Primeiro só ele. No C: 5ª e 4ª cordas. No G: 6ª e 4ª.</p>'),
              K('Travis completo', 'pB+m1 . pA i2 pB m1 pA i2', ['C', 'Am', 'G', 'C'], 70, '<p>No 1, polegar e médio juntos. Depois o i e o m entram nos contratempos.</p>'),
              Q('No Travis, o polegar toca…', ['em todos os tempos, alternando cordas', 'só no tempo 1', 'nas cordas agudas', 'só quando muda o acorde']),
              P('Travis', '<p>Toque a progressão completa 4 vezes sem parar. Se o polegar se perder, volte só para o polegar.</p>', 5, { bpm: 60, chords: ['C', 'Am', 'G'] })
            ] },
          { id: 'v3-09', icon: '🎨', title: 'Tétrades: 7M e m7', goal: 'Usar acordes com sétima maior e menor com sétima.',
            steps: [
              T('Acordes de 4 notas', '<p>Uma <b>tétrade</b> é a tríade com a sétima. <b>7M</b> (ou maj7) = sétima maior, som suave e “aberto” (bossa, MPB). <b>m7</b> = menor com sétima, som macio. <b>7</b> = sétima menor num acorde maior (dominante, tenso).</p><p>Campo harmônico com tétrades em C: <b>C7M · Dm7 · Em7 · F7M · G7 · Am7 · Bm7(b5)</b>.</p>'),
              C(['Cmaj7', 'Fmaj7', 'Am7', 'Dm7', 'Em7', 'Gmaj7'], 'Tétrades abertas'),
              S('Sequência suave', 'D.DU.UDU', ['Cmaj7', 'Am7', 'Dm7', 'G7'], 70),
              Q('Ouça: qual acorde tem o som mais suave e aberto?', ['O primeiro (C7M)', 'O segundo (C)'], null, { play: { chords: ['Cmaj7', 'C'] } }),
              Q('No campo harmônico de Dó com tétrades, o V é…', ['G7', 'G7M', 'Gm7', 'G']),
              Q('Revisão do nível: forma de E com pestana na 5ª casa é…', ['A', 'D', 'C', 'G'])
            ] }
        ]
      },
      {
        id: 'v4', short: 'Nível 4', title: 'Nível 4 · Avançado', desc: 'Bossa nova, blues e improvisação, escala maior no braço todo, harmonia, fingerstyle e técnicas avançadas.',
        lessons: [
          { id: 'v4-01', icon: '🌴', title: 'Bossa nova 1: acordes e polegar', goal: 'Montar as formas de bossa e manter o baixo alternado.',
            steps: [
              T('A batida da bossa', '<p>A bossa nova junta o baixo regular do samba (polegar) com acordes sincopados tocados pelos dedos i-m-a juntos, como um pinçado. Os acordes usam formas de 4 vozes, quase sempre com 7ª e 9ª.</p><p>As formas abaixo têm o baixo na 6ª ou na 5ª corda e as outras três notas nas cordas 4, 3 e 2.</p>'),
              C(['Am7b', 'Dm7b', 'G7b', 'Cmaj7b', 'A7b'], 'Formas de bossa'),
              K('Só o polegar', 'pB . pA . pB . pA .', ['Dm7b', 'G7b', 'Cmaj7b', 'A7b'], 80, '<p>Baixo e quinta alternados, sem parar.</p>'),
              K('Polegar + acordes nos tempos', 'pB+i4+m3+a2 . pA . pB+i4+m3+a2 . pA .', ['Dm7b', 'G7b', 'Cmaj7b', 'A7b'], 80, '<p>Dedos junto com o polegar no 1 e no 3. Ainda sem síncope.</p>'),
              Q('Na bossa nova, o polegar…', ['faz o baixo regular, alternando', 'toca as cordas agudas', 'só toca no começo', 'faz a síncope']),
              P('Formas e polegar', '<p>Toque a sequência Dm7 – G7 – C7M – A7 só com polegar e dedos nos tempos, devagar.</p>', 4, { bpm: 70, chords: ['Dm7b', 'G7b', 'Cmaj7b', 'A7b'] })
            ] },
          { id: 'v4-02', icon: '🌴', title: 'Bossa nova 2: a síncope', goal: 'Tocar a levada sincopada sobre o II-V-I.',
            homework: 'Toque a levada sobre Dm7, G7, C7M, A7 por 10 minutos. Quando estiver natural, cante uma melodia por cima.',
            steps: [
              T('Síncope', '<p>Síncope é tocar <b>entre</b> os tempos. Na levada abaixo, os dedos tocam no 1, no “e” do 2 e no “e” do 3, enquanto o polegar segue firme nos 4 tempos.</p><p>O segredo é não deixar o polegar “ir junto” com os dedos.</p>'),
              K('Levada sincopada', 'pB+i4+m3+a2 . pA i4+m3+a2 pB i4+m3+a2 pA .', ['Dm7b', 'G7b', 'Cmaj7b', 'A7b'], 80, '<p>Ouça várias vezes, depois toque junto bem devagar (60 bpm).</p>'),
              K('Variação', '. i4+m3+a2 pA . pB+i4+m3+a2 . pA i4+m3+a2', ['Am7b', 'Dm7b', 'G7b', 'Cmaj7b'], 80, '<p>Aqui o primeiro acorde vem atrasado. O polegar toca nos tempos 2, 3 e 4 (o 1 fica com a nota longa do compasso anterior).</p>'),
              Q('Síncope é…', ['tocar entre os tempos, deslocando o acento', 'tocar mais rápido', 'tocar só nos tempos fortes', 'parar de tocar']),
              P('Levada de bossa', '<p>10 voltas da levada sincopada a 60–70 bpm.</p>', 5, { bpm: 65, chords: ['Dm7b', 'G7b', 'Cmaj7b', 'A7b'] })
            ] },
          { id: 'v4-03', icon: '🎷', title: 'Blues de 12 compassos', goal: 'Tocar a forma do blues com shuffle e riff de base.',
            steps: [
              T('A forma', `<p>O blues tem 12 compassos com os graus I, IV e V (todos com 7):</p>
<table class="tbl"><tr><td>A7</td><td>A7</td><td>A7</td><td>A7</td></tr><tr><td>D7</td><td>D7</td><td>A7</td><td>A7</td></tr><tr><td>E7</td><td>D7</td><td>A7</td><td>E7</td></tr></table>
<p>O <b>shuffle</b> é a colcheia “mancando”: a primeira mais longa, a segunda mais curta (tercinada).</p>`),
              S('Blues em Lá com acordes', 'D.DUD.DU', ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], 85, '<p>Os 12 compassos completos.</p>'),
              TAB('Riff de base (boogie)', '5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 | 4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4 4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4 | 6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4 6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4', 100,
                '<p>O mesmo desenho em A (cordas 5 e 4), em D (cordas 4 e 3) e em E (cordas 6 e 5). Use palm mute.</p>', { loop: true }),
              Q('Quantos compassos tem a forma tradicional do blues?', ['12', '8', '16', '4']),
              Q('No blues em Lá, qual é o acorde IV?', ['D7', 'E7', 'G7', 'B7'])
            ] },
          { id: 'v4-04', icon: '🔥', title: 'Improvisação: frases, bends e vibrato', goal: 'Improvisar sobre o blues com a pentatônica.',
            homework: 'Grave (no celular) o blues em Lá tocando a base. Depois improvise por cima usando as frases da aula.',
            steps: [
              T('Bend e vibrato', '<ul><li><b>Bend</b>: empurre a corda para cima com 2 ou 3 dedos juntos até a nota subir 1 tom (o som de 2 casas acima). Confira com a nota de referência.</li><li><b>Vibrato</b>: pequenos bends repetidos e regulares na nota longa. Dá vida à nota.</li><li>Improvisar é conversar: frases curtas, pausas, repetição e respostas.</li></ul>'),
              TAB('Frase 1 com bend', '3:7 3:7b . . 2:5 . 3:7 . | 3:5 . 4:7 . . . . .', 80, '<p>O bend na 3ª corda, casa 7, sobe até soar como a casa 9.</p>'),
              TAB('Frase 2 (resposta)', '2:8 2:5 3:7 3:5 4:7 . 4:5 . | 5:7 . . . 5:5 6:8 6:5 .', 80, '<p>Uma frase que desce a escala e termina no Lá grave.</p>'),
              TAB('Frase 3 (blue note)', '4:5 4:6 4:7 . 3:5 . 3:7 . | 4:7 4:6 4:5 . 5:7 . . .', 80, '<p>A casa 6 da 4ª corda é a <b>blue note</b> (Ré#/Mib), que dá a cor do blues. Pentatônica + blue note = escala blues.</p>'),
              Q('Quantas casas acima soa um bend de 1 tom?', ['2 casas', '1 casa', '3 casas', '12 casas']),
              P('Improvise', '<p>Ligue o metrônomo a 80 bpm, pense na forma do blues e alterne as três frases com pausas. Depois invente variações.</p>', 5, { bpm: 80 })
            ] },
          { id: 'v4-05', icon: '🗺️', title: 'Escala maior no braço todo', goal: 'Tocar a escala maior em mais de uma região do braço.',
            steps: [
              T('Posições e o sistema CAGED', '<p>Os acordes abertos C, A, G, E e D são cinco “moldes” que se encaixam pelo braço. Cada molde tem uma digitação da escala maior em volta. Aprendendo as 5, você toca em qualquer região.</p><p>Comece pela posição com a tônica na 6ª corda (molde de E/G), que cobre duas oitavas.</p>'),
              TAB('Sol maior, 2 oitavas (2ª posição)', '6:3 6:5 5:2 5:3 5:5 4:2 4:4 4:5 | 3:2 3:4 3:5 2:3 2:5 1:2 1:3 . | 1:3 1:2 2:5 2:3 3:5 3:4 3:2 4:5 | 4:4 4:2 5:5 5:3 5:2 6:5 6:3 .', 90,
                '<p>Um dedo por casa entre as casas 2 e 5. Sol, Lá, Si, Dó, Ré, Mi, Fá#, Sol…</p>'),
              TAB('Sequência em terças', '6:3 5:2 6:5 5:3 5:2 5:5 5:3 4:2 | 5:5 4:4 4:2 4:5 4:4 3:2 4:5 3:4', 80, '<p>Padrão de terças (uma nota, pula uma, volta): ótimo para técnica e para frases melódicas.</p>'),
              Q('Quantas notas diferentes tem a escala maior?', ['7', '5', '8', '12']),
              Q('Em Sol maior, qual nota tem sustenido?', ['Fá (F#)', 'Dó (C#)', 'Sol (G#)', 'Nenhuma']),
              P('Escala em 2 oitavas', '<p>Suba e desça a escala de Sol, colcheias a 70 bpm. Depois as terças.</p>', 4, { bpm: 70 })
            ] },
          { id: 'v4-06', icon: '🧠', title: 'Harmonia: II–V–I e dominantes secundárias', goal: 'Entender e tocar as cadências da MPB e do jazz.',
            steps: [
              T('A cadência II–V–I', '<p>Em Dó: <b>Dm7 → G7 → C7M</b>. É a sequência mais importante da harmonia popular. Em menor: <b>Bm7(b5) → E7 → Am7</b>.</p><p><b>Dominante secundária</b>: qualquer acorde pode ser precedido pelo seu próprio V7. Por exemplo, antes do Dm7 pode vir A7 (A é o V de Ré). É o que acontece em C – A7 – Dm7 – G7.</p>'),
              S('II–V–I com dominante secundária', 'D.DU.UDU', ['Cmaj7', 'A7', 'Dm7', 'G7'], 75),
              Q('Qual é o II–V–I de Sol maior?', ['Am7 – D7 – G7M', 'Dm7 – G7 – C7M', 'Em7 – A7 – D7M', 'Bm7 – E7 – A7M']),
              Q('Qual acorde é o V7 de Ré (dominante secundária de Dm)?', ['A7', 'G7', 'E7', 'D7']),
              Q('Ouça: o último acorde soa como conclusão?', ['Sim, é a resolução no I', 'Não, ficou em suspenso'], 'Dm7 → G7 → C7M: tensão e repouso.', { play: { chords: ['Dm7', 'G7', 'Cmaj7'] } }),
              Q('Em C, o acorde A7 antes de Dm7 é chamado de…', ['dominante secundária', 'acorde de passagem diminuto', 'empréstimo modal', 'acorde suspenso'])
            ] },
          { id: 'v4-07', icon: '🎶', title: 'Fingerstyle: melodia e baixo juntos', goal: 'Tocar uma melodia com acompanhamento no mesmo violão.',
            homework: 'Toque o arranjo até decorar. Depois mantenha só o baixo e cante a melodia.',
            steps: [
              T('Arranjo solo', '<p>No fingerstyle o polegar faz o baixo e os dedos fazem a melodia, ao mesmo tempo. Vamos tocar o tema da <b>Ode à Alegria</b> (Beethoven, domínio público) em Dó, com baixos em Dó (5ª corda, casa 3) e Sol (6ª corda, casa 3).</p><p>Toque a melodia com i, m e a; o baixo, com p, no início de cada compasso.</p>'),
              TAB('Ode à Alegria (arranjo)', '1:0+5:3 . 1:0 . 1:1 . 1:3 . | 1:3+6:3 . 1:1 . 1:0 . 2:3 . | 2:1+5:3 . 2:1 . 2:3 . 1:0 . | 1:0+6:3 . . 2:3 2:3 . . . | 1:0+5:3 . 1:0 . 1:1 . 1:3 . | 1:3+6:3 . 1:1 . 1:0 . 2:3 . | 2:1+5:3 . 2:1 . 2:3 . 1:0 . | 2:3+6:3 . . 2:1 2:1+5:3 . . .', 90,
                '<p>Ouça uma vez inteira acompanhando a tablatura.</p>'),
              P('Melodia sozinha, depois com baixo', '<p>Toque só a melodia (sem os baixos) até sair sem pausa. Depois acrescente os baixos.</p>', 6, { bpm: 60, chords: ['C', 'G'] }),
              Q('No fingerstyle, quem costuma tocar o baixo?', ['O polegar', 'O anelar', 'O médio', 'A mão esquerda'])
            ] },
          { id: 'v4-08', icon: '💃', title: 'Técnicas avançadas de mão direita', goal: 'Rasgueado, percussão, harmônicos e funk.',
            steps: [
              T('Técnicas', '<ul><li><b>Rasgueado</b> (flamenco): os dedos a-m-i saem um de cada vez do punho fechado, batendo nas cordas em sequência rápida, um “trrrá”.</li><li><b>Harmônicos naturais</b>: encoste levemente o dedo esquerdo <b>exatamente sobre o traste 12</b> (sem apertar) e toque a corda; tire o dedo logo depois. Funciona também nos trastes 7 e 5.</li><li><b>Percussão</b>: bata com o polegar no tampo perto da boca (bumbo) e com as unhas nas cordas (caixa).</li><li><b>Funk</b>: semicolcheias contínuas com muitas notas abafadas (a mão esquerda solta a pressão).</li></ul>'),
              S('Levada funk em semicolcheias', 'DXUXD.UXDXUXD.UX', ['Em7', 'Am7'], 85, '<p>A mão direita não para; os ✕ são cordas abafadas pela mão esquerda.</p>', { sub: 4, beats: 4 }),
              S('Rasgueado simplificado', 'DDDDD.U.DDDDD.U.', ['E', 'Am'], 70, '<p>Quatro batidas rápidas (a-m-i-polegar) no início de cada tempo forte.</p>', { sub: 4, beats: 4 }),
              Q('Para o harmônico natural na casa 12, o dedo…', ['só encosta sobre o traste, sem apertar', 'aperta forte a casa 12', 'aperta a casa 11', 'bate na corda']),
              P('Técnicas', '<p>Harmônicos nas 6 cordas nos trastes 12, 7 e 5. Depois a levada funk a 70 bpm.</p>', 5, { bpm: 70 })
            ] },
          { id: 'v4-09', icon: '🏆', title: 'Projeto final', goal: 'Montar e gravar um repertório próprio.',
            steps: [
              T('Seu repertório', '<p>Escolha <b>3 músicas</b> que você gosta: uma com batida (pop/rock), uma brasileira (samba, baião ou bossa) e uma dedilhada. Procure as cifras, identifique o tom e o campo harmônico, escolha a levada e monte uma introdução e um final.</p><p>Grave um vídeo tocando cada uma. Ouvir a gravação mostra erros de ritmo que você não percebe tocando.</p>'),
              P('Plano de estudo diário', '<p>5 min de técnica (1-2-3-4, escalas), 5 min de trocas de acorde ou levadas, 10 min de repertório. Use o metrônomo.</p>', 5, { bpm: 70 }),
              Q('Revisão: qual o II–V–I de Dó?', ['Dm7 – G7 – C7M', 'Am – F – C', 'G7 – C – F', 'Em – A7 – D']),
              Q('Revisão: o baião é em…', ['2/4', '3/4', '6/8', '7/8']),
              Q('Revisão: a escala blues de Lá tem a blue note…', ['Ré# / Mi♭', 'Dó#', 'Fá#', 'Sol#']),
              Q('Revisão: qual é este acorde?', ['Bm', 'Am', 'B7', 'F#m'], null, { chord: 'Bm' }),
              Q('Revisão: ouça. Maior ou menor?', ['Maior', 'Menor'], null, { play: { chord: 'A' } })
            ] }
        ]
      }
    ]
  });
})();
