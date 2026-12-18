// Nível B1 — Intermediário (mesmo formato do a1.js)
window.COURSE = window.COURSE || { levels: [] };
COURSE.levels.push({
  id: 'B1',
  title: 'B1 · Intermediário',
  desc: 'Dar opiniões, fazer hipóteses, narrar com detalhes, entender textos sobre a vida na Itália e se preparar para a prova de cidadania.',
  units: [
    {
      id: 'b1u1', title: 'Desejos e conselhos: o CONDIZIONALE',
      goal: 'Pedir com cortesia, expressar desejos e dar conselhos.',
      vocab: `mi piacerebbe|eu gostaria
potresti...?|você poderia...?
dovresti|você deveria
sarebbe meglio|seria melhor
il consiglio|o conselho
il desiderio|o desejo
la proposta|a proposta
volentieri|com prazer
il sogno|o sonho
cambiare lavoro|mudar de emprego
avere voglia di|estar com vontade de
al posto tuo|no seu lugar`,
      grammar: { title: 'Condizionale presente', explain: `
<table><tr><th>parlare</th><th>prendere</th><th>partire</th></tr>
<tr><td>parl<b>erei</b></td><td>prend<b>erei</b></td><td>part<b>irei</b></td></tr>
<tr><td>parl<b>eresti</b></td><td>prend<b>eresti</b></td><td>part<b>iresti</b></td></tr>
<tr><td>parl<b>erebbe</b></td><td>prend<b>erebbe</b></td><td>part<b>irebbe</b></td></tr>
<tr><td>parl<b>eremmo</b></td><td>prend<b>eremmo</b></td><td>part<b>iremmo</b></td></tr>
<tr><td>parl<b>ereste</b></td><td>prend<b>ereste</b></td><td>part<b>ireste</b></td></tr>
<tr><td>parl<b>erebbero</b></td><td>prend<b>erebbero</b></td><td>part<b>irebbero</b></td></tr></table>
<p>Os mesmos radicais irregulares do futuro: <b>sarei, avrei, andrei, farei, potrei, dovrei, vorrei, verrei, vedrei, berrei</b>.</p>
<p>Usos: <b>cortesia</b> (<i>Potrebbe aiutarmi?</i>), <b>desejo</b> (<i>Mi piacerebbe vivere a Bologna</i>), <b>conselho</b> (<i>Dovresti riposare. Al posto tuo, studierei di più.</i>), <b>notícia não confirmada</b> (<i>Secondo il giornale, il governo cambierebbe la legge</i>).</p>` },
      ex: `___ un caffè, per favore. (volere, io)|Vorrei|Voglio,Volerei
Mi ___ vivere in Toscana. (piacere)|piacerebbe|piacerei,piace
Al posto tuo ___ con il direttore. (parlare, io)|parlerei|parlarei,parlo
Dovresti ___ di più. (dormire)|dormire|dormiresti,dormi
___ chiudere la finestra? (potere, tu)|Potresti|Potrai,Poteresti
Noi ___ volentieri alla festa. (venire)|verremmo|veniremmo,verremo
Sarebbe ___ partire presto.|meglio|migliore,buono
Loro ___ cambiare casa. (volere)|vorrebbero|vorrebbe,vorranno
Signora, ___ firmare qui? (potere, Lei)|potrebbe|potresti,può essere
Tu cosa ___ al mio posto? (fare)|faresti|farai,faceresti`,
      dialogue: `Filipe: Giulia, posso chiederti un consiglio?
Giulia: Certo, dimmi.
Filipe: Mi hanno offerto un lavoro a Milano, ma dovrei trasferirmi entro un mese.
Giulia: E tu cosa vorresti fare?
Filipe: Mi piacerebbe accettare, ma mia moglie preferirebbe restare qui.
Giulia: Al posto tuo ne parlerei con calma con lei. Potreste provare per sei mesi.
Filipe: Hai ragione, sarebbe una buona soluzione.
Giulia: E poi, Milano non è così lontana!`,
      talk: `Peça educadamente a um funcionário que te ajude.|Potrebbe aiutarmi, per favore?|potrebbe,aiutarmi
Diga que gostaria de morar na Itália.|Mi piacerebbe vivere in Italia.|mi piacerebbe
Dê um conselho: você deveria estudar mais.|Dovresti studiare di più.|dovresti
Diga o que faria no lugar do amigo.|Al posto tuo accetterei il lavoro.|al posto tuo`,
      sent: `Vorrei prenotare un tavolo|Eu gostaria de reservar uma mesa
Mi piacerebbe imparare a cucinare|Eu gostaria de aprender a cozinhar
Dovresti andare dal medico|Você deveria ir ao médico
Potrebbe ripetere, per favore?|O senhor poderia repetir, por favor?
Sarebbe meglio aspettare|Seria melhor esperar
Al posto tuo non direi niente|No seu lugar eu não diria nada`
    },
    {
      id: 'b1u2', title: 'Comparar: comparativos e superlativos',
      goal: 'Comparar cidades, pessoas e estilos de vida.',
      vocab: `più ... di|mais ... que
meno ... di|menos ... que
così ... come / tanto ... quanto|tão ... quanto
migliore|melhor (adjetivo)
meglio|melhor (advérbio)
peggiore / peggio|pior
maggiore / minore|maior / menor (mais velho / mais novo)
il traffico|o trânsito
tranquillo|tranquilo
caotico|caótico
il costo della vita|o custo de vida
la qualità della vita|a qualidade de vida`,
      grammar: { title: 'Comparativos e superlativos', explain: `
<p><b>Più/meno ... di</b> com substantivos e pronomes: <i>Roma è più grande di Firenze.</i> <b>Più/meno ... che</b> comparando dois adjetivos, verbos ou preposições: <i>È più bello che utile. Meglio tardi che mai. Fa più freddo a Milano che a Napoli.</i></p>
<p><b>Igualdade</b>: <i>(così) ... come</i> / <i>(tanto) ... quanto</i>.</p>
<p><b>Superlativo relativo</b>: <i>il più / il meno ... di</i>: <i>È la città più bella d'Italia.</i> <b>Absoluto</b>: <i>-issimo</i>: <i>bellissimo, carissimo</i>.</p>
<p>Irregulares: buono → <b>migliore</b> → <b>ottimo</b>; cattivo → <b>peggiore</b> → <b>pessimo</b>; bene → <b>meglio</b>; male → <b>peggio</b>.</p>` },
      ex: `Milano è più grande ___ Bologna.|di|che,come
È più facile parlare ___ scrivere.|che|di,come
Marco è alto ___ suo fratello.|come|di,che
Questa pizza è ___ di quella. (buono +)|migliore|più buona di,meglio
Oggi mi sento ___ di ieri. (bene +)|meglio|migliore,più bene
Roma è la città ___ grande d'Italia.|più|meno di,molto
Il film è stato ___. (bello, superlativo absoluto)|bellissimo|bellisimo,molto bellissimo
Mio fratello ___ ha 40 anni. (mais velho)|maggiore|maggiore di,più grande di
In campagna la vita è meno caotica ___ in città.|che|di,come
Questo ristorante è ___: non ci torno più! (cattivo, absoluto)|pessimo|peggiore,cattivissimo,peggio`,
      dialogue: `Giulia: Allora, preferisci Milano o Bologna?
Filipe: Milano è più dinamica, ma Bologna è meno cara e più tranquilla.
Giulia: Secondo me a Bologna si mangia meglio che a Milano.
Filipe: Sono d'accordo! Ma a Milano ci sono più opportunità di lavoro.
Giulia: Vero. E il traffico?
Filipe: Il traffico a Milano è peggiore, ma i mezzi pubblici sono ottimi.
Giulia: Quindi?
Filipe: Per la qualità della vita, scelgo Bologna. È la città più vivibile che conosco.`,
      talk: `Compare sua cidade com Roma.|San Paolo è più grande di Roma, ma Roma è più antica.|più,di
Diga que hoje você está melhor que ontem.|Oggi sto meglio di ieri.|meglio
Diga qual é o melhor restaurante da sua cidade.|Il ristorante migliore della mia città è...|migliore
Diga que o italiano é tão bonito quanto o português.|L'italiano è bello come il portoghese.|come`,
      sent: `Roma è più antica di Milano|Roma é mais antiga que Milão
Il costo della vita è meno alto al sud|O custo de vida é menos alto no sul
Questa è la casa più bella della via|Esta é a casa mais bonita da rua
Oggi sto molto meglio|Hoje estou muito melhor
Il caffè italiano è ottimo|O café italiano é ótimo
È più facile capire che parlare|É mais fácil entender do que falar`
    },
    {
      id: 'b1u3', title: 'Pronomes relativos: CHE, CUI, IL QUALE',
      goal: 'Ligar frases e descrever pessoas e coisas com detalhes.',
      vocab: `la persona|a pessoa
il collega|o colega de trabalho
il quartiere|o bairro
il motivo|o motivo
il modo|o modo
il giorno in cui|o dia em que
la ragione per cui|a razão pela qual
chi|quem (aquele que)
ciò che / quello che|o que (aquilo que)
dove|onde
l'affitto|o aluguel
il vicino di casa|o vizinho`,
      grammar: { title: 'Che, cui, il quale', explain: `
<p><b>Che</b> = que (sujeito ou objeto direto, invariável): <i>Il libro <b>che</b> leggo. La ragazza <b>che</b> parla.</i></p>
<p><b>Cui</b> = que/quem depois de <b>preposição</b>: <i>La città <b>in cui</b> abito. L'amico <b>con cui</b> lavoro. Il motivo <b>per cui</b> studio.</i></p>
<p><b>Il cui / la cui</b> = cujo: <i>Il signore <b>la cui</b> figlia abita qui.</i></p>
<p><b>Il quale, la quale, i quali, le quali</b> substituem che/cui em textos formais: <i>La persona <b>alla quale</b> ho scritto.</i></p>
<p><b>Quello che / ciò che</b> = o que: <i>Non capisco quello che dici.</i> <b>Chi</b> = quem (aquele que): <i>Chi studia, impara.</i></p>` },
      ex: `Il libro ___ leggo è interessante.|che|cui,il quale
La città in ___ abito è piccola.|cui|che,quale
Il collega con ___ lavoro è simpatico.|cui|che,chi
Non capisco ___ dici.|quello che|che,cui
___ studia, supera l'esame.|Chi|Che,Cui
Questo è il motivo per ___ sono qui.|cui|che,quale
La signora ___ figlio è medico abita qui.|il cui|cui,che
L'ufficio ___ devi andare è al primo piano.|in cui|che,dove che
La persona alla ___ ho scritto non ha risposto.|quale|cui,che
Il quartiere ___ vivo è tranquillo.|dove|che,cui`,
      dialogue: `Giulia: Com'è il nuovo appartamento?
Filipe: È in un quartiere che mi piace molto, vicino al parco.
Giulia: E i vicini?
Filipe: Il vicino con cui parlo di più è un signore anziano che ha vissuto in Brasile!
Giulia: Davvero? Che coincidenza!
Filipe: Sì, è la ragione per cui ci capiamo subito. Mi racconta tutto quello che succede nel palazzo.
Giulia: E l'affitto?
Filipe: È la cosa che mi piace meno: è un po' caro.`,
      talk: `Descreva a cidade onde você mora (in cui).|La città in cui abito è grande e caotica.|in cui
Fale de um amigo com quem você trabalha.|Marco è il collega con cui lavoro.|con cui
Diga que não entende o que ele diz.|Non capisco quello che dice.|quello che
Diga o motivo pelo qual estuda italiano.|Il motivo per cui studio italiano è la cittadinanza.|per cui`,
      sent: `La ragazza che parla è mia sorella|A moça que está falando é minha irmã
Il paese in cui sono nato è piccolo|A cidade em que nasci é pequena
L'amico con cui viaggio è italiano|O amigo com quem viajo é italiano
Non ho capito quello che hai detto|Não entendi o que você disse
Chi cerca, trova|Quem procura, acha
È il motivo per cui sono venuto|É o motivo pelo qual vim`
    },
    {
      id: 'b1u4', title: 'Opiniões: o CONGIUNTIVO PRESENTE',
      goal: 'Dar e pedir opiniões, concordar e discordar.',
      vocab: `penso che|acho que
credo che|creio que
secondo me|na minha opinião
sono d'accordo|concordo
non sono d'accordo|discordo
mi sembra che|me parece que
dubito che|duvido que
è vero che|é verdade que
l'opinione|a opinião
il punto di vista|o ponto de vista
da un lato... dall'altro|por um lado... por outro
invece|em vez disso / por outro lado`,
      grammar: { title: 'Congiuntivo presente (opinião, dúvida)', explain: `
<table><tr><th>parlare</th><th>prendere</th><th>partire</th><th>capire</th></tr>
<tr><td>parl<b>i</b></td><td>prend<b>a</b></td><td>part<b>a</b></td><td>cap<b>isca</b></td></tr>
<tr><td>parl<b>i</b></td><td>prend<b>a</b></td><td>part<b>a</b></td><td>cap<b>isca</b></td></tr>
<tr><td>parl<b>i</b></td><td>prend<b>a</b></td><td>part<b>a</b></td><td>cap<b>isca</b></td></tr>
<tr><td>parl<b>iamo</b></td><td>prend<b>iamo</b></td><td>part<b>iamo</b></td><td>cap<b>iamo</b></td></tr>
<tr><td>parl<b>iate</b></td><td>prend<b>iate</b></td><td>part<b>iate</b></td><td>cap<b>iate</b></td></tr>
<tr><td>parl<b>ino</b></td><td>prend<b>ano</b></td><td>part<b>ano</b></td><td>cap<b>iscano</b></td></tr></table>
<p>Irregulares: essere → <b>sia</b> (siamo, siate, siano), avere → <b>abbia</b>, fare → <b>faccia</b>, andare → <b>vada</b>, potere → <b>possa</b>, volere → <b>voglia</b>, dovere → <b>debba</b>, venire → <b>venga</b>, stare → <b>stia</b>, dare → <b>dia</b>, sapere → <b>sappia</b>.</p>
<p>Usa-se depois de verbos de <b>opinião e dúvida</b>: <i>Penso che Roma <b>sia</b> bellissima. Credo che Marco <b>abbia</b> ragione.</i> Atenção: <i>secondo me</i> e <i>è vero che</i> usam o indicativo: <i>Secondo me Roma <b>è</b> bella.</i></p>` },
      ex: `Penso che Roma ___ bellissima. (essere)|sia|è,sarà
Credo che Marco ___ ragione. (avere)|abbia|ha,abbi
Secondo me Giulia ___ stanca. (essere)|è|sia,sarebbe
Mi sembra che loro ___ bene. (stare)|stiano|stanno,stino
Dubito che lui ___ venire. (potere)|possa|può,potrà
Penso che voi ___ studiare di più. (dovere)|dobbiate|dovete,dobbiamo
Non credo che Sara ___ l'inglese. (capire)|capisca|capisce,capischi
È vero che l'italiano ___ difficile? (essere)|è|sia,fosse
Credo che il treno ___ alle otto. (partire)|parta|parte,parti
Penso che tu ___ ragione. (avere)|abbia|hai,abbi`,
      dialogue: `Giulia: Hai letto della nuova legge sul lavoro da remoto?
Filipe: Sì. Penso che sia una buona idea, soprattutto per le famiglie.
Giulia: Io non sono d'accordo. Credo che le persone abbiano bisogno di stare insieme in ufficio.
Filipe: Da un lato hai ragione, ma dall'altro si risparmia tanto tempo nel traffico.
Giulia: Mi sembra che le aziende non siano ancora pronte.
Filipe: Forse. Però dubito che si possa tornare indietro.
Giulia: Vedremo! Secondo me la soluzione è un modello misto.
Filipe: Su questo siamo d'accordo.`,
      talk: `Dê sua opinião sobre morar na Itália (penso che + congiuntivo).|Penso che vivere in Italia sia un'esperienza bellissima.|penso che,sia
Discorde educadamente de um amigo.|Non sono d'accordo, secondo me...|non sono d'accordo
Diga que acha que seu amigo tem razão.|Credo che tu abbia ragione.|credo che,abbia
Apresente dois lados de uma questão.|Da un lato è comodo, dall'altro è caro.|da un lato,dall'altro`,
      sent: `Penso che sia una buona idea|Acho que é uma boa ideia
Credo che abbia ragione|Creio que ele tem razão
Non sono d'accordo con te|Não concordo com você
Secondo me è troppo caro|Na minha opinião é caro demais
Dubito che venga stasera|Duvido que ele venha hoje à noite
Mi sembra che stia meglio|Me parece que ela está melhor`
    },
    {
      id: 'b1u5', title: 'Emoções e necessidades: mais CONGIUNTIVO',
      goal: 'Expressar emoções, desejos sobre os outros e necessidade.',
      vocab: `sono contento che|estou contente que
mi dispiace che|lamento que
ho paura che|tenho medo que
spero che|espero que
voglio che|quero que
è importante che|é importante que
bisogna che|é preciso que
è necessario che|é necessário que
benché / sebbene|embora
affinché / perché|para que
prima che|antes que
a patto che|desde que (condição)`,
      grammar: { title: 'Congiuntivo com emoção, vontade, impessoais e conjunções', explain: `
<p>Depois de verbos de <b>emoção</b> e <b>vontade</b> com sujeitos diferentes: <i>Sono contento che tu <b>venga</b>. Voglio che voi <b>siate</b> felici. Spero che <b>faccia</b> bel tempo.</i></p>
<p>Se o sujeito é o mesmo, usa-se <b>di + infinitivo</b>: <i>Spero <b>di superare</b> l'esame</i> (eu espero que eu...).</p>
<p>Depois de <b>expressões impessoais</b>: <i>È importante che tu <b>studi</b>. Bisogna che <b>arriviamo</b> presto.</i></p>
<p>Depois de <b>conjunções</b>: <i>benché, sebbene, affinché, prima che, a patto che, nonostante</i>: <i>Benché <b>piova</b>, esco.</i></p>` },
      ex: `Sono contento che tu ___ qui. (essere)|sia|sei,sarai
Spero che domani ___ bel tempo. (fare)|faccia|fa,farà
Voglio che voi ___ attenzione. (fare)|facciate|fate,facciamo
Spero ___ superare l'esame. (eu mesmo)|di|che,a
È importante che tu ___ ogni giorno. (studiare)|studi|studii,studia
Bisogna che noi ___ presto. (partire)|partiamo|partissimo,partono
Benché ___, usciamo lo stesso. (piovere)|piova|piove,pioverà
Ti spiego la regola affinché tu la ___. (capire)|capisca|capisci,capirai
Mi dispiace che Marco non ___ venire. (potere)|possa|può,potrà
Usciamo prima che ___ buio. (diventare)|diventi|diventa,diventerà`,
      dialogue: `Giulia: Allora, quando fai l'esame?
Filipe: A giugno. Ho paura che la parte orale sia difficile.
Giulia: È normale! Ma è importante che tu parli ogni giorno, anche poco.
Filipe: Lo so. Spero di trovare qualcuno con cui fare conversazione.
Giulia: Possiamo parlare noi due, a patto che tu mi offra il caffè!
Filipe: Affare fatto! Sono contento che tu mi aiuti.
Giulia: Benché tu sia un po' timido, parli già molto bene.
Filipe: Grazie, speriamo che anche l'esaminatore la pensi così!`,
      talk: `Diga que espera que faça sol amanhã.|Spero che domani faccia bel tempo.|spero che,faccia
Diga que é importante estudar todos os dias (para você, tu).|È importante che tu studi ogni giorno.|è importante che,studi
Diga que você espera passar na prova (mesmo sujeito).|Spero di superare l'esame.|spero di
Diga que, embora esteja cansado, vai estudar.|Benché sia stanco, studio.|benché,sia`,
      sent: `Spero che tu stia bene|Espero que você esteja bem
Sono contento che siate venuti|Estou contente que vocês vieram
Bisogna che tu parli con lui|É preciso que você fale com ele
Benché sia tardi, lavoro ancora|Embora seja tarde, ainda trabalho
Spero di vederti presto|Espero te ver logo
Voglio che tu sia felice|Quero que você seja feliz`
    },
    {
      id: 'b1u6', title: 'Narrar: TRAPASSATO PROSSIMO e conectivos',
      goal: 'Contar uma história com sequência clara de acontecimentos.',
      vocab: `prima|antes
dopo che|depois que
appena|assim que
già|já
non ancora|ainda não
infatti|de fato
quindi / perciò|portanto
però / ma|mas
mentre|enquanto
siccome|como (causa)
dato che|já que
alla fine|no fim`,
      grammar: { title: 'Trapassato prossimo e conectivos do discurso', explain: `
<p>O <b>trapassato prossimo</b> = ação anterior a outra no passado (equivale a "tinha feito"). Forma-se com <b>imperfetto de avere/essere + particípio</b>: <i>Quando sono arrivato, il treno <b>era già partito</b>. Non ho mangiato perché <b>avevo</b> già <b>mangiato</b>.</i></p>
<table><tr><th>con avere</th><th>con essere</th></tr>
<tr><td>avevo mangiato</td><td>ero partito/a</td></tr>
<tr><td>avevi mangiato</td><td>eri partito/a</td></tr>
<tr><td>aveva mangiato</td><td>era partito/a</td></tr>
<tr><td>avevamo mangiato</td><td>eravamo partiti/e</td></tr></table>
<p>Conectivos: <b>siccome / dato che</b> (causa, no início), <b>quindi / perciò</b> (consequência), <b>però / tuttavia</b> (oposição), <b>infatti</b> (confirmação), <b>appena / dopo che</b> (tempo).</p>` },
      ex: `Quando sono arrivato, il film ___ già cominciato.|era|aveva,è
Non avevo fame perché ___ già mangiato.|avevo|ero,ho
Giulia ___ già partita quando l'ho chiamata.|era|aveva,è stata
Mi ha detto che ___ perso il treno.|aveva|era,ha avuto
___ pioveva, siamo rimasti a casa.|Siccome|Quindi,Però
Ero stanco, ___ sono andato a letto presto.|quindi|siccome,infatti
Volevo uscire, ___ non avevo tempo.|però|quindi,siccome
È molto bravo; ___ ha vinto il premio.|infatti|però,siccome
___ sono arrivato a casa, ho chiamato mia madre.|Appena|Mentre,Siccome
Loro non ___ mai stati in Italia prima di quel viaggio.|erano|avevano,sono`,
      dialogue: `Giulia: Com'è andato il colloquio?
Filipe: Un disastro! Siccome avevo dimenticato la sveglia, mi sono alzato tardi.
Giulia: Oh no! E poi?
Filipe: Appena sono uscito, ho visto che l'autobus era già passato. Quindi ho preso un taxi.
Giulia: Sei arrivato in tempo?
Filipe: Sì, però avevo lasciato il curriculum a casa!
Giulia: E alla fine?
Filipe: Alla fine è andato bene, infatti mi hanno chiamato per un secondo incontro.`,
      talk: `Conte: quando você chegou, o trem já tinha partido.|Quando sono arrivato, il treno era già partito.|era già partito
Explique uma causa com "siccome".|Siccome pioveva, sono rimasto a casa.|siccome
Diga que não comeu porque já tinha comido.|Non ho mangiato perché avevo già mangiato.|avevo già mangiato
Conte uma consequência com "quindi".|Ero stanco, quindi sono andato a letto.|quindi`,
      sent: `Il treno era già partito|O trem já tinha partido
Non avevo mai visto il mare|Eu nunca tinha visto o mar
Siccome era tardi, abbiamo preso un taxi|Como era tarde, pegamos um táxi
Appena è arrivato, ha telefonato|Assim que chegou, telefonou
Ero stanco, quindi sono rimasto a casa|Eu estava cansado, portanto fiquei em casa
Volevo venire, però non ho potuto|Eu queria vir, mas não pude`
    },
    {
      id: 'b1u7', title: 'Pronomes combinados: GLIELO, ME LO, CE NE',
      goal: 'Responder com naturalidade sem repetir objetos.',
      vocab: `restituire|devolver
consegnare|entregar
mostrare|mostrar
promettere|prometer
offrire|oferecer
ricordare|lembrar
dimenticare|esquecer
il documento|o documento
la chiave|a chave
il pacco|o pacote
la bolletta|a conta (luz, gás)
il contratto|o contrato`,
      grammar: { title: 'Pronomes combinados (indireto + direto)', explain: `
<p>O indireto vem antes e muda: mi → <b>me</b>, ti → <b>te</b>, ci → <b>ce</b>, vi → <b>ve</b>; gli/le → <b>glie-</b> (unido).</p>
<table><tr><th></th><th>lo</th><th>la</th><th>li</th><th>le</th><th>ne</th></tr>
<tr><td>mi</td><td>me lo</td><td>me la</td><td>me li</td><td>me le</td><td>me ne</td></tr>
<tr><td>ti</td><td>te lo</td><td>te la</td><td>te li</td><td>te le</td><td>te ne</td></tr>
<tr><td>gli/le/Le</td><td>glielo</td><td>gliela</td><td>glieli</td><td>gliele</td><td>gliene</td></tr>
<tr><td>ci</td><td>ce lo</td><td>ce la</td><td>ce li</td><td>ce le</td><td>ce ne</td></tr></table>
<p><i>Mi dai il libro? Sì, <b>te lo</b> do. Hai dato le chiavi a Marco? Sì, <b>gliele</b> ho date.</i> Com infinitivo: <i>Devo dar<b>glielo</b>.</i></p>` },
      ex: `Mi presti la penna? Sì, ___ presto.|te la|te lo,ti la
Hai dato il libro a Marco? Sì, ___ ho dato.|gliel'|glie lo,gli l'
Mi mandi le foto? Sì, ___ mando stasera.|te le|te li,ti le
Hai restituito le chiavi a Giulia? Sì, ___ ho restituite.|gliele|le le,gli le
Ci porti il caffè? Sì, ___ porto subito.|ve lo|ce lo,vi lo
Quanti documenti ti servono? ___ servono tre.|Me ne|Mi ne,Ce ne
Chi ti ha detto questa cosa? ___ ha detto Marco.|Me l'|Mi l',Me la
Devo consegnar___ il contratto. (a ele, o contrato)|glielo|gli lo,lo gli
Signora, ___ mostro subito. (a senhora, o documento)|glielo|Le lo,la lo
Ci offri un gelato? Sì, ___ offro due!|ve ne|ve li,ce ne`,
      dialogue: `Impiegata: Ha portato la copia del passaporto?
Filipe: Sì, gliela do subito. Ecco.
Impiegata: E il certificato di nascita tradotto?
Filipe: Me l'ha preparato il traduttore la settimana scorsa. Glielo mostro.
Impiegata: Perfetto. Le marche da bollo le ha comprate?
Filipe: Sì, ne ho comprate due. Gliele lascio qui?
Impiegata: Sì, grazie. La ricevuta gliela mandiamo via email.
Filipe: Me la mandate anche in formato PDF?
Impiegata: Certo, ve la inviamo in PDF.`,
      talk: `Responda: "Me empresta o livro?" — Sim, te empresto.|Sì, te lo presto.|te lo
Responda: "Deu o presente à sua mãe?" — Sim, dei.|Sì, gliel'ho dato.|gliel
Diga ao funcionário (formal): eu lhe mostro (o documento) agora.|Glielo mostro subito.|glielo
Responda: "Quantos cafés você nos traz?" — Trago dois (ve ne).|Ve ne porto due.|ve ne`,
      sent: `Te lo prometto|Eu te prometo (isso)
Gliel'ho già detto|Já disse isso a ele
Me lo puoi spiegare?|Você pode me explicar isso?
Gliele ho mandate ieri|Mandei-as para ela ontem
Ce ne sono tre|Há três (deles)
Glielo do domani|Dou a ele amanhã`
    },
    {
      id: 'b1u8', title: 'Hipóteses: o PERIODO IPOTETICO',
      goal: 'Falar de condições reais, possíveis e imaginárias.',
      vocab: `se|se
nel caso in cui|caso
la lotteria|a loteria
vincere|ganhar (prêmio)
avere tempo|ter tempo
essere ricco|ser rico
il mondo|o mundo
fossi|eu fosse
avessi|eu tivesse
potessi|eu pudesse
magari|quem dera / talvez
immaginare|imaginar`,
      grammar: { title: 'Período hipotético e congiuntivo imperfetto', explain: `
<p><b>1º tipo (real)</b>: se + presente/futuro → presente/futuro/imperativo: <i>Se piove, resto a casa. Se avrai tempo, verrai?</i></p>
<p><b>2º tipo (possível/irreal no presente)</b>: se + <b>congiuntivo imperfetto</b> → <b>condizionale</b>: <i>Se <b>avessi</b> tempo, <b>studierei</b> di più. Se <b>fossi</b> ricco, <b>viaggerei</b>.</i></p>
<table><tr><th>parlare</th><th>avere</th><th>essere</th></tr>
<tr><td>parl<b>assi</b></td><td>av<b>essi</b></td><td>fossi</td></tr>
<tr><td>parl<b>assi</b></td><td>av<b>essi</b></td><td>fossi</td></tr>
<tr><td>parl<b>asse</b></td><td>av<b>esse</b></td><td>fosse</td></tr>
<tr><td>parl<b>assimo</b></td><td>av<b>essimo</b></td><td>fossimo</td></tr>
<tr><td>parl<b>aste</b></td><td>av<b>este</b></td><td>foste</td></tr>
<tr><td>parl<b>assero</b></td><td>av<b>essero</b></td><td>fossero</td></tr></table>
<p>Irregulares: fare → <b>facessi</b>, dare → <b>dessi</b>, stare → <b>stessi</b>, dire → <b>dicessi</b>, bere → <b>bevessi</b>. <b>Nunca</b> use condicional depois de "se"!</p>` },
      ex: `Se piove, ___ a casa. (restare, io)|resto|resterei,restassi
Se ___ tempo, studierei di più. (avere, io)|avessi|avrei,ho
Se fossi ricco, ___ il mondo. (girare, io)|girerei|girassi,giro
Se ___ in Italia, parleresti meglio. (vivere, tu)|vivessi|vivresti,vivi
Se vinciamo la lotteria, ___ una casa. (comprare)|compriamo|compreremmo,comprassimo
Se Marco ___ qui, sarebbe contento. (essere)|fosse|sarebbe,è stato
Cosa faresti se ___ la lotteria? (vincere, tu)|vincessi|vinceresti,vinci
Se ___ bel tempo, andremo al mare. (fare)|farà|farebbe,facesse
Se ___ potuto, sarei venuto. (Atenção: 3º tipo — avere)|avessi|avrei,ho
Magari ___ più tempo libero! (avere, io)|avessi|avrei,ho`,
      dialogue: `Giulia: Cosa faresti se vincessi alla lotteria?
Filipe: Se vincessi tanti soldi, comprerei una casa in campagna in Toscana.
Giulia: E lasceresti il lavoro?
Filipe: No, se lasciassi il lavoro mi annoierei! Ma lavorerei meno.
Giulia: Io, se fossi ricca, aprirei una libreria.
Filipe: Bella idea! E se non vinciamo?
Giulia: Se non vinciamo, continuiamo a studiare e a lavorare!
Filipe: Magari vincessimo davvero!`,
      talk: `Diga o que você faria se ganhasse na loteria.|Se vincessi la lotteria, comprerei una casa in Italia.|se vincessi,comprerei
Diga uma condição real: se chover, fico em casa.|Se piove, resto a casa.|se piove,resto
Diga: se eu tivesse tempo, estudaria mais.|Se avessi tempo, studierei di più.|avessi,studierei
Pergunte a um amigo onde ele moraria se pudesse escolher.|Dove vivresti se potessi scegliere?|vivresti,potessi`,
      sent: `Se avessi tempo, viaggerei di più|Se eu tivesse tempo, viajaria mais
Se piove, prendo l'ombrello|Se chover, pego o guarda-chuva
Se fossi in te, accetterei|Se eu fosse você, aceitaria
Cosa faresti se fossi ricco?|O que você faria se fosse rico?
Se studi, superi l'esame|Se você estuda, passa na prova
Magari potessi venire!|Quem dera eu pudesse ir!`
    },
    {
      id: 'b1u9', title: 'Sociedade e cidadania: passiva e SI impessoal',
      goal: 'Entender textos sobre instituições, direitos e deveres na Itália.',
      vocab: `la Costituzione|a Constituição
la Repubblica|a República
il Parlamento|o Parlamento
il Presidente della Repubblica|o Presidente da República
il diritto|o direito
il dovere|o dever
votare|votar
le elezioni|as eleições
la legge|a lei
il cittadino|o cidadão
la regione|a região
il servizio sanitario|o serviço de saúde`,
      grammar: { title: 'Forma passiva e "si" impessoal/passivante', explain: `
<p><b>Passiva</b>: <b>essere + particípio</b> (concorda com o sujeito) + <b>da</b> (agente): <i>La legge <b>è approvata</b> dal Parlamento. La Costituzione <b>è stata scritta</b> nel 1947.</i></p>
<p>Com <b>venire</b> (só tempos simples, indica processo): <i>Il Presidente <b>viene eletto</b> dal Parlamento.</i></p>
<p><b>Si impessoal</b> (= a gente, se): <i>In Italia <b>si mangia</b> bene. <b>Si vive</b> bene qui.</i></p>
<p><b>Si passivante</b>: o verbo concorda com o objeto: <i><b>Si vende</b> casa. <b>Si vendono</b> case. Qui <b>si parlano</b> tre lingue.</i></p>
<p>Curiosidades úteis: a <b>Costituzione</b> entrou em vigor em 1º de janeiro de 1948; a Itália tem <b>20 regiões</b>; o <b>2 de junho</b> é a Festa della Repubblica (referendo de 1946).</p>` },
      ex: `La Costituzione ___ entrata in vigore nel 1948.|è|ha,fu stata
La legge è approvata ___ Parlamento.|dal|del,per il
Il Presidente ___ eletto dal Parlamento. (venire)|viene|è venuto,vengono
In Italia ___ mangia molto bene.|si|ci,ne
Qui si ___ case. (vendere)|vendono|vende,vendiamo
Il libro è stato ___ da un autore famoso. (scrivere)|scritto|scritta,scrivuto
Le lettere sono state ___ ieri. (spedire)|spedite|spediti,spedito
In Svizzera si ___ quattro lingue. (parlare)|parlano|parla,parlate
Quante regioni ci sono in Italia? Ce ne sono ___.|venti|ventuno,diciannove
La Festa della Repubblica si celebra il 2 ___.|giugno|luglio,maggio`,
      dialogue: `Giulia: Per la cittadinanza ti chiedono anche di conoscere le istituzioni?
Filipe: L'esame è solo di lingua, ma i testi spesso parlano della vita in Italia.
Giulia: Allora sai quando è stata scritta la Costituzione?
Filipe: È stata approvata nel 1947 ed è entrata in vigore nel 1948.
Giulia: Bravo! E da chi viene eletto il Presidente della Repubblica?
Filipe: Viene eletto dal Parlamento in seduta comune, e il mandato dura sette anni.
Giulia: Perfetto. In Italia si vota anche per le regioni e i comuni.
Filipe: Sì, e si dice che votare sia un diritto e un dovere civico.`,
      talk: `Diga que na Itália se come bem (si impessoal).|In Italia si mangia bene.|si mangia
Diga em passiva: a lei foi aprovada pelo Parlamento.|La legge è stata approvata dal Parlamento.|è stata approvata,dal
Diga quantas regiões tem a Itália.|In Italia ci sono venti regioni.|venti,regioni
Explique por que você quer a cidadania italiana.|Voglio la cittadinanza perché la mia famiglia è di origine italiana.|cittadinanza,perché`,
      sent: `La legge è stata approvata ieri|A lei foi aprovada ontem
Qui si parla italiano|Aqui se fala italiano
Si vendono appartamenti|Vendem-se apartamentos
Il sindaco viene eletto dai cittadini|O prefeito é eleito pelos cidadãos
Votare è un diritto|Votar é um direito
L'Italia è una Repubblica democratica|A Itália é uma República democrática`
    },
    {
      id: 'b1u10', title: 'Rumo à prova: escrever, discurso indireto e revisão',
      goal: 'Escrever e-mails e cartas, relatar o que alguém disse e treinar o formato da prova B1.',
      vocab: `Gentile Signora / Egregio Signore|Prezada Senhora / Prezado Senhor
Caro / Cara|Querido / Querida
Le scrivo per...|Escrevo-lhe para...
in attesa di una Sua risposta|aguardando sua resposta
Cordiali saluti|Atenciosamente
Un abbraccio|Um abraço
il reclamo|a reclamação
la richiesta|o pedido/solicitação
allegare|anexar
innanzitutto|antes de tudo
inoltre|além disso
in conclusione|em conclusão`,
      grammar: { title: 'Discurso indireto e estrutura de um texto escrito', explain: `
<p><b>Discurso indireto</b> com verbo introdutor no passado — os tempos "recuam":</p>
<table><tr><th>direto</th><th>indireto (ha detto che...)</th></tr>
<tr><td>presente: "Sono stanco"</td><td>imperfetto: era stanco</td></tr>
<tr><td>passato prossimo: "Ho mangiato"</td><td>trapassato: aveva mangiato</td></tr>
<tr><td>futuro: "Verrò"</td><td>condizionale passato: sarebbe venuto</td></tr>
<tr><td>imperativo: "Vieni!"</td><td>di + infinitivo: mi ha detto di venire</td></tr></table>
<p>Pronomes e advérbios também mudam: <i>io → lui, qui → lì, oggi → quel giorno, domani → il giorno dopo</i>.</p>
<p><b>E-mail/carta</b> (na prova escrita): saudação (<i>Gentile.../Caro...</i>) → motivo (<i>Ti scrivo per...</i>) → desenvolvimento com conectivos (<i>innanzitutto, inoltre, però, quindi</i>) → despedida (<i>Cordiali saluti / Un abbraccio</i>). Na prova B1 o texto costuma pedir algo como 80–120 palavras: confira o enunciado.</p>` },
      ex: `Marco: "Sono stanco". → Marco ha detto che ___ stanco.|era|è,fosse stato
Giulia: "Ho finito". → Giulia ha detto che ___ finito.|aveva|ha,avesse
"Vieni domani!" → Mi ha detto ___ venire il giorno dopo.|di|che,a
"Verrò". → Ha detto che ___ venuto.|sarebbe|sarà,verrebbe
"Abito qui". → Ha detto che abitava ___.|lì|qui,qua
___ Signora Rossi, Le scrivo per chiedere informazioni.|Gentile|Cara mia,Ciao
In attesa di una Sua risposta, porgo ___ saluti.|cordiali|caldi,buoni
Le ___ in allegato il mio curriculum.|invio|mando a,allego a
___, vorrei ringraziarLa per la disponibilità.|Innanzitutto|Infine che,Comunque che
Il corso è utile; ___, è anche economico.|inoltre|però,siccome`,
      dialogue: `Esaminatrice: Buongiorno. Si presenti, per favore.
Filipe: Buongiorno. Mi chiamo Filipe, sono brasiliano e ho trentaquattro anni. Lavoro nel settore informatico.
Esaminatrice: Perché studia l'italiano?
Filipe: Studio l'italiano perché i miei bisnonni erano italiani e vorrei chiedere la cittadinanza. Inoltre mi piace molto la cultura italiana.
Esaminatrice: Che cosa le piace di più dell'Italia?
Filipe: Innanzitutto il cibo, ovviamente! Poi l'arte e la storia. Penso che ogni città abbia qualcosa di speciale.
Esaminatrice: Dove le piacerebbe vivere?
Filipe: Se potessi scegliere, vivrei a Bologna, perché è una città universitaria e si vive bene.`,
      talk: `Apresente-se como na prova oral (nome, idade, trabalho).|Mi chiamo Filipe, ho trentaquattro anni e lavoro nell'informatica.|mi chiamo,anni,lavoro
Explique por que estuda italiano.|Studio l'italiano perché vorrei chiedere la cittadinanza e amo la cultura italiana.|studio,perché
Conte o que um amigo disse ontem (discurso indireto).|Ieri Marco mi ha detto che era stanco e che sarebbe venuto oggi.|ha detto che
Comece um e-mail formal pedindo informações.|Gentile Signora, Le scrivo per chiedere informazioni sul corso.|gentile,le scrivo`,
      sent: `Mi ha detto che era stanco|Ele me disse que estava cansado
Le scrivo per chiedere informazioni|Escrevo-lhe para pedir informações
In attesa di una Sua risposta, Cordiali saluti|Aguardando sua resposta, atenciosamente
Mi ha chiesto di aspettare|Ele me pediu para esperar
Ha detto che sarebbe arrivato presto|Disse que chegaria cedo
Le invio in allegato il modulo|Envio-lhe em anexo o formulário`
    }
  ]
});
