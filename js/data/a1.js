// Nível A1 — Iniciante
// Formato das linhas:
//  vocab:    italiano|português
//  ex:       frase com ___|resposta (alternativas com /)|distrator1,distrator2
//  dialogue: Pessoa: fala
//  talk:     situação em português|resposta modelo|palavras-chave,separadas
//  sent:     frase italiana (alternativas com /)|tradução
window.COURSE = window.COURSE || { levels: [] };
COURSE.levels.push({
  id: 'A1',
  title: 'A1 · Iniciante',
  desc: 'Apresentar-se, falar da família, da casa, da rotina, pedir no bar e se orientar na cidade.',
  units: [
    {
      id: 'a1u1', title: 'Ciao! Saudações e apresentações',
      goal: 'Cumprimentar, dizer seu nome, de onde você é e perguntar o mesmo.',
      vocab: `ciao|oi / tchau
buongiorno|bom dia
buonasera|boa tarde / boa noite (chegando)
buonanotte|boa noite (indo dormir)
arrivederci|até logo
piacere|prazer
come ti chiami?|como você se chama?
mi chiamo|eu me chamo
di dove sei?|de onde você é?
sono brasiliano|sou brasileiro
grazie|obrigado
prego|de nada / por favor (entre)`,
      grammar: { title: 'Pronomes pessoais e o verbo ESSERE (ser/estar)', explain: `
<p>Os pronomes pessoais: <b>io</b> (eu), <b>tu</b> (você, informal), <b>lui/lei</b> (ele/ela), <b>Lei</b> (o senhor/a senhora, formal), <b>noi</b> (nós), <b>voi</b> (vocês), <b>loro</b> (eles/elas).</p>
<table><tr><th>essere</th><th></th></tr>
<tr><td>io sono</td><td>noi siamo</td></tr>
<tr><td>tu sei</td><td>voi siete</td></tr>
<tr><td>lui/lei/Lei è</td><td>loro sono</td></tr></table>
<p>Em italiano o pronome costuma ser omitido: <i>Sono brasiliano</i> = (Eu) sou brasileiro.</p>
<p>Atenção: <b>è</b> (com acento) = é; <b>e</b> (sem acento) = e.</p>` },
      ex: `Io ___ Filipe.|sono|sei,è
Tu ___ italiano?|sei|sono,siete
Marco ___ di Roma.|è|e,sei
Noi ___ brasiliani.|siamo|siete,sono
Voi ___ di Milano?|siete|siamo,sei
Anna e Luca ___ amici.|sono|è,siamo
Lei ___ la professoressa?|è|sei,sono
___ chiamo Paolo.|Mi|Ti,Si
Come ___ chiami?|ti|mi,si
Di dove ___, signora?|è|sei,sono`,
      dialogue: `Giulia: Ciao! Come ti chiami?
Filipe: Ciao, mi chiamo Filipe. E tu?
Giulia: Io sono Giulia. Piacere!
Filipe: Piacere mio. Di dove sei?
Giulia: Sono di Firenze. E tu, di dove sei?
Filipe: Sono brasiliano, di San Paolo.
Giulia: Che bello! Benvenuto in Italia.
Filipe: Grazie mille!`,
      talk: `Cumprimente alguém de manhã e diga seu nome.|Buongiorno! Mi chiamo Filipe.|buongiorno,chiamo
Pergunte o nome de alguém (informal).|Come ti chiami?|come,chiami
Diga de onde você é.|Sono brasiliano, di San Paolo.|sono,brasiliano
Pergunte formalmente de onde a senhora é.|Di dov'è, signora?|dov,signora`,
      sent: `Mi chiamo Filipe|Eu me chamo Filipe
Sono di San Paolo|Sou de São Paulo
Piacere di conoscerti|Prazer em te conhecer
Lei è italiana?|A senhora é italiana?
Noi siamo amici|Nós somos amigos
Buonasera, come sta?|Boa noite, como o senhor está?`
    },
    {
      id: 'a1u2', title: 'Números, idade e o verbo AVERE',
      goal: 'Contar até 100, dizer sua idade e seu telefone.',
      vocab: `uno|um
due|dois
tre|três
quattro|quatro
cinque|cinco
dieci|dez
venti|vinte
trenta|trinta
cento|cem
quanti anni hai?|quantos anos você tem?
il numero di telefono|o número de telefone
l'anno|o ano`,
      grammar: { title: 'Verbo AVERE (ter) e a idade', explain: `
<table><tr><th>avere</th><th></th></tr>
<tr><td>io ho</td><td>noi abbiamo</td></tr>
<tr><td>tu hai</td><td>voi avete</td></tr>
<tr><td>lui/lei ha</td><td>loro hanno</td></tr></table>
<p>O <b>h</b> não se pronuncia. Idade se diz com <b>avere</b>: <i>Ho trent'anni</i> = Tenho trinta anos.</p>
<p>Números: 11 undici, 12 dodici, 13 tredici, 14 quattordici, 15 quindici, 16 sedici, 17 diciassette, 18 diciotto, 19 diciannove, 20 venti, 21 ventuno, 28 ventotto (a vogal cai antes de <i>uno</i> e <i>otto</i>), 40 quaranta, 50 cinquanta, 60 sessanta, 70 settanta, 80 ottanta, 90 novanta.</p>` },
      ex: `Io ___ trentacinque anni.|ho|hai,ha
Quanti anni ___ tu?|hai|ho,ha
Mia sorella ___ venti anni.|ha|hanno,ho
Noi ___ due figli.|abbiamo|avete,hanno
Voi ___ una macchina?|avete|abbiamo,hai
I miei genitori ___ sessant'anni.|hanno|ha,avete
10 + 8 = ___|diciotto|diciassette,ventotto
20 + 1 = ___|ventuno|ventiuno,venti uno
15 = ___|quindici|cinquanta,quattordici
50 = ___|cinquanta|quindici,cinquecento`,
      dialogue: `Impiegata: Buongiorno. Nome e cognome, per favore?
Filipe: Filipe Cunha.
Impiegata: Quanti anni ha?
Filipe: Ho trentaquattro anni.
Impiegata: Ha un numero di telefono italiano?
Filipe: Sì, è tre-tre-nove, quattro-cinque-sei, sette-otto-due-uno.
Impiegata: Perfetto, grazie.
Filipe: Prego, arrivederci.`,
      talk: `Diga sua idade.|Ho trentaquattro anni.|ho,anni
Pergunte a idade de um amigo.|Quanti anni hai?|quanti,anni,hai
Diga que você tem um irmão e uma irmã.|Ho un fratello e una sorella.|ho,fratello,sorella
Diga seu número de telefone (invente).|Il mio numero è tre-tre-nove, uno-due-tre.|numero`,
      sent: `Ho trent'anni/Ho trenta anni|Tenho trinta anos
Quanti anni ha?|Quantos anos o senhor tem?
Abbiamo una casa|Nós temos uma casa
Non ho il telefono|Não tenho o telefone
Loro hanno due figli|Eles têm dois filhos
Il numero è ventotto|O número é vinte e oito`
    },
    {
      id: 'a1u3', title: 'A família e os artigos',
      goal: 'Apresentar os membros da família e usar artigos definidos.',
      vocab: `la famiglia|a família
il padre|o pai
la madre|a mãe
il fratello|o irmão
la sorella|a irmã
il figlio|o filho
la figlia|a filha
il marito|o marido
la moglie|a esposa
i nonni|os avós
lo zio|o tio
i genitori|os pais`,
      grammar: { title: 'Artigos definidos (il, lo, la, l\', i, gli, le) e possessivos', explain: `
<table><tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>masc. (consoante)</td><td><b>il</b> padre</td><td><b>i</b> padri</td></tr>
<tr><td>masc. (s+cons., z, ps, gn, y)</td><td><b>lo</b> zio, <b>lo</b> studente</td><td><b>gli</b> zii</td></tr>
<tr><td>masc. (vogal)</td><td><b>l'</b>amico</td><td><b>gli</b> amici</td></tr>
<tr><td>fem. (consoante)</td><td><b>la</b> madre</td><td><b>le</b> madri</td></tr>
<tr><td>fem. (vogal)</td><td><b>l'</b>amica</td><td><b>le</b> amiche</td></tr></table>
<p>Possessivos: <b>il mio, la mia, i miei, le mie</b> (meu), <b>il tuo, la tua</b> (teu), <b>il suo, la sua</b> (seu/dele/dela).</p>
<p>Com parentes no singular, <b>sem artigo</b>: <i>mia madre, mio fratello</i>. Mas no plural, com artigo: <i>i miei fratelli</i>.</p>` },
      ex: `___ padre di Marco è medico.|Il|Lo,La
___ zio Paolo abita a Napoli.|Lo|Il,L'
___ amica di Anna è simpatica.|L'|La,Lo
___ genitori sono in vacanza.|I|Gli,Le
___ studenti sono bravi.|Gli|I,Lo
___ sorelle di Luca sono gemelle.|Le|La,Gli
___ madre si chiama Rosa. (minha)|Mia|La mia,Mio
___ fratelli abitano a Roma. (meus)|I miei|Miei,Le mie
Come si chiama ___ moglie? (tua)|tua|la tua,tuo
Luca e ___ sorella sono alti. (sua)|sua|la sua,suo`,
      dialogue: `Giulia: Questa è una foto della mia famiglia.
Filipe: Che bella! Chi è questo signore?
Giulia: È mio padre, si chiama Roberto. E lei è mia madre.
Filipe: E i ragazzi?
Giulia: Sono i miei fratelli, Marco e Davide.
Filipe: Io ho una sorella, si chiama Ana.
Giulia: Ha figli?
Filipe: Sì, ha una figlia piccola.`,
      talk: `Diga como sua mãe se chama.|Mia madre si chiama Maria.|madre,chiama
Diga quantos irmãos você tem.|Ho un fratello e due sorelle.|ho,fratell
Apresente seu pai: "Este é meu pai".|Questo è mio padre.|questo,padre
Pergunte a um amigo se ele tem filhos.|Hai figli?|hai,figli`,
      sent: `Mia madre è brasiliana|Minha mãe é brasileira
I miei nonni sono italiani|Meus avós são italianos
Lo zio di Anna abita a Roma|O tio da Anna mora em Roma
Ho due fratelli|Tenho dois irmãos
Mio marito si chiama Luca|Meu marido se chama Luca
Gli amici di Marco sono simpatici|Os amigos do Marco são simpáticos`
    },
    {
      id: 'a1u4', title: 'A casa: gênero, plural e C\'È / CI SONO',
      goal: 'Descrever sua casa e os objetos que há nela.',
      vocab: `la casa|a casa
l'appartamento|o apartamento
la camera da letto|o quarto
la cucina|a cozinha
il bagno|o banheiro
il soggiorno|a sala
il tavolo|a mesa
la sedia|a cadeira
il letto|a cama
la finestra|a janela
la porta|a porta
il divano|o sofá`,
      grammar: { title: 'Gênero e plural dos substantivos; c\'è / ci sono', explain: `
<p>Regra geral: <b>-o</b> masculino → plural <b>-i</b> (<i>libro → libri</i>); <b>-a</b> feminino → plural <b>-e</b> (<i>casa → case</i>); <b>-e</b> masc. ou fem. → plural <b>-i</b> (<i>il fiore → i fiori; la chiave → le chiavi</i>).</p>
<p>Palavras terminadas em consoante ou com acento não mudam: <i>il bar → i bar, la città → le città</i>.</p>
<p><b>C'è</b> = há (singular), <b>ci sono</b> = há (plural): <i>In cucina c'è un tavolo. Ci sono due sedie.</i></p>
<p>Artigos indefinidos: <b>un</b> (masc.), <b>uno</b> (masc. s+cons./z), <b>una</b> (fem.), <b>un'</b> (fem. vogal).</p>` },
      ex: `In soggiorno ___ un divano.|c'è|ci sono,è
In camera ___ due finestre.|ci sono|c'è,sono
Il plurale di "libro" è ___.|libri|libre,libros
Il plurale di "sedia" è ___.|sedie|sedii,sedias
Il plurale di "città" è ___.|città|citte,cittài
Il plurale di "chiave" è ___.|chiavi|chiave,chiaves
Ho ___ appartamento piccolo.|un|una,uno
C'è ___ zaino sul letto.|uno|un,una
Abito in ___ casa grande.|una|un,un'
Lei ha ___ amica italiana.|un'|una,un`,
      dialogue: `Agente: Allora, l'appartamento ha due camere da letto.
Filipe: Quanti bagni ci sono?
Agente: C'è un bagno grande, con la doccia.
Filipe: E la cucina?
Agente: La cucina è nuova, con un tavolo e quattro sedie.
Filipe: Ci sono finestre in soggiorno?
Agente: Sì, ci sono due finestre e un balcone.
Filipe: Perfetto, mi piace!`,
      talk: `Diga quantos quartos há na sua casa.|Nella mia casa ci sono due camere da letto.|ci sono,camer
Diga que na cozinha há uma mesa.|In cucina c'è un tavolo.|cucina,c'è,tavolo
Pergunte se há um banheiro.|C'è un bagno?|c'è,bagno
Descreva: você mora em um apartamento pequeno.|Abito in un appartamento piccolo.|abito,appartamento,piccolo`,
      sent: `C'è un divano in soggiorno|Há um sofá na sala
Ci sono tre sedie|Há três cadeiras
La cucina è grande|A cozinha é grande
Abito in un appartamento|Moro em um apartamento
Le finestre sono aperte|As janelas estão abertas
Il bagno è piccolo|O banheiro é pequeno`
    },
    {
      id: 'a1u5', title: 'A rotina: presente dos verbos em -ARE',
      goal: 'Falar do que você faz no dia a dia.',
      vocab: `lavorare|trabalhar
parlare|falar
abitare|morar
studiare|estudar
mangiare|comer
cucinare|cozinhar
guardare la TV|assistir TV
ascoltare la musica|ouvir música
la mattina|de manhã
il pomeriggio|à tarde
la sera|à noite
sempre / mai|sempre / nunca`,
      grammar: { title: 'Presente indicativo: verbos em -ARE', explain: `
<table><tr><th>parlare</th><th></th></tr>
<tr><td>io parl<b>o</b></td><td>noi parl<b>iamo</b></td></tr>
<tr><td>tu parl<b>i</b></td><td>voi parl<b>ate</b></td></tr>
<tr><td>lui/lei parl<b>a</b></td><td>loro parl<b>ano</b></td></tr></table>
<p>Verbos em <b>-care/-gare</b> ganham <b>h</b> antes de i: <i>tu cerchi, noi paghiamo</i>. Verbos em <b>-iare</b> perdem um i: <i>tu mangi, tu studi</i>.</p>
<p>Negação: <b>non</b> antes do verbo: <i>Non lavoro il sabato</i>. Com <i>mai</i>: <i>Non mangio mai carne</i>.</p>` },
      ex: `Io ___ in banca. (lavorare)|lavoro|lavora,lavori
Tu ___ italiano? (parlare)|parli|parla,parlo
Marco ___ a Torino. (abitare)|abita|abito,abiti
Noi ___ la sera. (studiare)|studiamo|studiate,studiano
Voi ___ la pizza? (mangiare)|mangiate|mangiamo,mangiano
Loro ___ la TV. (guardare)|guardano|guarda,guardate
Tu ___ sempre. (mangiare)|mangi|mangii,mangia
Noi ___ il conto. (pagare)|paghiamo|pagiamo,pagamo
Io non ___ mai la domenica. (lavorare)|lavoro|lavori,lavora
Lei ___ molto bene. (cucinare)|cucina|cucino,cucinano`,
      dialogue: `Giulia: Che cosa fai di solito la mattina?
Filipe: Lavoro dalle nove alle sei in un ufficio.
Giulia: E la sera?
Filipe: La sera cucino e studio italiano quindici minuti.
Giulia: Bravo! Io la sera guardo la TV o ascolto la musica.
Filipe: Lavori anche il sabato?
Giulia: No, il sabato non lavoro mai.
Filipe: Beata te!`,
      talk: `Diga onde você trabalha.|Lavoro in un ufficio.|lavoro
Diga o que você faz à noite.|La sera cucino e studio italiano.|sera
Pergunte a um amigo se ele fala inglês.|Parli inglese?|parli,inglese
Diga que você nunca trabalha no domingo.|Non lavoro mai la domenica.|non,mai,domenica`,
      sent: `Lavoro in un ufficio|Trabalho em um escritório
Studio italiano ogni giorno|Estudo italiano todo dia
Non mangio mai carne|Nunca como carne
Loro abitano a Milano|Eles moram em Milão
La sera guardiamo la TV|À noite assistimos TV
Parli bene italiano|Você fala bem italiano`
    },
    {
      id: 'a1u6', title: 'No bar e no restaurante: -ERE, -IRE e VORREI',
      goal: 'Pedir comida e bebida educadamente e pedir a conta.',
      vocab: `il caffè|o café (expresso)
il cornetto|o croissant
l'acqua frizzante|água com gás
l'acqua naturale|água sem gás
il vino rosso|o vinho tinto
il conto|a conta
il cameriere|o garçom
vorrei|eu gostaria
prendo|eu vou querer (pego)
il primo / il secondo|o primeiro prato / o prato principal
il dolce|a sobremesa
quanto costa?|quanto custa?`,
      grammar: { title: 'Presente: verbos em -ERE e -IRE; "vorrei"', explain: `
<table><tr><th>prendere</th><th>dormire</th><th>capire (-isc-)</th></tr>
<tr><td>prend<b>o</b></td><td>dorm<b>o</b></td><td>cap<b>isco</b></td></tr>
<tr><td>prend<b>i</b></td><td>dorm<b>i</b></td><td>cap<b>isci</b></td></tr>
<tr><td>prend<b>e</b></td><td>dorm<b>e</b></td><td>cap<b>isce</b></td></tr>
<tr><td>prend<b>iamo</b></td><td>dorm<b>iamo</b></td><td>cap<b>iamo</b></td></tr>
<tr><td>prend<b>ete</b></td><td>dorm<b>ite</b></td><td>cap<b>ite</b></td></tr>
<tr><td>prend<b>ono</b></td><td>dorm<b>ono</b></td><td>cap<b>iscono</b></td></tr></table>
<p>Como <i>capire</i>: finire, preferire, pulire. <b>Vorrei</b> (eu gostaria) é a forma educada de pedir: <i>Vorrei un caffè, per favore.</i></p>` },
      ex: `Io ___ un cappuccino. (prendere)|prendo|prende,prendi
Tu cosa ___? (prendere)|prendi|prende,prendo
Lui ___ otto ore. (dormire)|dorme|dormi,dormo
Io non ___. (capire)|capisco|capo,capiscio
Noi ___ il vino rosso. (preferire)|preferiamo|preferiscono,preferisciamo
Loro ___ alle cinque. (finire)|finiscono|finono,finiamo
Voi ___ il giornale? (leggere)|leggete|leggiate,leggono
Lei ___ una lettera. (scrivere)|scrive|scrivi,scrivono
___ un'acqua naturale, per favore.|Vorrei|Voglio,Vuole
Il cameriere ___ il menu. (portare)|porta|porti,portano`,
      dialogue: `Cameriere: Buonasera, cosa prendete?
Filipe: Per me un piatto di spaghetti alla carbonara.
Giulia: Io vorrei una pizza margherita.
Cameriere: Da bere?
Filipe: Un'acqua frizzante e due bicchieri di vino rosso.
Cameriere: Benissimo. Desiderate un dolce dopo?
Giulia: Forse un tiramisù. Poi il conto, per favore.
Cameriere: Certo, subito.`,
      talk: `Peça um café educadamente.|Vorrei un caffè, per favore.|vorrei,caffè
Peça a conta.|Il conto, per favore.|conto
Pergunte quanto custa o vinho.|Quanto costa il vino?|quanto,costa
Diga que você prefere água sem gás.|Preferisco l'acqua naturale.|preferisco,naturale`,
      sent: `Vorrei un cornetto, per favore|Eu gostaria de um croissant, por favor
Il conto, per favore|A conta, por favor
Non capisco|Não entendo
Prendiamo due caffè|Vamos querer dois cafés
Quanto costa?|Quanto custa?
Preferisco il vino bianco|Prefiro o vinho branco`
    },
    {
      id: 'a1u7', title: 'Horas, dias e preposições',
      goal: 'Dizer as horas, os dias da semana e combinar compromissos.',
      vocab: `che ore sono?|que horas são?
è l'una|é uma hora
sono le tre|são três horas
e mezza|e meia
e un quarto|e quinze
meno un quarto|quinze para
lunedì|segunda-feira
mercoledì|quarta-feira
venerdì|sexta-feira
il fine settimana|o fim de semana
oggi / domani|hoje / amanhã
a che ora?|a que horas?`,
      grammar: { title: 'As horas e as preposições simples (a, in, di, da, per)', explain: `
<p><b>Che ore sono?</b> → <i>È l'una, è mezzogiorno, è mezzanotte</i> (singular); <i>Sono le due, sono le otto e mezza</i> (plural).</p>
<p>"Às" = <b>alle</b>: <i>alle nove</i>; "à uma" = <b>all'una</b>. "Das ... às" = <b>dalle ... alle</b>.</p>
<p><b>a</b> + cidade (<i>abito a Roma</i>); <b>in</b> + país/região/lugar (<i>in Italia, in ufficio, in banca</i>); <b>di</b> = de (origem/posse: <i>sono di Rio</i>); <b>da</b> = desde/de casa de (<i>vado da Marco</i>); <b>per</b> = para/por.</p>
<p>Dias da semana sem artigo = este dia: <i>lunedì vado</i>. Com artigo = toda semana: <i>il lunedì lavoro</i>.</p>` },
      ex: `Sono ___ due e mezza.|le|la,l'
È ___ una.|l'|la,le
Il film comincia ___ nove.|alle|a,le
Lavoro dalle nove ___ cinque.|alle|a,le
Abito ___ Napoli.|a|in,di
Vivo ___ Italia.|in|a,di
Sono ___ Belo Horizonte.|di|a,in
Stasera vado ___ Giulia.|da|a,di
Mario lavora ___ banca.|in|a,alla
Questo regalo è ___ te.|per|di,a`,
      dialogue: `Filipe: Scusa, che ore sono?
Giulia: Sono le sei meno un quarto.
Filipe: Ah, il corso comincia alle sei e mezza.
Giulia: Che giorni hai lezione?
Filipe: Il lunedì e il mercoledì, dalle sei e mezza alle otto.
Giulia: Venerdì sei libero? Andiamo al cinema?
Filipe: Sì, volentieri. A che ora?
Giulia: Alle nove, davanti al cinema.`,
      talk: `Pergunte que horas são.|Scusi, che ore sono?|che ore
Diga que são oito e meia.|Sono le otto e mezza.|sono le otto,mezza
Diga que você trabalha das nove às seis.|Lavoro dalle nove alle sei.|dalle,alle
Convide alguém ao cinema na sexta às nove.|Venerdì andiamo al cinema alle nove?|venerdì,cinema,alle nove`,
      sent: `Sono le sette e un quarto|São sete e quinze
È mezzogiorno|É meio-dia
Il lunedì vado in palestra|Às segundas vou à academia
Il treno parte alle otto|O trem parte às oito
Domani lavoro a casa|Amanhã trabalho em casa
Vado da mia madre domenica|Vou à casa da minha mãe no domingo`
    },
    {
      id: 'a1u8', title: 'Na cidade: direções e preposições articuladas',
      goal: 'Perguntar e indicar o caminho, falar de lugares da cidade.',
      vocab: `la stazione|a estação
la farmacia|a farmácia
il supermercato|o supermercado
la piazza|a praça
la strada / la via|a rua
a destra|à direita
a sinistra|à esquerda
dritto|reto
vicino a|perto de
lontano da|longe de
di fronte a|em frente a
l'incrocio|o cruzamento`,
      grammar: { title: 'Preposições articuladas', explain: `
<p>Preposição + artigo se unem:</p>
<table><tr><th></th><th>il</th><th>lo</th><th>l'</th><th>la</th><th>i</th><th>gli</th><th>le</th></tr>
<tr><td>a</td><td>al</td><td>allo</td><td>all'</td><td>alla</td><td>ai</td><td>agli</td><td>alle</td></tr>
<tr><td>di</td><td>del</td><td>dello</td><td>dell'</td><td>della</td><td>dei</td><td>degli</td><td>delle</td></tr>
<tr><td>da</td><td>dal</td><td>dallo</td><td>dall'</td><td>dalla</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
<tr><td>in</td><td>nel</td><td>nello</td><td>nell'</td><td>nella</td><td>nei</td><td>negli</td><td>nelle</td></tr>
<tr><td>su</td><td>sul</td><td>sullo</td><td>sull'</td><td>sulla</td><td>sui</td><td>sugli</td><td>sulle</td></tr></table>
<p><i>Vado al supermercato. La farmacia è vicino alla stazione. Il libro è sul tavolo.</i></p>` },
      ex: `Vado ___ supermercato. (a + il)|al|alla,allo
La farmacia è vicino ___ stazione. (a + la)|alla|al,all'
Il bar è di fronte ___ ospedale. (a + l')|all'|al,alla
Le chiavi sono ___ tavolo. (su + il)|sul|sulla,sullo
Abito ___ centro. (in + il)|nel|nello,in il
Torno ___ ufficio alle sei. (da + l')|dall'|dal,dalla
La casa ___ nonni è grande. (di + i)|dei|degli,del
Il treno parte ___ binario due. (da + il)|dal|dallo,del
Lavoro ___ studio di un avvocato. (in + lo)|nello|nel,nella
I bambini giocano ___ strada. (in + la)|nella|nel,alla`,
      dialogue: `Filipe: Scusi, sa dov'è la stazione?
Signora: Sì, non è lontano. Vada dritto fino all'incrocio.
Filipe: E poi?
Signora: Poi giri a destra. La stazione è in fondo alla strada.
Filipe: C'è una farmacia vicino?
Signora: Sì, di fronte alla stazione, accanto al bar.
Filipe: Grazie mille, molto gentile.
Signora: Prego, buona giornata!`,
      talk: `Pergunte educadamente onde fica a farmácia.|Scusi, dov'è la farmacia?|dov,farmacia
Diga que o supermercado fica perto da estação.|Il supermercato è vicino alla stazione.|vicino,alla stazione
Indique: siga reto e vire à esquerda.|Vada dritto e poi giri a sinistra.|dritto,sinistra
Diga que você mora no centro.|Abito nel centro./Abito in centro.|abito,centro`,
      sent: `La stazione è a destra|A estação fica à direita
Vado al supermercato|Vou ao supermercado
Il bar è di fronte alla farmacia|O bar fica em frente à farmácia
Abito lontano dal centro|Moro longe do centro
Le chiavi sono sul tavolo|As chaves estão sobre a mesa
Giri a sinistra all'incrocio|Vire à esquerda no cruzamento`
    },
    {
      id: 'a1u9', title: 'Tempo livre: verbos irregulares e PIACERE',
      goal: 'Falar de hobbies, do que gosta e do que não gosta.',
      vocab: `fare sport|praticar esporte
andare al cinema|ir ao cinema
uscire con gli amici|sair com os amigos
leggere un libro|ler um livro
giocare a calcio|jogar futebol
nuotare|nadar
viaggiare|viajar
la passeggiata|o passeio
mi piace|eu gosto (de uma coisa)
mi piacciono|eu gosto (de várias coisas)
non mi piace per niente|não gosto nada
spesso|frequentemente`,
      grammar: { title: 'Irregulares (fare, andare, venire, uscire, volere, potere) e PIACERE', explain: `
<table><tr><th>fare</th><th>andare</th><th>venire</th><th>uscire</th></tr>
<tr><td>faccio</td><td>vado</td><td>vengo</td><td>esco</td></tr>
<tr><td>fai</td><td>vai</td><td>vieni</td><td>esci</td></tr>
<tr><td>fa</td><td>va</td><td>viene</td><td>esce</td></tr>
<tr><td>facciamo</td><td>andiamo</td><td>veniamo</td><td>usciamo</td></tr>
<tr><td>fate</td><td>andate</td><td>venite</td><td>uscite</td></tr>
<tr><td>fanno</td><td>vanno</td><td>vengono</td><td>escono</td></tr></table>
<p><b>Piacere</b> funciona ao contrário do português: a coisa é o sujeito. <i>Mi piace il calcio</i> (singular ou verbo), <i>Mi piacciono i film</i> (plural). Pronomes: mi, ti, gli (a ele), le (a ela), ci, vi, gli (a eles).</p>` },
      ex: `Il sabato io ___ sport. (fare)|faccio|fa,faco
Dove ___ tu stasera? (andare)|vai|vadi,va
Noi ___ con gli amici. (uscire)|usciamo|esciamo,escono
Loro ___ dal Brasile. (venire)|vengono|venono,veniamo
Cosa ___ voi domenica? (fare)|fate|facete,fanno
Mi ___ la pizza.|piace|piacciono,piaci
Mi ___ i film italiani.|piacciono|piace,piacere
A Marco ___ piace nuotare.|gli|le,mi
A Giulia ___ piacciono i gatti.|le|gli,la
Ti ___ leggere?|piace|piacciono,piaci`,
      dialogue: `Giulia: Cosa fai nel tempo libero?
Filipe: Mi piace molto leggere e faccio sport tre volte alla settimana.
Giulia: Che sport fai?
Filipe: Nuoto e gioco a calcio con gli amici. E tu?
Giulia: Io vado spesso al cinema. Mi piacciono i film italiani.
Filipe: Anche a me! Ti piace viaggiare?
Giulia: Sì, moltissimo. Ma non mi piace per niente prendere l'aereo.
Filipe: Allora il treno è perfetto!`,
      talk: `Diga do que você gosta de fazer no tempo livre.|Nel tempo libero mi piace leggere.|mi piace
Diga que você gosta de filmes italianos.|Mi piacciono i film italiani.|piacciono,film
Pergunte a um amigo o que ele faz no sábado.|Cosa fai il sabato?|cosa fai,sabato
Diga que você não gosta nada de acordar cedo.|Non mi piace per niente svegliarmi presto.|non mi piace`,
      sent: `Mi piace viaggiare|Gosto de viajar
Mi piacciono i libri|Gosto de livros
Facciamo una passeggiata|Vamos dar um passeio
Stasera esco con gli amici|Hoje à noite saio com os amigos
A lei piace il cinema/Le piace il cinema|Ela gosta de cinema
Vengo con te|Vou com você`
    },
    {
      id: 'a1u10', title: 'Compras e roupas: adjetivos e demonstrativos',
      goal: 'Comprar roupas, descrever cores e tamanhos, falar de preços.',
      vocab: `la camicia|a camisa
i pantaloni|as calças
la giacca|o casaco/paletó
le scarpe|os sapatos
il vestito|o vestido / o terno
la taglia|o tamanho (roupa)
il numero|o número (sapato)
rosso / nero / bianco|vermelho / preto / branco
caro / economico|caro / barato
lo sconto|o desconto
posso provare?|posso experimentar?
il camerino|o provador`,
      grammar: { title: 'Concordância dos adjetivos; questo e quello', explain: `
<p>Adjetivos concordam com o substantivo: <i>un vestito ross<b>o</b>, una giacca ross<b>a</b>, pantaloni ross<b>i</b>, scarpe ross<b>e</b></i>. Os terminados em -e: <i>un libro verd<b>e</b>, libri verd<b>i</b></i>.</p>
<p><b>Questo</b> (este): questo, questa, questi, queste.</p>
<p><b>Quello</b> (aquele) segue o artigo: <i>quel vestito</i> (il), <i>quello zaino</i> (lo), <i>quell'abito</i> (l'), <i>quella giacca</i>, <i>quei pantaloni</i> (i), <i>quegli stivali</i> (gli), <i>quelle scarpe</i>.</p>
<p>Números grandes: 100 cento, 200 duecento, 1.000 mille, 2.000 duemila. Preços: <i>costa venti euro</i>.</p>` },
      ex: `Ho una giacca ___. (nero)|nera|nero,neri
Compro due camicie ___. (bianco)|bianche|bianchi,bianca
I pantaloni sono ___. (verde)|verdi|verde,verdo
___ scarpe sono belle. (este)|Queste|Questi,Questa
Quanto costa ___ vestito? (aquele)|quel|quello,quell'
Mi piace ___ zaino. (aquele)|quello|quel,quell'
___ pantaloni sono cari. (aqueles)|Quei|Quegli,Quelli
Posso provare ___ giacca? (esta)|questa|questo,queste
1.000 = ___|mille|milla,cento
Le scarpe costano ___ euro. (200)|duecento|duecenti,doscento`,
      dialogue: `Commessa: Buongiorno, posso aiutarla?
Filipe: Sì, cerco una giacca blu.
Commessa: Che taglia porta?
Filipe: La cinquanta, credo.
Commessa: Ecco, questa è molto bella. Vuole provarla?
Filipe: Sì, grazie. Dov'è il camerino? ... Mi sta bene! Quanto costa?
Commessa: Centoventi euro, ma oggi c'è uno sconto del venti per cento.
Filipe: Perfetto, la prendo.`,
      talk: `Diga que você procura uma camisa branca.|Cerco una camicia bianca.|cerco,camicia,bianca
Pergunte se pode experimentar.|Posso provare?|posso,provare
Pergunte quanto custam aqueles sapatos.|Quanto costano quelle scarpe?|quanto costano,quelle scarpe
Diga que é muito caro.|È troppo caro.|troppo,caro`,
      sent: `Questa giacca è troppo cara|Este casaco é caro demais
Quanto costano queste scarpe?|Quanto custam estes sapatos?
Porto la taglia quarantotto|Uso o tamanho quarenta e oito
Quel vestito rosso è bello|Aquele vestido vermelho é bonito
C'è uno sconto?|Há um desconto?
Posso pagare con la carta?|Posso pagar com o cartão?`
    }
  ]
});
