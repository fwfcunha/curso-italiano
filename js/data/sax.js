// Curso de saxofone alto do zero ao avançado (conteúdo original).
// Todas as notas são ESCRITAS para sax alto (o som real fica uma sexta maior abaixo).
// Melodias: "G4" = 1 tempo, "G4:2" = 2 tempos, "G4:1/2" = meio tempo, "R:1" = pausa, "|" = barra (só visual).
// Passos: text, fingering, melody, tuner, practice, quiz (a 1ª opção é a certa).
(function () {
  const T = (title, html) => ({ t: 'text', title, html });
  const F = (notes, title, html) => ({ t: 'fingering', notes, title, html });
  const M = (title, notes, bpm, html) => ({ t: 'melody', title, notes, bpm, html });
  const Q = (q, opts, why, extra) => ({ t: 'quiz', q, opts, why, ...(extra || {}) });
  const P = (title, html, minutes, extra) => ({ t: 'practice', title, html, minutes, ...(extra || {}) });

  Music.makeCourse({
    id: 'sax', instrument: 'sax', title: 'Saxofone alto do zero ao avançado', icon: '🎷', color: '#7c3aed',
    brandName: 'Sax alto', brandSub: '0 → avançado', headline: 'Do primeiro som ao improviso',
    desc: 'Embocadura, respiração, digitação de todas as notas, leitura, escalas, blues, swing e improvisação, com demonstrações em áudio.',
    mapIntro: 'São 4 níveis. Cada aula leva uns 15 minutos; depois, pratique notas longas e o que a aula pede por mais 10 a 20 minutos. No começo, os lábios cansam rápido: várias sessões curtas rendem mais que uma longa.',
    tip: 'As demonstrações são sintetizadas: servem para ouvir altura e ritmo, não o timbre real. O afinador mostra a nota escrita do sax alto.',
    levels: [
      {
        id: 's1', short: 'Nível 1', title: 'Nível 1 · Primeiros sopros', desc: 'Montagem, embocadura, respiração, as primeiras notas, articulação e leitura.',
        lessons: [
          { id: 's1-01', icon: '🎷', title: 'Conhecendo o sax alto', goal: 'Conhecer as partes, montar e guardar o sax sem estragar nada.',
            homework: 'Monte e desmonte o sax 3 vezes com calma. Deixe uma palheta de molho na boca 1 minuto antes de usar.',
            steps: [
              T('As partes', `<ul><li><b>Boquilha</b>: onde você sopra. <b>Palheta</b>: lâmina de cana que vibra. <b>Abraçadeira</b>: prende a palheta na boquilha.</li>
<li><b>Tudel</b> (pescoço): tubo curvo onde a boquilha encaixa; tem a chave de oitava.</li><li><b>Corpo</b> com as chaves, e a <b>campana</b> (a boca larga). <b>Correia</b> no gancho atrás do sax: ela segura o peso, não as mãos.</li></ul>`),
              T('Montagem passo a passo', `<ol><li>Coloque a correia no pescoço.</li><li>Encaixe o tudel no corpo e aperte o parafuso de leve. <b>Não segure pelas chaves</b>; a chave de oitava do tudel entorta fácil.</li>
<li>Umedeça a palheta na boca.</li><li>Encaixe a boquilha no tudel, girando, até cobrir cerca de metade da cortiça (use graxa de cortiça se estiver dura).</li>
<li>Palheta com a parte reta encostada na mesa da boquilha, a ponta alinhada à ponta da boquilha (pode sobrar um fio de boquilha visível). Aperte a abraçadeira só o suficiente.</li></ol>
<p>Ao terminar: tire a palheta, seque a boquilha e passe o pano (“limpador”) por dentro do corpo. Palhetas duram semanas; tenha sempre 3 ou 4 em rodízio.</p>`),
              T('Palheta: número', '<p>As palhetas têm dureza: <b>1,5 a 2</b> são macias (bom para começar), 2,5 a 3 médias, 3,5+ duras. Comece com 2 ou 2,5. Se o som sair “abafado” e fino demais, a palheta pode estar macia; se for difícil soar, dura demais.</p>'),
              Q('Onde fica a chave de oitava do tudel?', ['No tudel (o pescoço do sax)', 'Na campana', 'Na boquilha', 'Na correia']),
              Q('Quem deve sustentar o peso do sax?', ['A correia', 'O polegar direito', 'Os dedos da mão esquerda', 'A boca']),
              Q('Para começar, qual dureza de palheta é recomendada?', ['2 a 2,5', '4', '5', 'Tanto faz'])
            ] },
          { id: 's1-02', icon: '👄', title: 'Embocadura e primeiro som', goal: 'Formar a embocadura e tirar som da boquilha sozinha.',
            homework: 'Treine 5 sopros longos só na boquilha, 3 vezes por dia.',
            steps: [
              T('A embocadura', `<ol><li>Lábio inferior levemente <b>sobre os dentes de baixo</b> (como quem diz “v”), formando uma almofada.</li><li><b>Dentes de cima apoiados</b> sobre a boquilha, mais ou menos 1 cm da ponta.</li>
<li>Feche os lábios em volta como um elástico, com os <b>cantos firmes</b>, sem morder.</li><li>Bochechas sem estufar.</li></ol>
<p>Se sair um guincho agudo: muita boquilha na boca ou pressão demais. Se sair só ar: pouca boquilha ou lábios frouxos.</p>`),
              T('Primeiro som só na boquilha', '<p>Sopre na boquilha (com palheta) sem o sax. Um som firme e estável fica perto de um <b>Lá agudo</b> (cerca de 880 Hz). Ouça a referência abaixo e tente chegar perto.</p>'),
              Q('Ouça: esta é a nota de referência da boquilha (Lá). Ela é…', ['aguda', 'grave'], null, { play: { concert: ['A5'] } }),
              P('Sopros longos na boquilha', '<p>Respire, forme a embocadura e sopre <b>4 tempos</b>, descanse 4. Repita 8 vezes. Procure um som contínuo, sem oscilar.</p>', 3, { bpm: 60 }),
              Q('Se sair um guincho agudo, o mais provável é…', ['muita boquilha na boca ou mordendo', 'palheta molhada', 'pouco ar', 'correia frouxa']),
              Q('O lábio inferior fica…', ['levemente sobre os dentes de baixo', 'para fora, sem tocar nos dentes', 'mordido pelos dentes de cima', 'embaixo da boquilha, fora da boca'])
            ] },
          { id: 's1-03', icon: '🌬️', title: 'Respiração e notas longas', goal: 'Respirar com o diafragma e sustentar o som.',
            homework: 'Notas longas todo dia: é o exercício mais importante do saxofonista.',
            steps: [
              T('Respiração diafragmática', '<p>Inspire pela boca, pelos cantos, <b>enchendo a barriga</b> e a parte de baixo das costelas, sem levantar os ombros. Solte o ar com um apoio firme da barriga, como quem sopra uma vela longe devagar.</p><p>Teste: deite com um livro na barriga. Ao inspirar, o livro sobe.</p>'),
              P('Exercício sem o sax', '<p>Inspire em 4 tempos, segure 4, solte com “sss” em 8 tempos. Repita 5 vezes. Depois solte em 12 e em 16.</p>', 2, { bpm: 60 }),
              F(['B4'], 'Sua primeira nota no sax: Si', '<p>Mão esquerda em cima: o <b>indicador</b> aperta a 1ª chave grande (a de madrepérola). O polegar esquerdo fica no apoio de trás, sem apertar a chave de oitava. A mão direita só se apoia: polegar no gancho, dedos nas chaves 4-5-6 sem apertar.</p>'),
              M('Nota longa: Si', 'B4:4 R:4 B4:4 R:4 B4:4', 60, '<p>Quatro tempos de som, quatro de descanso. Ouça e depois toque junto.</p>'),
              { t: 'tuner', title: 'Confira sua nota', target: 'B4', html: '<p>Ligue o afinador e toque o Si. Ele mostra a nota escrita (Si) e o som real (Ré). Tente manter a agulha parada.</p>' },
              Q('Ao inspirar corretamente, o que se expande?', ['A barriga e a parte de baixo das costelas', 'Só os ombros', 'As bochechas', 'Nada se move'])
            ] },
          { id: 's1-04', icon: '🎵', title: 'Si, Lá e Sol', goal: 'Tocar as três primeiras notas da mão esquerda.',
            homework: 'Toque a melodia da aula 10 vezes, depois invente uma com Si, Lá e Sol.',
            steps: [
              F(['B4', 'A4', 'G4'], 'Mão esquerda: dedos 1, 2 e 3', '<p><b>Si</b>: dedo 1. <b>Lá</b>: dedos 1 e 2. <b>Sol</b>: dedos 1, 2 e 3. Aperte com a ponta macia dos dedos, cobrindo bem as chaves.</p>'),
              M('Descendo e subindo', 'B4:2 A4:2 G4:4 | G4:2 A4:2 B4:4', 66),
              M('Melodia 1', 'B4 A4 G4 A4 | B4 B4 B4:2 | A4 A4 A4:2 | B4 B4 B4:2 | B4 A4 G4 A4 | B4 B4 B4 B4 | A4 A4 B4 A4 | G4:4', 90, '<p>Uma melodia tradicional bem conhecida, só com Si, Lá e Sol.</p>'),
              Q('Qual nota é esta?', ['Lá', 'Si', 'Sol', 'Dó'], null, { sax: 'A4' }),
              Q('Qual nota é esta?', ['Sol', 'Lá', 'Fá', 'Mi'], null, { sax: 'G4' }),
              P('Si, Lá e Sol', '<p>Notas longas de 4 tempos em Si, Lá e Sol, depois a melodia. Mantenha a embocadura igual ao trocar de nota.</p>', 4, { bpm: 66, notes: ['B4', 'A4', 'G4'] })
            ] },
          { id: 's1-05', icon: '👅', title: 'Articulação: o golpe de língua', goal: 'Começar as notas com a língua, sem parar o ar.',
            steps: [
              T('Como articular', '<p>O ar é contínuo como uma mangueira aberta. A <b>ponta da língua</b> encosta de leve na <b>ponta da palheta</b> e sai, como quem diz “<b>tu</b>” ou “<b>du</b>”. Isso separa as notas.</p><ul><li>Não use a garganta (“ha”) nem pare o ar entre as notas.</li><li>Toque leve: a língua só interrompe a vibração da palheta.</li></ul>'),
              M('Mesmo som, várias notas', 'G4 G4 G4 G4 | A4 A4 A4 A4 | B4 B4 B4 B4 | A4 A4 G4:2', 72, '<p>Diga “du du du du” com o ar sempre saindo.</p>'),
              M('Colcheias', 'B4:1/2 B4:1/2 B4:1/2 B4:1/2 A4:1/2 A4:1/2 A4:1/2 A4:1/2 | G4:1/2 G4:1/2 A4:1/2 A4:1/2 B4:2', 72, '<p>Duas notas por tempo.</p>'),
              Q('Onde a língua encosta para articular?', ['Na ponta da palheta', 'No céu da boca', 'Nos dentes de cima', 'Não usa a língua']),
              P('Golpe de língua', '<p>Notas repetidas em Sol, Lá e Si: 4 semínimas e 8 colcheias em cada. Ar contínuo!</p>', 3, { bpm: 72 })
            ] },
          { id: 's1-06', icon: '📖', title: 'Lendo partitura: pauta e figuras', goal: 'Ler as notas na clave de sol e os valores.',
            steps: [
              T('A pauta', `<p>Cinco linhas, contadas de baixo para cima. O sax lê na <b>clave de sol</b>.</p>
<ul><li><b>Linhas</b> (de baixo para cima): Mi, Sol, <b>Si</b>, Ré, Fá.</li><li><b>Espaços</b>: Fá, Lá, Dó, Mi.</li><li>O Sol que você aprendeu fica na <b>2ª linha</b>; o Lá, no 2º espaço; o Si, na 3ª linha (a do meio).</li>
<li>Abaixo da pauta: Ré no espaço logo abaixo, Dó na 1ª linha suplementar.</li></ul>`),
              T('Figuras e pausas', `<table class="tbl"><tr><th>Figura</th><th>Tempos</th></tr><tr><td>𝅝 semibreve</td><td>4</td></tr><tr><td>𝅗𝅥 mínima</td><td>2</td></tr><tr><td>♩ semínima</td><td>1</td></tr><tr><td>♪ colcheia</td><td>½</td></tr><tr><td>𝅘𝅥𝅯 semicolcheia</td><td>¼</td></tr></table>
<p>Cada figura tem uma <b>pausa</b> de mesmo valor (silêncio). O <b>ponto</b> depois da nota soma metade do valor: ♩. = 1 ½ tempo.</p>`),
              Q('Qual nota fica na linha do meio da pauta (3ª linha)?', ['Si', 'Sol', 'Ré', 'Lá']),
              Q('Qual nota fica na 2ª linha?', ['Sol', 'Mi', 'Fá', 'Si']),
              Q('Quantos tempos vale uma mínima?', ['2', '1', '4', '½']),
              Q('Uma semínima com ponto vale…', ['1 tempo e meio', '2 tempos', '1 tempo', 'meio tempo']),
              Q('Os espaços da pauta, de baixo para cima, são…', ['Fá, Lá, Dó, Mi', 'Mi, Sol, Si, Ré', 'Dó, Ré, Mi, Fá', 'Sol, Si, Ré, Fá'])
            ] },
          { id: 's1-07', icon: '🎵', title: 'Dó médio e a mão direita: Fá, Mi, Ré', goal: 'Completar a escala com as duas mãos.',
            homework: 'Toque Sol-Fá-Mi-Ré devagar, notas longas, cuidando para todas as chaves fecharem.',
            steps: [
              F(['C5', 'F4', 'E4', 'D4'], 'Quatro notas novas', '<p><b>Dó</b> (C5): só o dedo 2 (médio esquerdo). <b>Fá</b>: 1-2-3 + 4. <b>Mi</b>: 1-2-3 + 4-5. <b>Ré</b>: todos os seis.</p><p>Notas graves pedem mais ar, garganta aberta (como “ô”) e menos pressão do lábio.</p>'),
              M('Descendo a escala', 'C5:2 B4:2 A4:2 G4:2 | F4:2 E4:2 D4:4', 66),
              M('Subindo e descendo', 'D4 E4 F4 G4 | A4 B4 C5:2 | C5 B4 A4 G4 | F4 E4 D4:2', 72),
              Q('Qual nota é esta?', ['Mi', 'Fá', 'Ré', 'Sol'], null, { sax: 'E4' }),
              Q('Qual nota usa só o dedo médio esquerdo?', ['Dó (C5)', 'Si', 'Lá', 'Ré']),
              P('Notas graves', '<p>Notas longas em Ré, Mi e Fá. Se o Ré “falhar”, confira se as chaves estão bem fechadas e abra a garganta.</p>', 4, { bpm: 60, notes: ['F4', 'E4', 'D4'] })
            ] },
          { id: 's1-08', icon: '🎶', title: 'Primeira música completa', goal: 'Tocar uma melodia inteira com as notas aprendidas.',
            steps: [
              T('Ode à Alegria', '<p>O tema da 9ª Sinfonia de Beethoven (domínio público), aqui em Sol para sax alto. Esta versão simplificada usa só <b>Sol, Lá, Si e Dó</b>, notas que você já conhece.</p>'),
              M('Ode à Alegria (versão em Sol)', 'B4 B4 C5 C5 | B4 A4 G4 A4 | G4 G4 A4 B4 | B4:3/2 A4:1/2 A4:2 | B4 B4 C5 C5 | B4 A4 G4 A4 | G4 G4 A4 B4 | A4:3/2 G4:1/2 G4:2', 92, '<p>Versão simplificada (o tema original sobe até o Ré agudo, que vem na próxima aula).</p>'),
              P('Toque a música', '<p>Primeiro devagar (70 bpm), frase por frase. Respire nos fins de frase (a cada 4 compassos).</p>', 5, { bpm: 70 }),
              Q('Onde é melhor respirar numa melodia?', ['No fim das frases', 'No meio de uma nota longa', 'A cada nota', 'Nunca'])
            ] },
          { id: 's1-09', icon: '🔑', title: 'A chave de oitava: Ré agudo', goal: 'Usar a chave de oitava e tocar o tema original.',
            homework: 'Alterne Ré grave e Ré agudo (só o polegar muda) 20 vezes, sem mexer a embocadura.',
            steps: [
              F(['D4', 'D5'], 'A chave de oitava', '<p>O <b>polegar esquerdo</b> aperta a chave de oitava (atrás do sax). Com ela, o mesmo dedilhado soa uma <b>oitava acima</b>. Ré agudo = Ré grave + chave de oitava.</p><p>Não morda para subir: mantenha a embocadura e use um pouco mais de apoio de ar.</p>'),
              M('Saltos de oitava', 'D4:2 D5:2 | D4:2 D5:2 | D5:4', 60),
              M('Ode à Alegria (tema original em Sol)', 'B4 B4 C5 D5 | D5 C5 B4 A4 | G4 G4 A4 B4 | B4:3/2 A4:1/2 A4:2 | B4 B4 C5 D5 | D5 C5 B4 A4 | G4 G4 A4 B4 | A4:3/2 G4:1/2 G4:2', 92),
              Q('O que a chave de oitava faz?', ['Faz a nota soar uma oitava acima', 'Abaixa meio tom', 'Deixa o som mais forte', 'Abafa o som']),
              Q('Qual dedo aperta a chave de oitava?', ['Polegar esquerdo', 'Polegar direito', 'Mínimo esquerdo', 'Indicador direito']),
              Q('Qual nota é esta?', ['Ré agudo (D5)', 'Ré grave (D4)', 'Dó', 'Mi agudo'], null, { sax: 'D5' })
            ] }
        ]
      },
      {
        id: 's2', short: 'Nível 2', title: 'Nível 2 · Básico', desc: 'Registro agudo e grave, escalas, ritmo, acidentes, transposição, legato e staccato, dinâmica e afinação.',
        lessons: [
          { id: 's2-01', icon: '⬆️', title: 'Registro agudo: Mi a Dó♯', goal: 'Tocar todas as notas com a chave de oitava.',
            steps: [
              F(['E5', 'F5', 'G5', 'A5', 'B5', 'C6'], 'Notas agudas', '<p>São os mesmos dedilhados do registro grave, com a chave de oitava. O <b>Dó♯</b> médio (C#5) é com <b>todas as chaves abertas</b>; o Dó♯ agudo (C#6) só com a chave de oitava.</p>'),
              M('Oitavas', 'G4:2 G5:2 | A4:2 A5:2 | B4:2 B5:2 | C5:2 C6:2', 60, '<p>Mesmos dedos, só o polegar muda. O som de cima deve ficar tão cheio quanto o de baixo.</p>'),
              M('Escala de Sol (registro agudo)', 'D5 E5 F5 G5 | A5 B5 C6:2 | C6 B5 A5 G5 | F5 E5 D5:2', 76, '<p>Atenção: aqui o Fá ainda é natural.</p>'),
              Q('Como se faz o Dó♯ médio (C#5)?', ['Com todas as chaves abertas', 'Com todos os dedos', 'Só com a chave de oitava', 'Dedos 1 e 2']),
              P('Notas longas agudas', '<p>Notas longas de 4 tempos de Ré agudo até Dó agudo, subindo e descendo. Se o som ficar fino ou desafinado alto, solte um pouco a pressão do lábio.</p>', 4, { bpm: 60, notes: ['D5', 'E5', 'F5', 'G5'] })
            ] },
          { id: 's2-02', icon: '⬇️', title: 'Notas graves: os mínimos', goal: 'Tocar Dó, Si e Si♭ graves e Mi♭ grave.',
            homework: 'Notas longas descendo de Ré até Si♭ grave, piano (suave). É difícil: tenha paciência.',
            steps: [
              F(['Eb4', 'C4', 'C#4', 'B3', 'Bb3'], 'Notas com os mínimos', '<p><b>Mínimo direito</b>: Mi♭ grave (chave de cima) e Dó grave (chave de baixo). <b>Mínimo esquerdo</b>: Dó♯, Si e Si♭ graves (no grupo de chaves da mão esquerda). Sempre com os seis dedos apertados.</p>'),
              T('Dicas para o grave', '<ul><li>Garganta aberta, como num bocejo (“ôôô”).</li><li>Mais ar, menos pressão do lábio; boquilha um pouquinho menos dentro da boca.</li><li>Comece a nota com a língua bem leve (“du”).</li><li>Se não sair, confira se todas as sapatilhas estão fechando: uma chave mal tapada impede o grave.</li></ul>'),
              M('Descendo até o grave', 'D4:2 C4:2 | D4:2 B3:2 | D4:2 Bb3:2 | D4:4', 56),
              Q('Qual mínimo toca o Dó grave?', ['O mínimo direito', 'O mínimo esquerdo', 'Nenhum', 'Os dois']),
              Q('Qual nota é esta?', ['Si♭ grave', 'Dó grave', 'Si grave', 'Ré grave'], null, { sax: 'Bb3' }),
              P('Graves', '<p>Notas longas em Ré, Dó, Si e Si♭ graves, bem suave.</p>', 4, { bpm: 56, notes: ['C4', 'B3', 'Bb3'] })
            ] },
          { id: 's2-03', icon: '🎼', title: 'A escala de Dó maior', goal: 'Tocar a escala de Dó em duas oitavas.',
            steps: [
              T('Escala maior', '<p>A escala maior segue <b>T T S T T T S</b> (tom, tom, semitom…). A de Dó só usa notas naturais: Dó Ré Mi Fá Sol Lá Si Dó.</p><p>No sax alto, a escala de Dó <b>escrita</b> soa Mi♭ maior de verdade (vamos entender isso na aula de transposição).</p>'),
              M('Dó maior, 1ª oitava', 'C4 D4 E4 F4 | G4 A4 B4 C5 | C5 B4 A4 G4 | F4 E4 D4 C4', 80),
              M('Dó maior, 2ª oitava', 'C5 D5 E5 F5 | G5 A5 B5 C6 | C6 B5 A5 G5 | F5 E5 D5 C5', 80),
              Q('Entre Mi e Fá há…', ['um semitom', 'um tom', 'um tom e meio', 'nenhuma distância']),
              P('Escala de Dó', '<p>As duas oitavas seguidas, semínimas a 70 bpm, depois colcheias a 60.</p>', 4, { bpm: 70 })
            ] },
          { id: 's2-04', icon: '⏱️', title: 'Ritmo: pausas e contratempo', goal: 'Ler e tocar pausas, colcheias e contratempos.',
            steps: [
              T('Contratempo', '<p>Contando “1 e 2 e”, o <b>contratempo</b> é tocar só nos “e”. Deixa a música com balanço. Pense na pausa como parte do ritmo: ela também é contada.</p>'),
              M('Pausas de semínima', 'G4 R G4 R | A4 R A4 R | B4 A4 G4 R | G4:4', 80),
              M('Contratempo', 'R:1/2 G4:1/2 R:1/2 G4:1/2 R:1/2 A4:1/2 R:1/2 A4:1/2 | R:1/2 B4:1/2 R:1/2 B4:1/2 G4:2', 76, '<p>Bata o pé nos números e toque no “e”.</p>'),
              M('Ritmo misto', 'G4:1/2 A4:1/2 B4 R B4:1/2 C5:1/2 | D5:3/2 C5:1/2 B4:2 | A4:1/2 B4:1/2 A4 G4 R | G4:4', 80),
              Q('Contratempo é tocar…', ['nos “e”, entre os tempos', 'só no tempo 1', 'nos números', 'sem metrônomo']),
              Q('Quantos tempos tem a pausa de semínima?', ['1', '2', '½', '4'])
            ] },
          { id: 's2-05', icon: '♯', title: 'Acidentes: Fá♯, Si♭ e Dó♯', goal: 'Tocar as notas alteradas mais comuns e as escalas de Sol e Fá.',
            steps: [
              F(['F#4', 'Bb4', 'C#5', 'G#4'], 'Novas digitações', '<p><b>Fá♯</b>: 1-2-3 + dedo 5 (o médio direito). <b>Si♭</b>: dedo 1 + a chavinha “bis” logo abaixo dele (o indicador cobre as duas). <b>Dó♯</b>: tudo aberto. <b>Sol♯</b>: 1-2-3 + mínimo esquerdo na chave de Sol♯.</p><p>♯ sobe meio tom, ♭ desce meio tom.</p>'),
              M('Escala de Sol maior (um ♯: Fá♯)', 'G4 A4 B4 C5 | D5 E5 F#5 G5 | G5 F#5 E5 D5 | C5 B4 A4 G4', 80),
              M('Escala de Fá maior (um ♭: Si♭)', 'F4 G4 A4 Bb4 | C5 D5 E5 F5 | F5 E5 D5 C5 | Bb4 A4 G4 F4', 80),
              Q('Qual nota é esta?', ['Fá♯', 'Fá', 'Mi', 'Sol'], null, { sax: 'F#4' }),
              Q('Na escala de Sol maior, qual nota é alterada?', ['Fá♯', 'Si♭', 'Dó♯', 'Nenhuma']),
              Q('Para o Si♭ com a chave “bis”, o indicador…', ['cobre a chave 1 e a bis juntas', 'aperta só a bis', 'aperta a chave de oitava', 'fica levantado'])
            ] },
          { id: 's2-06', icon: '🔁', title: 'Transposição: o sax alto em Mi♭', goal: 'Entender por que o sax lê uma nota e soa outra.',
            steps: [
              T('Instrumento transpositor', `<p>O sax alto é afinado em <b>Mi♭</b>: quando você lê e toca um <b>Dó</b>, sai o som de um <b>Mi♭</b> (do piano), uma <b>sexta maior abaixo</b>.</p>
<ul><li>Para tocar junto com piano, violão ou cantor, a nota escrita para sax alto fica <b>uma sexta maior acima</b> (ou uma terça menor abaixo) do som real.</li><li>Atalho: <b>som real + 9 semitons = nota escrita</b>. Ex.: o violão está em Dó → o sax lê em <b>Lá</b>.</li><li>Fá♯ escrito = Lá real (440 Hz): por isso afinamos pelo Fá♯.</li></ul>
<table class="tbl"><tr><th>Tom real (piano)</th><td>C</td><td>F</td><td>Bb</td><td>Eb</td><td>G</td><td>D</td></tr><tr><th>Escrito para sax alto</th><td>A</td><td>D</td><td>G</td><td>C</td><td>E</td><td>B</td></tr></table>`),
              Q('O violão toca uma música em Dó. Em que tom o sax alto lê?', ['Lá', 'Mi♭', 'Fá', 'Dó']),
              Q('Um Dó escrito no sax alto soa…', ['Mi♭', 'Dó', 'Lá', 'Si♭']),
              Q('Ouça: a primeira nota é o Dó escrito tocado no sax. A segunda é um Mi♭ de piano. Elas soam…', ['iguais', 'diferentes'], null, { play: { notes: ['C5'], concert: ['Eb4'] } }),
              Q('Uma banda toca blues em Si♭ (real). O sax alto toca em…', ['Sol', 'Si♭', 'Dó', 'Ré']),
              Q('Por que afinamos pelo Fá♯ escrito?', ['Porque ele soa Lá 440 Hz', 'Porque é a nota mais fácil', 'Porque é a mais grave', 'Por tradição, sem motivo'])
            ] },
          { id: 's2-07', icon: '〰️', title: 'Legato e staccato', goal: 'Ligar notas e destacá-las de propósito.',
            steps: [
              T('Duas articulações', '<ul><li><b>Legato</b> (ligadura, a curva sobre as notas): só a primeira nota é articulada com a língua; as outras mudam só com os dedos, com o ar contínuo.</li><li><b>Staccato</b> (ponto sobre a nota): nota curta. A língua volta à palheta logo depois do “tu”, cortando o som (“tut”).</li></ul>'),
              M('Legato: ligue tudo', 'G4:1/2 A4:1/2 B4:1/2 C5:1/2 D5:1/2 C5:1/2 B4:1/2 A4:1/2 | G4:4', 70, '<p>Uma única articulação no começo. Os dedos se movem juntos e rápidos, o ar não para.</p>'),
              M('Staccato', 'G4:1/4 R:3/4 A4:1/4 R:3/4 B4:1/4 R:3/4 C5:1/4 R:3/4 | D5:1/4 R:3/4 B4:1/4 R:3/4 G4:2', 80, '<p>Curtinho e leve.</p>'),
              Q('No legato, quantas notas são articuladas com a língua?', ['Só a primeira', 'Todas', 'Nenhuma', 'Uma sim, outra não']),
              P('Escala com articulações', '<p>Escala de Sol: primeiro toda em legato, depois toda em staccato, depois 2 ligadas e 2 destacadas.</p>', 4, { bpm: 70 })
            ] },
          { id: 's2-08', icon: '🔊', title: 'Dinâmica e afinação', goal: 'Tocar piano e forte sem desafinar.',
            homework: 'Notas longas com crescendo e diminuendo, olhando o afinador.',
            steps: [
              T('Dinâmica', '<p><b>p</b> (piano) = suave · <b>mf</b> = médio · <b>f</b> (forte) = forte. <b>Crescendo</b> (&lt;) = aumentando, <b>diminuendo</b> (&gt;) = diminuindo.</p><p>Cuidado: no piano o sax tende a desafinar <b>para cima</b> (você aperta o lábio) e no forte <b>para baixo</b>. Controle com o apoio de ar, não com a mordida.</p>'),
              { t: 'tuner', title: 'Afine o seu sax', target: 'F#5', html: '<p>Aqueça o sax tocando por 2 minutos. Toque o <b>Fá♯ agudo escrito</b> (chave de oitava + 1-2-3 + 5) e ajuste a boquilha: se estiver baixo (♭), empurre a boquilha para dentro; se estiver alto (♯), puxe para fora.</p>' },
              P('Notas longas com dinâmica', '<p>Em Sol, Ré agudo e Si: 8 tempos começando piano, crescendo até forte e voltando. Mantenha a agulha do afinador estável.</p>', 5, { bpm: 60 }),
              Q('Tocando piano, o sax tende a ficar…', ['mais agudo (alto)', 'mais grave (baixo)', 'igual', 'sem som']),
              Q('Para corrigir um sax baixo (♭), a boquilha deve…', ['entrar mais no tudel', 'sair um pouco', 'ficar onde está', 'ser trocada'])
            ] },
          { id: 's2-09', icon: '🎺', title: 'Música: When the Saints Go Marching In', goal: 'Tocar um clássico tradicional com saltos e notas longas.',
            steps: [
              T('A música', '<p>Melodia tradicional americana (domínio público), muito tocada em bandas de jazz de New Orleans. Aqui em Sol para sax alto. Ela começa em <b>anacruse</b>: as três primeiras notas vêm antes do primeiro tempo forte.</p>'),
              M('When the Saints (em Sol)', 'R G4 B4 C5 | D5:4 | R G4 B4 C5 | D5:4 | R G4 B4 C5 | D5:2 B4:2 | G4:2 B4:2 | A4:4 | R B4 B4 A4 | G4:3 G4 | B4:2 D5 D5 | C5:4 | R B4 C5 D5 | B4:2 G4:2 | A4:2 G4:2 | G4:4', 110),
              P('Toque com a demonstração', '<p>Ouça uma vez, depois toque junto. Respire nas pausas.</p>', 5, { bpm: 100 }),
              Q('Anacruse é…', ['notas que vêm antes do primeiro tempo forte', 'a última nota da música', 'uma nota longa', 'uma pausa']),
              Q('Revisão do nível: o sax alto é afinado em…', ['Mi♭', 'Si♭', 'Dó', 'Fá']),
              Q('Revisão do nível: qual nota é esta?', ['Si♭', 'Si', 'Lá', 'Dó'], null, { sax: 'Bb4' })
            ] }
        ]
      },
      {
        id: 's3', short: 'Nível 3', title: 'Nível 3 · Intermediário', desc: 'Escalas e tonalidades, cromática, chaves de palma, blues, swing, arpejos, vibrato e repertório.',
        lessons: [
          { id: 's3-01', icon: '🔄', title: 'Escalas e o ciclo das quintas', goal: 'Saber as armaduras e tocar Ré e Si♭ maior.',
            steps: [
              T('Armadura de clave', '<p>Os sustenidos ou bemóis no começo da pauta valem para a música inteira. Pelo <b>ciclo das quintas</b>: Dó (nenhum) → Sol (1♯) → Ré (2♯) → Lá (3♯) → Mi (4♯)… e Dó → Fá (1♭) → Si♭ (2♭) → Mi♭ (3♭)…</p><p>Ordem dos sustenidos: <b>Fá Dó Sol Ré Lá Mi Si</b>. Dos bemóis: o contrário, <b>Si Mi Lá Ré Sol Dó Fá</b>.</p>'),
              M('Ré maior (Fá♯ e Dó♯)', 'D4 E4 F#4 G4 | A4 B4 C#5 D5 | D5 C#5 B4 A4 | G4 F#4 E4 D4', 84),
              M('Si♭ maior (Si♭ e Mi♭)', 'Bb3 C4 D4 Eb4 | F4 G4 A4 Bb4 | Bb4 A4 G4 F4 | Eb4 D4 C4 Bb3', 84),
              Q('Quantos sustenidos tem Ré maior?', ['2 (Fá♯ e Dó♯)', '1', '3', 'Nenhum']),
              Q('Qual tonalidade tem 2 bemóis?', ['Si♭ maior', 'Fá maior', 'Mi♭ maior', 'Ré maior']),
              P('Escalas', '<p>Dó, Sol, Ré, Fá e Si♭ maior, uma oitava, colcheias a 70 bpm.</p>', 5, { bpm: 70 })
            ] },
          { id: 's3-02', icon: '🌈', title: 'A escala cromática', goal: 'Tocar todos os semitons do grave ao agudo.',
            steps: [
              T('Cromática', '<p>Todos os 12 semitons em sequência. Ótima para os dedos e para conhecer o sax inteiro. Mantenha o som igual em todas as notas e os dedos perto das chaves.</p>'),
              M('Cromática, 1ª oitava', 'D4:1/2 Eb4:1/2 E4:1/2 F4:1/2 F#4:1/2 G4:1/2 G#4:1/2 A4:1/2 | Bb4:1/2 B4:1/2 C5:1/2 C#5:1/2 D5:2', 80),
              M('Cromática, 2ª oitava', 'D5:1/2 Eb5:1/2 E5:1/2 F5:1/2 F#5:1/2 G5:1/2 G#5:1/2 A5:1/2 | Bb5:1/2 B5:1/2 C6:1/2 C#6:1/2 D6:2', 80),
              Q('Quantos semitons há numa oitava?', ['12', '7', '8', '5']),
              P('Cromática completa', '<p>Do Si♭ grave ao Ré agudo, subindo e descendo, devagar e limpo.</p>', 4, { bpm: 60 })
            ] },
          { id: 's3-03', icon: '✋', title: 'Chaves de palma: Ré a Fá agudíssimos', goal: 'Tocar as notas mais agudas da extensão normal.',
            steps: [
              F(['D6', 'Eb6', 'E6', 'F6'], 'Chaves de palma', '<p>Ficam do lado da mão esquerda, apertadas com a <b>palma</b> perto do indicador. Ré: chave de oitava + palma D. Mi♭: + palma E♭. Mi: + chave lateral E (mão direita). Fá: + palma F.</p><p>Use ar rápido e mantenha a garganta aberta; não morda.</p>'),
              M('Subindo até o Fá', 'C6:2 C#6:2 | D6:2 Eb6:2 | E6:2 F6:2 | F6:4', 60),
              Q('Com que parte da mão se apertam as chaves de palma?', ['Com a palma da mão esquerda', 'Com o polegar direito', 'Com o mínimo', 'Com a boca']),
              P('Agudos', '<p>Notas longas de Si agudo a Fá agudíssimo, suaves. Pare se os lábios cansarem.</p>', 3, { bpm: 60, notes: ['D6', 'E6', 'F6'] })
            ] },
          { id: 's3-04', icon: '🎷', title: 'Pentatônica e escala blues', goal: 'Conhecer as escalas do blues e do improviso.',
            homework: 'Toque a escala blues de Sol de cor, em várias velocidades e ritmos.',
            steps: [
              T('Duas escalas', '<p><b>Pentatônica menor</b> de Sol: Sol, Si♭, Dó, Ré, Fá. <b>Escala blues</b> = pentatônica + a <b>blue note</b> (Dó♯/Ré♭): Sol, Si♭, Dó, Dó♯, Ré, Fá, Sol.</p><p>Sol blues escrito para sax alto = Si♭ blues real, o tom de blues mais comum em banda.</p>'),
              M('Pentatônica menor de Sol', 'G4 Bb4 C5 D5 | F5 G5:2 R | G5 F5 D5 C5 | Bb4 G4:2 R', 80),
              M('Escala blues de Sol', 'G4:1/2 Bb4:1/2 C5:1/2 C#5:1/2 D5:1/2 F5:1/2 G5 | G5:1/2 F5:1/2 D5:1/2 C#5:1/2 C5:1/2 Bb4:1/2 G4', 76),
              M('Frase blues', 'G4:1/2 Bb4:1/2 C5:1/2 C#5:1/2 D5 Bb4 | G4:2 R:2 | D5:1/2 F5:1/2 D5:1/2 C5:1/2 Bb4 G4 | G4:4', 80),
              Q('Qual é a blue note da escala blues de Sol?', ['Dó♯ / Ré♭', 'Si', 'Fá♯', 'Lá']),
              Q('Sol blues escrito no sax alto soa como…', ['Si♭ blues', 'Sol blues', 'Mi♭ blues', 'Dó blues'])
            ] },
          { id: 's3-05', icon: '🕺', title: 'Swing: colcheias de jazz', goal: 'Tocar colcheias “suingadas”.',
            steps: [
              T('O swing', '<p>No jazz, duas colcheias não são iguais: a primeira dura <b>2/3</b> do tempo e a segunda <b>1/3</b> (como uma tercina com as duas primeiras ligadas). Fale “<b>dú</b>-ba <b>dú</b>-ba”.</p><p>Os acentos costumam cair nos contratempos (a nota curta).</p>'),
              M('Colcheias retas (para comparar)', 'G4:1/2 A4:1/2 B4:1/2 C5:1/2 D5:1/2 C5:1/2 B4:1/2 A4:1/2 | G4:2', 100),
              M('As mesmas, com swing', 'G4:2/3 A4:1/3 B4:2/3 C5:1/3 D5:2/3 C5:1/3 B4:2/3 A4:1/3 | G4:2', 100, '<p>Compare com a anterior: o mesmo trecho com balanço.</p>'),
              M('Frase de swing', 'R:2/3 D5:1/3 E5:2/3 D5:1/3 B4:2/3 G4:1/3 A4:2/3 B4:1/3 | G4:2 R:2', 110),
              Q('No swing, a primeira colcheia dura…', ['2/3 do tempo', 'metade do tempo', '1/3 do tempo', 'o tempo inteiro']),
              P('Escalas com swing', '<p>Escala de Sol e escala blues de Sol, com swing, a 90 bpm.</p>', 4, { bpm: 90 })
            ] },
          { id: 's3-06', icon: '🎯', title: 'Articulação de jazz', goal: 'Acentos, ghost notes e o fraseado “doo-dah”.',
            steps: [
              T('Fraseado', '<ul><li>Em colcheias de swing, articule <b>a nota do contratempo</b> e ligue a do tempo (“du-<b>ba</b>”). Muitos professores ensinam: “ligue do tempo para o contratempo”.</li><li><b>Ghost note</b>: nota quase sem som, apenas sugerida com a língua.</li><li><b>Doo e dah</b>: “doo” = nota longa; “dah” = curta com acento. O frasear do jazz imita a fala.</li></ul>'),
              M('Contratempo acentuado', 'R:2/3 G4:1/3 R:2/3 A4:1/3 R:2/3 B4:1/3 R:2/3 D5:1/3 | R:2/3 B4:1/3 G4:2', 110),
              M('Frase com fim curto (“doo-dah”)', 'D5:2/3 E5:1/3 D5:2/3 B4:1/3 G4:2/3 A4:1/3 B4:1/2 R:1/2 | A4:1/2 R:3/2 R:2', 110),
              Q('Em swing, qual colcheia costuma ser articulada com a língua?', ['A do contratempo', 'A do tempo', 'Nenhuma', 'Todas com força']),
              P('Fraseado', '<p>Toque a escala blues com swing articulando só os contratempos.</p>', 4, { bpm: 100 })
            ] },
          { id: 's3-07', icon: '🔺', title: 'Arpejos: maior, menor e com sétima', goal: 'Tocar as notas dos acordes.',
            steps: [
              T('Arpejo', '<p>Arpejo = notas de um acorde tocadas uma de cada vez. <b>Maior</b>: 1-3-5 (Dó Mi Sol). <b>Menor</b>: 1-♭3-5 (Dó Mi♭ Sol). <b>Com sétima (dominante)</b>: 1-3-5-♭7 (Sol Si Ré Fá). Improvisar bem é saber onde estão as notas dos acordes.</p>'),
              M('Arpejos maiores', 'C4 E4 G4 C5 | G4 E4 C4:2 | G4 B4 D5 G5 | D5 B4 G4:2', 84),
              M('Arpejos menores e com sétima', 'A4 C5 E5 A5 | E5 C5 A4:2 | G4 B4 D5 F5 | D5 B4 G4:2', 84),
              Q('Ouça: o arpejo é maior ou menor?', ['Menor', 'Maior'], null, { play: { concert: ['C4', 'Eb4', 'G4'] } }),
              Q('Ouça: o arpejo é maior ou menor?', ['Maior', 'Menor'], null, { play: { concert: ['F4', 'A4', 'C5'] } }),
              Q('Quais as notas do arpejo de Sol com sétima (G7)?', ['Sol, Si, Ré, Fá', 'Sol, Si♭, Ré, Fá', 'Sol, Si, Ré, Fá♯', 'Sol, Dó, Mi'])
            ] },
          { id: 's3-08', icon: '〽️', title: 'Vibrato e expressão', goal: 'Fazer vibrato com a mandíbula.',
            homework: 'Notas longas com vibrato medido: 2, 3 e 4 ondulações por tempo.',
            steps: [
              T('Vibrato de mandíbula', '<p>Mova a mandíbula suavemente para baixo e para cima, como quem diz “uá-uá-uá” sem abrir a boca. A nota oscila um pouco abaixo e volta. Comece <b>medido</b> com o metrônomo (2 ondas por tempo, depois 3 e 4); com o tempo, fica natural.</p><p>No jazz e no pop, o vibrato costuma entrar <b>no fim</b> das notas longas.</p>'),
              M('Nota longa (ouça o vibrato da demonstração)', 'G4:4 | B4:4 | D5:4', 60),
              P('Vibrato medido', '<p>Metrônomo a 60. Em Sol: 4 tempos com 2 ondas por tempo, 4 tempos com 3, 4 tempos com 4. Repita em Si e Ré agudo.</p>', 5, { bpm: 60 }),
              Q('O vibrato no sax é feito principalmente com…', ['a mandíbula', 'os dedos', 'o diafragma batendo', 'a cabeça']),
              Q('No jazz, onde o vibrato costuma aparecer?', ['No fim das notas longas', 'Em todas as notas curtas', 'Só no começo', 'Nunca'])
            ] },
          { id: 's3-09', icon: '🎶', title: 'Repertório: Greensleeves', goal: 'Tocar uma melodia expressiva em 3/4 com acidentes.',
            steps: [
              T('Greensleeves', '<p>Canção inglesa tradicional (domínio público), em <b>Lá menor</b> e compasso <b>3/4</b>. Use legato, dinâmica e vibrato no fim das notas longas. Atenção ao <b>Sol♯</b>.</p>'),
              M('Greensleeves (1ª parte)', 'R:2 A4 | C5:2 D5 | E5:3/2 F5:1/2 E5 | D5:2 B4 | G4:3/2 A4:1/2 B4 | C5:2 A4 | A4:3/2 G#4:1/2 A4 | B4:2 G#4 | E4:2 A4 | C5:2 D5 | E5:3/2 F5:1/2 E5 | D5:2 B4 | G4:3/2 A4:1/2 B4 | C5:3/2 B4:1/2 A4 | G#4:3/2 F#4:1/2 G#4 | A4:3', 96),
              P('Interpretação', '<p>Toque a melodia inteira 3 vezes: só as notas; depois com legato e respirações marcadas; por fim com dinâmica e vibrato.</p>', 5, { bpm: 80 }),
              Q('Em 3/4, quantos tempos há em cada compasso?', ['3', '4', '2', '6']),
              Q('Revisão do nível: a escala blues de Sol tem…', ['Sol, Si♭, Dó, Dó♯, Ré, Fá', 'Sol, Lá, Si, Ré, Mi', 'Sol, Si, Ré, Fá', 'Sol, Lá, Si, Dó, Ré, Mi, Fá♯'])
            ] }
        ]
      },
      {
        id: 's4', short: 'Nível 4', title: 'Nível 4 · Avançado', desc: 'Técnica em todas as tonalidades, modos e II–V–I, improviso no blues, efeitos, sobretons, leitura e projeto final.',
        lessons: [
          { id: 's4-01', icon: '🏃', title: 'Técnica: escalas em terças e padrões', goal: 'Ganhar agilidade com padrões nas escalas.',
            steps: [
              T('Padrões', '<p>Tocar a escala em <b>terças</b> (1-3, 2-4, 3-5…) e em <b>grupos de 4</b> (1-2-3-4, 2-3-4-5…) desenvolve dedos e ouvido. Faça em todas as tonalidades que já conhece, sempre com metrônomo.</p>'),
              M('Dó maior em terças', 'C4:1/2 E4:1/2 D4:1/2 F4:1/2 E4:1/2 G4:1/2 F4:1/2 A4:1/2 | G4:1/2 B4:1/2 A4:1/2 C5:1/2 B4:1/2 D5:1/2 C5', 88),
              M('Sol maior em grupos de 4', 'G4:1/2 A4:1/2 B4:1/2 C5:1/2 A4:1/2 B4:1/2 C5:1/2 D5:1/2 | B4:1/2 C5:1/2 D5:1/2 E5:1/2 C5:1/2 D5:1/2 E5:1/2 F#5:1/2 | G5:2', 88),
              P('Padrões em várias tonalidades', '<p>Terças em Dó, Sol, Fá e Ré maior. Comece a 60 bpm e suba 4 bpm por dia.</p>', 6, { bpm: 60 }),
              Q('Escala em terças: depois de Dó-Mi vem…', ['Ré-Fá', 'Mi-Sol', 'Dó-Ré', 'Fá-Lá'])
            ] },
          { id: 's4-02', icon: '🧠', title: 'Modos e a cadência II–V–I', goal: 'Saber qual escala usar em cada acorde.',
            steps: [
              T('Acorde → escala', `<p>Na cadência <b>II–V–I</b> (escrita para sax em Sol: <b>Am7 – D7 – Gmaj7</b>), as três escalas usam as mesmas notas de Sol maior, mas começando em notas diferentes:</p>
<ul><li>Am7 → <b>Lá dórico</b> (Lá a Lá com as notas de Sol maior)</li><li>D7 → <b>Ré mixolídio</b> (Ré a Ré)</li><li>Gmaj7 → <b>Sol jônio</b> (a própria escala maior)</li></ul><p>Na prática: mire nas <b>notas do acorde</b> (arpejos) nos tempos fortes, principalmente a terça e a sétima.</p>`),
              M('Arpejos do II–V–I em Sol', 'A4 C5 E5 G5 | F#5 D5 C5 A4 | G4 B4 D5 F#5 | G5:4', 92, '<p>Am7 – D7 – Gmaj7. Repare na passagem suave: Sol (7ª do Am7) → Fá♯ (3ª do D7).</p>'),
              M('Linha guia: terças e sétimas', 'C5:2 G5:2 | F#5:2 C5:2 | B4:2 F#5:2 | B4:4', 72),
              Q('Sobre o acorde D7, qual modo de Sol maior se usa?', ['Ré mixolídio', 'Ré dórico', 'Ré jônio', 'Ré lídio']),
              Q('Quais notas mais definem o som de um acorde?', ['A terça e a sétima', 'A fundamental e a quinta', 'A nona e a 11ª', 'Só a fundamental'])
            ] },
          { id: 's4-03', icon: '🔥', title: 'Improvisando no blues', goal: 'Improvisar sobre os 12 compassos do blues.',
            homework: 'Grave-se improvisando 3 voltas do blues em Sol com o metrônomo. Ouça e anote o que gostou.',
            steps: [
              T('O blues para sax alto', `<p>Blues em Si♭ (o tom da banda) = blues em <b>Sol</b> escrito para sax alto:</p>
<table class="tbl"><tr><td>G7</td><td>C7</td><td>G7</td><td>G7</td></tr><tr><td>C7</td><td>C7</td><td>G7</td><td>E7</td></tr><tr><td>Am7</td><td>D7</td><td>G7</td><td>D7</td></tr></table>
<p>Use a escala blues de Sol em todo o blues e, aos poucos, mire nas notas dos acordes. Pense em <b>pergunta e resposta</b>: uma frase curta, uma pausa, uma variação.</p>`),
              M('Riff (motivo)', 'R:2/3 G4:1/3 Bb4:2/3 C5:1/3 C#5:2/3 D5:1/3 R | R:2/3 F5:1/3 D5:2/3 C5:1/3 G4 R', 120, '<p>Repita o mesmo riff sobre G7 e sobre C7: o som muda junto com o acorde.</p>'),
              M('Frase com terças dos acordes', 'B4:2 R:2 | E5:2 R:2 | B4 D5 G5 F5 | D5:4', 100, '<p>Si é a terça de G7; Mi é a terça de C7. Mudar de Si para Mi quando o acorde muda soa “dentro”.</p>'),
              P('Improvise', '<p>Metrônomo a 100. Conte os 12 compassos e improvise com a escala blues. Use pausas!</p>', 6, { bpm: 100 }),
              Q('O blues em Si♭ (real) é escrito para sax alto em…', ['Sol', 'Si♭', 'Dó', 'Mi♭']),
              Q('Qual é a terça do acorde C7?', ['Mi', 'Mi♭', 'Sol', 'Si♭'])
            ] },
          { id: 's4-04', icon: '🎭', title: 'Efeitos: growl, bend, glissando e subtone', goal: 'Usar os efeitos que dão personalidade ao som.',
            steps: [
              T('Efeitos', `<ul><li><b>Subtone</b>: som suave e “aerado” das baladas. Menos boquilha na boca, lábio relaxado, ar lento; funciona melhor no grave.</li>
<li><b>Bend</b> (ou “scoop”): comece a nota um pouco abaixo relaxando a mandíbula e suba até a afinação.</li><li><b>Fall</b>: no fim da nota, deixe cair o som rapidamente.</li>
<li><b>Glissando</b>: escorregue rapidamente pelas notas entre duas alturas.</li><li><b>Growl</b>: cante ou faça um rosnado na garganta enquanto toca; o som fica áspero (rock e R&amp;B).</li></ul>
<p>Use com moderação: efeito demais cansa quem ouve.</p>`),
              P('Subtone e bends', '<p>Notas longas em subtone de Ré grave até Si♭ grave. Depois scoops em Si, Ré e Sol agudo.</p>', 4, { bpm: 60 }),
              P('Growl e fall', '<p>Toque a frase blues da aula 3.4 com growl na nota longa e um fall no final.</p>', 3, { bpm: 80 }),
              Q('O subtone funciona melhor…', ['no registro grave', 'nas chaves de palma', 'no altíssimo', 'em staccato']),
              Q('O growl é feito…', ['vocalizando na garganta enquanto toca', 'mordendo a palheta', 'com a chave de oitava', 'com o mínimo'])
            ] },
          { id: 's4-05', icon: '✨', title: 'Sobretons e introdução ao altíssimo', goal: 'Controlar a garganta e a língua para o registro extremo.',
            steps: [
              T('Sobretons (overtones)', '<p>Com o dedilhado do <b>Si♭ grave</b>, sem chave de oitava, dá para tocar várias notas só mudando a posição da língua e da garganta (como em “i-ê-a-ô-u”): Si♭ grave, Si♭ uma oitava acima, Fá, Si♭, Ré…</p><p>Isso treina o controle do ar e é a base do <b>altíssimo</b> (notas acima do Fá agudo), que usa dedilhados especiais. Vá devagar: altíssimo leva meses.</p>'),
              P('Sobretons', '<p>Dedilhado de Si♭ grave: toque a nota fundamental e tente o 1º sobretom (oitava) só com a garganta. Depois compare com o Si♭ “normal” da chave de oitava e tente deixar iguais. Faça também com Si e Dó graves.</p>', 6, { notes: ['Bb3', 'Bb4'] }),
              Q('Sobretons são feitos…', ['mantendo o dedilhado e mudando a garganta e a língua', 'trocando a palheta', 'apertando mais a boquilha', 'com a chave de oitava']),
              Q('O altíssimo são notas…', ['acima do Fá agudo', 'abaixo do Si♭ grave', 'sem som', 'só da clarineta'])
            ] },
          { id: 's4-06', icon: '👀', title: 'Leitura à primeira vista e síncopes', goal: 'Ler ritmos sincopados com segurança.',
            steps: [
              T('Como ler à primeira vista', '<ol><li>Antes de tocar, olhe a <b>armadura</b>, o <b>compasso</b> e o andamento.</li><li>Procure padrões: escalas, arpejos, ritmos repetidos.</li><li>Leia ritmo antes da nota: bata o ritmo com a mão.</li><li>Não pare para corrigir: mantenha o tempo.</li></ol><p><b>Síncope</b>: nota que começa no contratempo e se estende sobre o tempo seguinte.</p>'),
              M('Síncopes', 'G4:1/2 A4 B4:1/2 R:1/2 A4:3/2 | G4:1/2 B4 D5:1/2 R:1/2 B4:3/2 | A4:1/2 C5 E5:1/2 D5 C5 | B4:4', 90),
              M('Leitura: estudo original', 'D5:1/2 B4:1/2 G4 A4:1/2 B4 C5:1/2 | D5:3/2 E5:1/2 D5 R | C5:1/2 A4:1/2 F#4 G4:1/2 A4 B4:1/2 | G4:3 R', 96),
              Q('A primeira coisa a olhar antes de ler é…', ['a armadura e o compasso', 'a última nota', 'o título', 'nada, já começa']),
              Q('Se errar uma nota lendo, você deve…', ['seguir sem parar o tempo', 'voltar do começo', 'parar e conferir', 'tocar mais devagar só aquele trecho'])
            ] },
          { id: 's4-07', icon: '💬', title: 'Linguagem do jazz: licks no II–V–I', goal: 'Aprender e transpor frases prontas.',
            homework: 'Aprenda um lick de cor e toque-o em 3 tonalidades diferentes.',
            steps: [
              T('Licks', '<p>Músicos de jazz aprendem frases (licks) e as usam como vocabulário, transpondo para todos os tons. As frases abaixo são originais e usam aproximações cromáticas, notas de acorde nos tempos fortes e resolução na terça do acorde final.</p>'),
              M('Lick 1 (em Sol)', 'C5:2/3 B4:1/3 A4:2/3 G4:1/3 F#4:2/3 A4:1/3 C5:2/3 E5:1/3 | D5:2/3 C5:1/3 A4:2/3 F#4:1/3 B4:2', 120, '<p>Am7 → D7 → Gmaj7. Termina no Si, a terça de Sol.</p>'),
              M('Lick 2 (com cromatismo)', 'E5:2/3 D5:1/3 C5:2/3 B4:1/3 Bb4:2/3 A4:1/3 G4:2/3 F#4:1/3 | A4:2/3 C5:1/3 Eb5:2/3 D5:1/3 B4:2', 120),
              M('Lick 1 transposto para Dó', 'F5:2/3 E5:1/3 D5:2/3 C5:1/3 B4:2/3 D5:1/3 F5:2/3 A5:1/3 | G5:2/3 F5:1/3 D5:2/3 B4:1/3 E5:2', 120, '<p>O mesmo desenho uma quarta acima: Dm7 → G7 → Cmaj7.</p>'),
              Q('Os licks de jazz costumam resolver…', ['numa nota do acorde, como a terça', 'em qualquer nota', 'sempre na fundamental grave', 'numa pausa longa']),
              P('Licks', '<p>Decore o Lick 1. Toque em Sol, depois em Dó e em Fá.</p>', 5, { bpm: 90 })
            ] },
          { id: 's4-08', icon: '🎤', title: 'Tocando em grupo e com playback', goal: 'Tocar junto com outras pessoas, afinado e no tempo.',
            steps: [
              T('Em grupo', '<ul><li>Afine com a banda (pela nota do piano ou baixo), com o sax aquecido.</li><li>Quem toca o tema geralmente é o sax: projete o som. No acompanhamento (backgrounds), toque mais suave.</li><li>Ouça o baterista e o baixista: eles são o seu metrônomo.</li><li>Combine a forma antes: introdução, tema, solos, tema, final.</li><li>Sem banda? Procure <b>playbacks</b> (“backing tracks”) de blues em Si♭ ou de II–V–I: estude com eles.</li></ul>'),
              Q('Uma música está em Fá (real). O sax alto lê em…', ['Ré', 'Fá', 'Si♭', 'Lá']),
              Q('Num blues de banda, a forma mais comum de organizar é…', ['tema, solos, tema', 'só solos', 'só o tema uma vez', 'final, tema, introdução']),
              P('Playback', '<p>Coloque um playback de blues em Si♭ (som real) e toque a escala blues de Sol (escrito) e os riffs das aulas anteriores por cima.</p>', 6)
            ] },
          { id: 's4-09', icon: '🏆', title: 'Projeto final', goal: 'Montar um repertório e uma rotina de estudo.',
            steps: [
              T('Seu repertório', '<p>Escolha <b>3 músicas</b>: uma balada (para som, subtone e vibrato), um blues (para improviso) e uma música brasileira ou pop que você goste. Transponha a melodia para o sax alto se a partitura for “em Dó” (som real + 9 semitons). Grave e ouça.</p><p>Rotina diária sugerida: 5 min de notas longas, 5 de escalas e padrões, 10 de repertório e 5 de improviso.</p>'),
              P('Rotina completa', '<p>Faça a rotina inteira hoje com o metrônomo.</p>', 6, { bpm: 72 }),
              Q('Revisão: qual nota é esta?', ['Fá♯', 'Sol', 'Fá', 'Mi'], null, { sax: 'F#5' }),
              Q('Revisão: Dó escrito no sax alto soa…', ['Mi♭', 'Dó', 'Si♭', 'Lá']),
              Q('Revisão: o modo para o acorde dominante (V7) é…', ['mixolídio', 'dórico', 'jônio', 'eólio']),
              Q('Revisão: no swing, a colcheia mais longa é…', ['a primeira', 'a segunda', 'as duas são iguais']),
              Q('Revisão: o exercício diário mais importante do saxofonista é…', ['notas longas', 'tocar rápido', 'só tocar músicas', 'altíssimo'])
            ] }
        ]
      }
    ]
  });
})();
