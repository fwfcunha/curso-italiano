// Nível A2 — Básico (mesmo formato do a1.js)
window.COURSE = window.COURSE || { levels: [] };
COURSE.levels.push({
  id: 'A2',
  title: 'A2 · Básico',
  desc: 'Contar o que aconteceu, falar do passado e do futuro, ir ao médico e resolver burocracias simples.',
  units: [
    {
      id: 'a2u1', title: 'O fim de semana passado: PASSATO PROSSIMO com AVERE',
      goal: 'Contar o que você fez ontem ou no fim de semana.',
      vocab: `ieri|ontem
l'altro ieri|anteontem
la settimana scorsa|a semana passada
il weekend scorso|o fim de semana passado
fa (due giorni fa)|atrás (dois dias atrás)
mangiato|comido
visto|visto
fatto|feito
letto|lido
scritto|escrito
preso|pego/tomado
dormito|dormido`,
      grammar: { title: 'Passato prossimo com AVERE', explain: `
<p>Forma-se com <b>avere</b> no presente + <b>particípio</b>: <i>Ho mangiato una pizza</i> (comi uma pizza).</p>
<p>Particípios regulares: -are → <b>-ato</b> (parlato), -ere → <b>-uto</b> (avuto), -ire → <b>-ito</b> (dormito).</p>
<p>Irregulares importantes: fare → <b>fatto</b>, vedere → <b>visto</b>, leggere → <b>letto</b>, scrivere → <b>scritto</b>, prendere → <b>preso</b>, mettere → <b>messo</b>, aprire → <b>aperto</b>, chiudere → <b>chiuso</b>, bere → <b>bevuto</b>, dire → <b>detto</b>.</p>
<p>Com avere, o particípio não muda: <i>Giulia ha mangiato</i>.</p>` },
      ex: `Ieri io ___ mangiato al ristorante.|ho|sono,hai
Tu ___ visto il film?|hai|sei,ha
Sabato Marco ha ___ la spesa. (fare)|fatto|fato,faciuto
Ho ___ un libro bellissimo. (leggere)|letto|leggiuto,lesso
Noi abbiamo ___ una mail. (scrivere)|scritto|scrivuto,scrito
Avete ___ il treno? (prendere)|preso|prenduto,presto
Loro hanno ___ troppo. (bere)|bevuto|beuto,bevato
Giulia ha ___ la finestra. (aprire)|aperto|aprito,aprito
Chi ha ___ la porta? (chiudere)|chiuso|chiudito,chiudato
Ieri sera ___ dormito poco.|ho|sono,abbiamo dormito`,
      dialogue: `Giulia: Allora, cosa hai fatto nel weekend?
Filipe: Sabato ho fatto la spesa e ho pulito la casa.
Giulia: E domenica?
Filipe: Domenica ho visto un film con mia moglie e abbiamo mangiato fuori.
Giulia: Dove avete mangiato?
Filipe: In una trattoria vicino al Duomo. Abbiamo preso le lasagne.
Giulia: Che buone! Io invece ho lavorato tutto il weekend.
Filipe: Mi dispiace! La prossima volta vieni con noi.`,
      talk: `Diga o que você comeu ontem à noite.|Ieri sera ho mangiato una pizza.|ieri,ho mangiato
Pergunte a um amigo o que ele fez no fim de semana.|Cosa hai fatto nel weekend?|cosa hai fatto
Diga que você viu um filme no sábado.|Sabato ho visto un film.|ho visto
Diga que você leu um livro na semana passada.|La settimana scorsa ho letto un libro.|ho letto,scorsa`,
      sent: `Ieri ho lavorato molto|Ontem trabalhei muito
Abbiamo visto un bel film|Vimos um filme bonito
Hai fatto colazione?|Você tomou café da manhã?
Due giorni fa ho scritto una mail|Dois dias atrás escrevi um e-mail
Non ho capito|Não entendi
Hanno preso il treno delle otto|Pegaram o trem das oito`
    },
    {
      id: 'a2u2', title: 'Viagens: PASSATO PROSSIMO com ESSERE',
      goal: 'Contar uma viagem: aonde foi, quando chegou, quanto tempo ficou.',
      vocab: `il viaggio|a viagem
partire|partir
arrivare|chegar
tornare|voltar
restare / rimanere|ficar
l'aeroporto|o aeroporto
il biglietto|o bilhete/passagem
la valigia|a mala
l'albergo|o hotel
prenotare|reservar
il mare / la montagna|o mar / a montanha
le vacanze|as férias`,
      grammar: { title: 'Passato prossimo com ESSERE', explain: `
<p>Verbos de movimento e mudança de estado usam <b>essere</b>: andare, venire, partire, arrivare, tornare, uscire, entrare, restare, nascere, morire, diventare, essere, stare.</p>
<p>Com essere, o particípio <b>concorda</b> com o sujeito: <i>Marco è andat<b>o</b>, Giulia è andat<b>a</b>, Marco e Luca sono andat<b>i</b>, Anna e Sara sono andat<b>e</b></i>.</p>
<p>Irregulares: venire → <b>venuto</b>, rimanere → <b>rimasto</b>, nascere → <b>nato</b>, morire → <b>morto</b>, essere/stare → <b>stato</b>.</p>` },
      ex: `L'estate scorsa ___ andato in Sicilia.|sono|ho,è
Giulia è ___ ieri. (partire)|partita|partito,partiti
Noi siamo ___ tardi. (arrivare)|arrivati|arrivato,arrivate
Le mie sorelle sono ___ a casa. (tornare)|tornate|tornati,tornata
Marco ___ rimasto a Roma una settimana.|è|ha,sono
Tu sei mai ___ a Venezia? (Filipe, stare)|stato|stata,stati
Mia nonna è ___ nel 1940. (nascere)|nata|nasciuta,nato
Siete ___ con il treno? (venire)|venuti|venite,veniti
Ieri ___ uscito con gli amici.|sono|ho,abbiamo
Abbiamo ___ l'albergo online. (prenotare)|prenotato|prenotati,prenotata`,
      dialogue: `Giulia: Bentornato! Com'è andato il viaggio?
Filipe: Benissimo! Siamo andati in Puglia per dieci giorni.
Giulia: Quando siete partiti?
Filipe: Siamo partiti il primo agosto e siamo arrivati a Bari la sera.
Giulia: Dove siete stati?
Filipe: Siamo rimasti tre giorni a Lecce e poi siamo andati al mare.
Giulia: E siete tornati in treno?
Filipe: No, in aereo. Ma mia moglie è rimasta lì con i suoi genitori.`,
      talk: `Diga aonde você foi nas últimas férias.|Le ultime vacanze sono andato in Italia.|sono andat
Pergunte a uma amiga quando ela voltou.|Quando sei tornata?|quando,sei tornat
Diga que vocês chegaram tarde ao hotel.|Siamo arrivati tardi in albergo.|siamo arrivati
Diga que você ficou em casa ontem.|Ieri sono rimasto a casa.|sono rimast,casa`,
      sent: `Sono andato in Italia l'anno scorso|Fui à Itália no ano passado
Giulia è partita ieri|A Giulia partiu ontem
Siamo arrivati alle dieci|Chegamos às dez
Sei mai stato a Roma?|Você já esteve em Roma?
Mia madre è nata a Napoli|Minha mãe nasceu em Nápoles
Abbiamo prenotato un albergo al mare|Reservamos um hotel na praia`
    },
    {
      id: 'a2u3', title: 'Verbos reflexivos: a rotina completa',
      goal: 'Descrever sua rotina com verbos reflexivos, no presente e no passado.',
      vocab: `svegliarsi|acordar
alzarsi|levantar-se
lavarsi|lavar-se
farsi la doccia|tomar banho
vestirsi|vestir-se
pettinarsi|pentear-se
prepararsi|arrumar-se
riposarsi|descansar
addormentarsi|adormecer
annoiarsi|entediar-se
divertirsi|divertir-se
sentirsi|sentir-se`,
      grammar: { title: 'Verbos reflexivos (presente e passato prossimo)', explain: `
<p>Usam os pronomes <b>mi, ti, si, ci, vi, si</b> antes do verbo:</p>
<table><tr><th>alzarsi</th><th></th></tr>
<tr><td>mi alzo</td><td>ci alziamo</td></tr>
<tr><td>ti alzi</td><td>vi alzate</td></tr>
<tr><td>si alza</td><td>si alzano</td></tr></table>
<p>No passato usam <b>sempre essere</b> e o particípio concorda: <i>Mi sono alzat<b>o</b> alle sette. Giulia si è divertit<b>a</b>.</i></p>
<p>Com infinitivo, o pronome pode ir no fim: <i>Devo alzarmi presto</i> = <i>Mi devo alzare presto</i>.</p>` },
      ex: `La mattina io ___ sveglio alle sette.|mi|ti,si
Tu ___ alzi presto?|ti|mi,si
Marco ___ fa la doccia la sera.|si|ci,mi
Noi ___ divertiamo molto.|ci|vi,si
Voi ___ annoiate?|vi|ci,si
Ieri mi ___ alzato tardi.|sono|ho,è
Giulia si è ___ subito. (addormentarsi)|addormentata|addormentato,addormentati
I bambini si sono ___ alla festa. (divertirsi)|divertiti|divertito,divertite
Domani devo ___ presto. (svegliarsi)|svegliarmi|svegliarsi,mi svegliare
Come ti ___ oggi? (sentirsi)|senti|sente,sento`,
      dialogue: `Giulia: Sembri stanco. A che ora ti sei svegliato?
Filipe: Mi sono svegliato alle cinque e mezza!
Giulia: Così presto? Perché?
Filipe: Mi sono preparato per un colloquio di lavoro.
Giulia: E com'è andato?
Filipe: Bene, credo. Ma adesso devo riposarmi un po'.
Giulia: Di solito a che ora ti addormenti?
Filipe: Verso le undici. Stasera mi addormento alle dieci!`,
      talk: `Diga a que horas você acorda normalmente.|Di solito mi sveglio alle sette.|mi sveglio
Diga que ontem você se levantou tarde.|Ieri mi sono alzato tardi.|mi sono alzat
Pergunte a um amigo se ele se divertiu na festa.|Ti sei divertito alla festa?|ti sei divertit
Diga que você toma banho de manhã.|La mattina mi faccio la doccia.|mi faccio,doccia`,
      sent: `Mi alzo alle sette|Levanto às sete
Ci siamo divertiti molto|Nós nos divertimos muito
Si è svegliata tardi|Ela acordou tarde
Devo prepararmi per il lavoro|Preciso me arrumar para o trabalho
Non mi sento bene|Não me sinto bem
Vi annoiate a casa?|Vocês ficam entediados em casa?`
    },
    {
      id: 'a2u4', title: 'Quando eu era criança: o IMPERFETTO',
      goal: 'Descrever hábitos e situações do passado.',
      vocab: `da bambino/a|quando criança
l'infanzia|a infância
di solito|geralmente
ogni estate|todo verão
la scuola elementare|o ensino fundamental (primário)
il maestro|o professor (primário)
giocare|brincar/jogar
il cortile|o pátio/quintal
timido|tímido
vivace|agitado/animado
i compagni di classe|os colegas de classe
mentre|enquanto`,
      grammar: { title: 'Imperfetto: formas e usos', explain: `
<table><tr><th>parlare</th><th>avere</th><th>dormire</th><th>essere</th></tr>
<tr><td>parl<b>avo</b></td><td>av<b>evo</b></td><td>dorm<b>ivo</b></td><td>ero</td></tr>
<tr><td>parl<b>avi</b></td><td>av<b>evi</b></td><td>dorm<b>ivi</b></td><td>eri</td></tr>
<tr><td>parl<b>ava</b></td><td>av<b>eva</b></td><td>dorm<b>iva</b></td><td>era</td></tr>
<tr><td>parl<b>avamo</b></td><td>av<b>evamo</b></td><td>dorm<b>ivamo</b></td><td>eravamo</td></tr>
<tr><td>parl<b>avate</b></td><td>av<b>evate</b></td><td>dorm<b>ivate</b></td><td>eravate</td></tr>
<tr><td>parl<b>avano</b></td><td>av<b>evano</b></td><td>dorm<b>ivano</b></td><td>erano</td></tr></table>
<p>Irregulares: fare → <b>facevo</b>, bere → <b>bevevo</b>, dire → <b>dicevo</b>.</p>
<p>Usa-se para <b>hábitos</b> no passado (<i>da bambino giocavo a calcio</i>), <b>descrições</b> (<i>era alto, faceva freddo</i>) e ações <b>em andamento</b> (<i>mentre leggevo...</i>). Corresponde ao pretérito imperfeito do português.</p>` },
      ex: `Da bambino io ___ a calcio. (giocare)|giocavo|giocava,giocato
Mia nonna ___ benissimo. (cucinare)|cucinava|cucinavo,cucinavi
Noi ___ in una casa piccola. (abitare)|abitavamo|abitavano,abitiamo
Da piccolo ___ molto timido. (io, essere)|ero|era,sono stato
Ogni estate ___ al mare. (noi, andare)|andavamo|andiamo,andavano
I miei genitori ___ molto. (lavorare)|lavoravano|lavoravamo,lavorava
Tu cosa ___ il sabato? (fare)|facevi|fai,facevo
Quando ero piccolo ___ un cane. (avere)|avevo|aveva,ho avuto
Ieri ___ freddo. (fare)|faceva|facevo,fatto
Mentre io ___, lui cucinava. (leggere)|leggevo|leggeva,leggo`,
      dialogue: `Giulia: Com'eri da bambino?
Filipe: Ero molto vivace! Giocavo sempre a calcio in cortile.
Giulia: Dove abitavi?
Filipe: Abitavamo in una piccola città vicino a San Paolo.
Giulia: E andavi in vacanza?
Filipe: Sì, ogni estate andavamo a casa dei miei nonni. Mia nonna cucinava la pasta fatta in casa.
Giulia: Ah, per questo ami l'Italia!
Filipe: Esatto. I miei nonni parlavano sempre italiano tra di loro.`,
      talk: `Diga como você era quando criança.|Da bambino ero timido e studiavo molto.|ero
Diga onde você morava quando era criança.|Da piccolo abitavo a Campinas.|abitavo
Diga o que você fazia todo verão.|Ogni estate andavo al mare con la mia famiglia.|ogni estate,andavo
Pergunte a alguém qual era seu jogo favorito.|Qual era il tuo gioco preferito?|era,gioco`,
      sent: `Da bambino giocavo a calcio|Quando criança eu jogava futebol
Mia nonna cucinava la pasta|Minha avó cozinhava macarrão
Abitavamo in campagna|Morávamos no campo
Faceva molto caldo|Fazia muito calor
Ero un bambino timido|Eu era uma criança tímida
Ogni domenica andavamo in chiesa|Todo domingo íamos à igreja`
    },
    {
      id: 'a2u5', title: 'Contar histórias: passato prossimo × imperfetto',
      goal: 'Narrar um acontecimento combinando os dois tempos do passado.',
      vocab: `all'improvviso|de repente
mentre|enquanto
quando|quando
poi|depois
alla fine|no final
succedere|acontecer
incontrare|encontrar
perdere|perder
cadere|cair
piovere|chover
il portafoglio|a carteira
la polizia|a polícia`,
      grammar: { title: 'Quando usar passato prossimo ou imperfetto', explain: `
<p><b>Imperfetto</b> = o cenário, descrição, hábito, ação em andamento (o "pano de fundo").</p>
<p><b>Passato prossimo</b> = a ação pontual, concluída, que "aconteceu" (o evento).</p>
<p><i>Mentre <b>camminavo</b> (cenário), <b>ho incontrato</b> Marco (evento).</i></p>
<p><i><b>Pioveva</b> e <b>faceva</b> freddo. All'improvviso <b>è arrivato</b> l'autobus.</i></p>
<p>Dica: com <i>all'improvviso, un giorno, ieri alle tre</i> → passato prossimo. Com <i>mentre, di solito, sempre, ogni giorno</i> → imperfetto.</p>` },
      ex: `Mentre ___ la TV, è suonato il telefono. (guardare, io)|guardavo|ho guardato,guardo
Ieri ___ Marco al supermercato. (incontrare, io)|ho incontrato|incontravo,incontro
Quando ___ piccola, abitavo a Roma. (essere, io)|ero|sono stata,era
___ e faceva freddo. (piovere)|Pioveva|È piovuto,Piove
All'improvviso Giulia ___. (cadere)|è caduta|cadeva,ha caduto
Di solito ___ a piedi, ma ieri ho preso l'autobus. (andare, io)|andavo|sono andato,vado
Mentre cucinavo, mia moglie ___ la tavola. (preparare)|preparava|ha preparato,prepara
Cosa ___ ieri sera? (succedere)|è successo|succedeva,ha successo
Mentre tornavo a casa, ___ il portafoglio. (perdere, io)|ho perso|perdevo,ho perduto
Ogni estate ___ in montagna. (andare, noi)|andavamo|siamo andati,andiamo`,
      dialogue: `Giulia: Cos'è successo? Sei pallido!
Filipe: Stamattina mentre aspettavo l'autobus, ho perso il portafoglio.
Giulia: Oh no! E poi?
Filipe: C'era molta gente e pioveva. All'improvviso una signora mi ha chiamato.
Giulia: Aveva il tuo portafoglio?
Filipe: Sì! Era caduto per terra e lei l'ha trovato.
Giulia: Che fortuna! Sei andato alla polizia?
Filipe: No, non era necessario. Alla fine ho offerto un caffè alla signora.`,
      talk: `Conte: enquanto você caminhava, encontrou um amigo.|Mentre camminavo, ho incontrato un amico.|mentre,camminavo,ho incontrato
Descreva o tempo de ontem: chovia e fazia frio.|Ieri pioveva e faceva freddo.|pioveva,faceva freddo
Pergunte o que aconteceu.|Cos'è successo?|successo
Conte: de repente o telefone tocou.|All'improvviso è suonato il telefono.|all'improvviso,suonato`,
      sent: `Mentre dormivo, è suonato il telefono|Enquanto eu dormia, o telefone tocou
Pioveva quando sono uscito|Chovia quando saí
All'improvviso è arrivato Marco|De repente chegou o Marco
C'era molta gente in piazza|Havia muita gente na praça
Ho perso le chiavi|Perdi as chaves
Cosa è successo ieri?/Cos'è successo ieri?|O que aconteceu ontem?`
    },
    {
      id: 'a2u6', title: 'Saúde e corpo: no médico e o IMPERATIVO',
      goal: 'Explicar sintomas, entender conselhos médicos e dar instruções.',
      vocab: `la testa|a cabeça
la gola|a garganta
lo stomaco|o estômago
la schiena|as costas
la febbre|a febre
la tosse|a tosse
il raffreddore|o resfriado
mi fa male|me dói
la ricetta|a receita
la medicina|o remédio
il medico di base|o clínico geral
il pronto soccorso|o pronto-socorro`,
      grammar: { title: 'Imperativo informal (tu/voi) e formal (Lei)', explain: `
<table><tr><th></th><th>-are</th><th>-ere</th><th>-ire</th></tr>
<tr><td>tu</td><td>parl<b>a</b>!</td><td>prend<b>i</b>!</td><td>dorm<b>i</b>!</td></tr>
<tr><td>Lei</td><td>parl<b>i</b>!</td><td>prend<b>a</b>!</td><td>dorm<b>a</b>!</td></tr>
<tr><td>voi</td><td>parl<b>ate</b>!</td><td>prend<b>ete</b>!</td><td>dorm<b>ite</b>!</td></tr></table>
<p>Negativo do <i>tu</i>: <b>non + infinitivo</b>: <i>Non mangiare!</i> Outros: <i>Non mangi!</i> (Lei), <i>Non mangiate!</i> (voi).</p>
<p>Irregulares (tu/Lei): fare → <b>fa'/faccia</b>, andare → <b>va'/vada</b>, stare → <b>sta'/stia</b>, dire → <b>di'/dica</b>, venire → <b>vieni/venga</b>, avere pazienza → <b>abbi/abbia</b>.</p>
<p><b>Mi fa male</b> + singular / <b>mi fanno male</b> + plural: <i>Mi fa male la testa. Mi fanno male i piedi.</i></p>` },
      ex: `Mi ___ male la testa.|fa|fanno,fai
Mi ___ male le gambe.|fanno|fa,fai
Signora, ___ questa medicina. (prendere, Lei)|prenda|prendi,prende
Marco, ___ molta acqua! (bere, tu)|bevi|beva,bere
Non ___ troppo! (mangiare, tu)|mangiare|mangi,mangia
Signor Rossi, ___ a letto due giorni. (stare, Lei)|stia|sta',stai
Ragazzi, ___ qui! (venire, voi)|venite|vieni,venga
___ attenzione! (fare, tu)|Fa'|Faccia,Fai attenzione,Facci
Dottore, ho la ___ a 38.|febbre|tosse,gola
Mi ___ dica, cosa si sente? (Lei)|dica|di',dice`,
      dialogue: `Medico: Buongiorno, si accomodi. Cosa si sente?
Filipe: Da tre giorni ho mal di gola e la tosse.
Medico: Ha la febbre?
Filipe: Sì, ieri sera avevo trentotto.
Medico: Apra la bocca, per favore... È una piccola infezione.
Filipe: Devo prendere qualcosa?
Medico: Prenda questo sciroppo tre volte al giorno e beva molta acqua. Non esca per due giorni.
Filipe: Grazie, dottore. Ho bisogno della ricetta?
Medico: Sì, ecco la ricetta per la farmacia.`,
      talk: `Diga ao médico que dói a cabeça.|Dottore, mi fa male la testa.|mi fa male,testa
Diga que você tem febre e tosse.|Ho la febbre e la tosse.|febbre,tosse
Dê um conselho a um amigo: beba muita água e descanse.|Bevi molta acqua e riposati.|bevi,riposati
Diga a um senhor (formal): tome este remédio.|Prenda questa medicina.|prenda`,
      sent: `Mi fa male lo stomaco|Meu estômago dói
Ho il raffreddore|Estou resfriado
Prenda questa medicina|Tome este remédio (formal)
Non uscire stasera|Não saia hoje à noite
Bevete molta acqua|Bebam muita água
Devo andare dal medico|Preciso ir ao médico`
    },
    {
      id: 'a2u7', title: 'Pronomes diretos: LO, LA, LI, LE',
      goal: 'Evitar repetições usando pronomes objeto direto.',
      vocab: `comprare|comprar
cercare|procurar
trovare|encontrar
conoscere|conhecer
aspettare|esperar
invitare|convidar
chiamare|ligar/chamar
aiutare|ajudar
portare|levar/trazer
ordinare|pedir (no restaurante)/encomendar
la spesa|as compras (mercado)
il regalo|o presente`,
      grammar: { title: 'Pronomes diretos', explain: `
<p><b>mi</b> (me), <b>ti</b> (te), <b>lo</b> (o), <b>la</b> (a), <b>La</b> (o senhor/a senhora), <b>ci</b> (nos), <b>vi</b> (vos), <b>li</b> (os), <b>le</b> (as).</p>
<p>Ficam antes do verbo: <i>Il pane? <b>Lo</b> compro io.</i> <i>Conosci Giulia? Sì, <b>la</b> conosco.</i></p>
<p>Com infinitivo, unidos ao final: <i>Devo chiamar<b>la</b></i>.</p>
<p>No passato prossimo, <i>lo/la</i> viram <b>l'</b> e o particípio concorda com lo/la/li/le: <i>La pizza? L'ho mangiat<b>a</b>. I libri? Li ho lett<b>i</b>. Le chiavi? Le ho pres<b>e</b>.</i></p>` },
      ex: `Il caffè? ___ prendo amaro.|Lo|La,Li
La pizza? ___ mangio sempre.|La|Lo,Le
I biscotti? ___ compro io.|Li|Le,Lo
Le chiavi? ___ cerco da un'ora.|Le|Li,La
Conosci Marco? Sì, ___ conosco.|lo|la,gli
Giulia, ___ chiamo domani! (te)|ti|mi,ci
Il libro? ___ ho letto ieri.|L'|Lo,Li
Le foto? Le ho ___. (vedere)|viste|visto,visti
Devo aiutar___ con la valigia. (ela)|la|lo,le
Signora, ___ aspetto alla stazione. (a senhora, formal)|La|Le,Lo`,
      dialogue: `Giulia: Hai comprato il regalo per Marco?
Filipe: Sì, l'ho comprato ieri. È un libro di cucina.
Giulia: E i biglietti per il concerto?
Filipe: Li ho presi online. Li ho qui sul telefono.
Giulia: Perfetto. Inviti anche Sara?
Filipe: Sì, la chiamo stasera.
Giulia: E la torta? Chi la porta?
Filipe: La porto io, l'ho ordinata in pasticceria.`,
      talk: `Responda: "Você conhece a Giulia?" — Sim, eu a conheço.|Sì, la conosco.|la conosco
Responda: "Comprou o pão?" — Sim, comprei.|Sì, l'ho comprato.|l'ho comprato
Diga que você vai ligar para seus pais amanhã (os chamo).|Li chiamo domani.|li chiamo
Responda: "Onde estão as chaves?" — Não as encontro.|Non le trovo.|le trovo`,
      sent: `Lo compro io|Eu compro (isso/ele)
La conosco bene|Eu a conheço bem
Li ho visti ieri|Eu os vi ontem
Le ho prese io|Eu as peguei
Ti aspetto davanti al bar|Te espero em frente ao bar
Devo chiamarla domani|Preciso ligar para ela amanhã`
    },
    {
      id: 'a2u8', title: 'Pronomes indiretos e PIACERE no passado',
      goal: 'Dizer a quem você dá, telefona, escreve; falar do que gostou.',
      vocab: `dare|dar
regalare|presentear
telefonare|telefonar
scrivere|escrever
spiegare|explicar
mandare|enviar
rispondere|responder
chiedere|pedir/perguntar
prestare|emprestar
consigliare|aconselhar
sembrare|parecer
interessare|interessar`,
      grammar: { title: 'Pronomes indiretos (a quem?)', explain: `
<p><b>mi</b> (a mim), <b>ti</b> (a ti), <b>gli</b> (a ele), <b>le</b> (a ela), <b>Le</b> (ao senhor/à senhora), <b>ci</b> (a nós), <b>vi</b> (a vocês), <b>gli</b> (a eles/elas).</p>
<p><i>Telefono a Marco → <b>Gli</b> telefono. Scrivo a Giulia → <b>Le</b> scrivo.</i></p>
<p>No passato prossimo, o particípio <b>não</b> concorda com o indireto: <i>Le ho telefonat<b>o</b></i>.</p>
<p><b>Piacere</b> no passado usa <b>essere</b> e concorda com a coisa: <i>Mi è piaciut<b>o</b> il film. Mi è piaciut<b>a</b> la pizza. Mi sono piaciut<b>i</b> i musei.</i></p>` },
      ex: `Telefono a Marco: ___ telefono.|Gli|Le,Lo
Scrivo a Giulia: ___ scrivo.|Le|Gli,La
Signore, ___ do il mio numero. (ao senhor)|Le|Gli,La
Ai miei genitori ___ ho regalato un viaggio.|gli|li,le
Mi ___ piaciuto il film.|è|ha,sono
Ti è ___ la cena? (piacere)|piaciuta|piaciuto,piaciute
Ci sono ___ molto i musei. (piacere)|piaciuti|piaciuto,piaciute
Ieri ___ ho telefonato. (a ela)|le|la,gli
Puoi spiegar___ la regola? (a mim)|mi|me,ti
Cosa ___ sembra questa casa? (a você)|ti|te,tu`,
      dialogue: `Giulia: Cosa regali a tua moglie per il compleanno?
Filipe: Le regalo un corso di ceramica. Le piacciono le cose fatte a mano.
Giulia: Bella idea! E ai tuoi genitori, cosa hai mandato per Natale?
Filipe: Gli ho mandato un pacco con prodotti italiani.
Giulia: Sono piaciuti?
Filipe: Sì, gli sono piaciuti tantissimo, soprattutto il parmigiano.
Giulia: Mi dai il nome del negozio?
Filipe: Certo, ti mando il link stasera.`,
      talk: `Diga que você vai telefonar para o Marco (gli).|Gli telefono stasera.|gli telefono
Diga que você gostou muito do filme.|Il film mi è piaciuto molto.|mi è piaciuto
Diga que você deu um presente à sua mãe (le).|Le ho dato un regalo./Le ho regalato un regalo.|le ho
Peça a um amigo: você pode me explicar?|Mi puoi spiegare?/Puoi spiegarmi?|spiegar`,
      sent: `Gli ho scritto una mail|Escrevi um e-mail para ele
Le telefono domani|Ligo para ela amanhã
Mi è piaciuta la città|Gostei da cidade
Ci sono piaciuti i musei|Gostamos dos museus
Ti mando le foto|Te mando as fotos
Le do il mio numero, signora|Dou-lhe meu número, senhora`
    },
    {
      id: 'a2u9', title: 'Planos: o FUTURO SEMPLICE',
      goal: 'Falar de planos, previsões e suposições.',
      vocab: `l'anno prossimo|o ano que vem
tra un mese|daqui a um mês
il progetto|o projeto/plano
trasferirsi|mudar-se
cercare lavoro|procurar trabalho
sposarsi|casar-se
risparmiare|economizar
la cittadinanza|a cidadania
il futuro|o futuro
forse|talvez
sicuramente|com certeza
sperare|esperar (ter esperança)`,
      grammar: { title: 'Futuro semplice', explain: `
<table><tr><th>parlare</th><th>prendere</th><th>partire</th></tr>
<tr><td>parl<b>erò</b></td><td>prend<b>erò</b></td><td>part<b>irò</b></td></tr>
<tr><td>parl<b>erai</b></td><td>prend<b>erai</b></td><td>part<b>irai</b></td></tr>
<tr><td>parl<b>erà</b></td><td>prend<b>erà</b></td><td>part<b>irà</b></td></tr>
<tr><td>parl<b>eremo</b></td><td>prend<b>eremo</b></td><td>part<b>iremo</b></td></tr>
<tr><td>parl<b>erete</b></td><td>prend<b>erete</b></td><td>part<b>irete</b></td></tr>
<tr><td>parl<b>eranno</b></td><td>prend<b>eranno</b></td><td>part<b>iranno</b></td></tr></table>
<p>Irregulares: essere → <b>sarò</b>, avere → <b>avrò</b>, andare → <b>andrò</b>, fare → <b>farò</b>, potere → <b>potrò</b>, dovere → <b>dovrò</b>, venire → <b>verrò</b>, volere → <b>vorrò</b>, vedere → <b>vedrò</b>, stare → <b>starò</b>.</p>
<p>Também expressa suposição: <i>Che ore sono? Saranno le tre</i> (devem ser três horas).</p>` },
      ex: `L'anno prossimo ___ in Italia. (andare, io)|andrò|anderò,vado
Domani ___ bel tempo. (fare)|farà|fará,fa
Quando ___ la cittadinanza? (avere, tu)|avrai|averai,avrà
Noi ___ a Roma a giugno. (trasferirsi)|ci trasferiremo|ci trasferiamo,si trasferiranno
Tra un mese Giulia ___ trent'anni. (compiere)|compirà|compierà,compie
Voi ___ venire alla festa? (potere)|potrete|poterete,potrei
Loro ___ in estate. (sposarsi)|si sposeranno|si sposerano,si sposano
Dove ___ Marco adesso? Forse a casa. (essere)|sarà|è stato,sarò
Io ___ molto per l'esame. (studiare)|studierò|studiarò,studio
Che ore sono? ___ le dieci. (suposição)|Saranno|Sono state,Sarà`,
      dialogue: `Giulia: Quali sono i tuoi progetti per l'anno prossimo?
Filipe: Prima di tutto farò l'esame di italiano B1.
Giulia: E poi?
Filipe: Poi presenterò la domanda di cittadinanza. Spero di averla in due anni.
Giulia: Vi trasferirete in Italia?
Filipe: Forse. Mia moglie cercherà lavoro a Bologna e io lavorerò da remoto.
Giulia: Sarà un'avventura!
Filipe: Sì, e risparmieremo per comprare una casa.`,
      talk: `Diga o que você fará no ano que vem.|L'anno prossimo farò l'esame B1.|farò,prossimo
Diga que você vai morar na Itália daqui a dois anos.|Tra due anni andrò a vivere in Italia.|tra,andrò
Pergunte a um amigo o que ele fará no verão.|Cosa farai quest'estate?|farai
Faça uma suposição: "Ele deve estar em casa".|Sarà a casa.|sarà`,
      sent: `L'anno prossimo andrò in Italia|No ano que vem irei à Itália
Domani pioverà|Amanhã vai chover
Faremo l'esame a giugno|Faremos a prova em junho
Avrò la cittadinanza|Terei a cidadania
Sarà stanco|Ele deve estar cansado
Tra un mese comincerò un nuovo lavoro|Daqui a um mês começarei um novo trabalho`
    },
    {
      id: 'a2u10', title: 'Burocracia: CI e NE no Comune',
      goal: 'Resolver assuntos no Comune, na Questura e no correio; usar ci e ne.',
      vocab: `il Comune|a prefeitura
l'anagrafe|o cartório de registro civil
il permesso di soggiorno|a autorização de residência
la carta d'identità|a carteira de identidade
il codice fiscale|o CPF italiano
il modulo|o formulário
compilare|preencher
la firma|a assinatura
l'ufficio postale|a agência dos correios
la residenza|a residência
il certificato|a certidão
l'appuntamento|o agendamento/horário marcado`,
      grammar: { title: 'Partículas CI (lugar) e NE (quantidade/de isso)', explain: `
<p><b>Ci</b> substitui um lugar: <i>Vai al Comune? Sì, <b>ci</b> vado domani.</i> Também em expressões: <i>ci vuole/ci vogliono</i> (leva/são necessários): <i>Ci vuole un'ora. Ci vogliono due foto.</i></p>
<p><b>Ne</b> substitui uma quantidade ou "disso/dele": <i>Quante foto hai? <b>Ne</b> ho due. Quanti moduli? <b>Ne</b> compilo uno. Cosa <b>ne</b> pensi?</i> (o que você acha disso?)</p>
<p>No passato com <i>ne</i>, o particípio concorda com a quantidade: <i>Di mele, ne ho comprat<b>e</b> tre.</i></p>` },
      ex: `Vai in Questura? Sì, ___ vado domani.|ci|ne,la
Quanti documenti hai? ___ ho tre.|Ne|Ci,Li
___ vuole un'ora per arrivare.|Ci|Ne,Si
___ vogliono due fototessere.|Ci|Ne,Si
Cosa ___ pensi della nuova legge?|ne|ci,lo
Sei mai stato a Roma? Sì, ___ sono stato due volte.|ci|ne,lo
Quanti caffè bevi? ___ bevo tre al giorno.|Ne|Li,Ci
Devo ___ il modulo. (preencher)|compilare|compiere,riempire
Hai il codice ___?|fiscale|fiscal,civile
Ho preso un ___ all'anagrafe per giovedì.|appuntamento|appuntamente,impegno`,
      dialogue: `Impiegato: Buongiorno, ha l'appuntamento?
Filipe: Sì, alle dieci. Devo chiedere il certificato di residenza.
Impiegato: Ha compilato il modulo?
Filipe: Sì, eccolo. Ci vuole anche una marca da bollo?
Impiegato: Sì, ne serve una da sedici euro. La può comprare dal tabaccaio.
Filipe: Il tabaccaio è qui vicino?
Impiegato: Sì, ce n'è uno in piazza. Ci vogliono cinque minuti a piedi.
Filipe: Perfetto, ci vado subito e torno.`,
      talk: `Diga que você tem um horário marcado às dez.|Ho un appuntamento alle dieci.|appuntamento,alle dieci
Responda: "Vai ao Comune?" — Sim, vou amanhã (use ci).|Sì, ci vado domani.|ci vado
Responda: "Quantas fotos você tem?" — Tenho duas (use ne).|Ne ho due.|ne ho
Pergunte quanto tempo leva (ci vuole).|Quanto tempo ci vuole?|ci vuole`,
      sent: `Ci vado domani mattina|Vou lá amanhã de manhã
Ne ho due|Tenho dois (disso)
Ci vuole un'ora|Leva uma hora
Devo compilare questo modulo|Preciso preencher este formulário
Ho bisogno del codice fiscale|Preciso do codice fiscale
Cosa ne pensi?|O que você acha disso?`
    }
  ]
});
