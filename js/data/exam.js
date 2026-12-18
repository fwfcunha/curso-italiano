// Informações da prova e simulados no formato B1 Cittadinanza (conteúdo original)
window.EXAM = {
  info: `
<h3>Por que B1?</h3>
<p>Desde a Lei 132/2018, quem pede a cidadania italiana <b>por casamento ou por residência</b> precisa comprovar conhecimento da língua italiana de nível <b>B1</b> do Quadro Europeu (QCER). Quem é reconhecido por descendência (<i>iure sanguinis</i>) normalmente não precisa da prova, mas as regras mudaram em 2025. <b>Confirme a sua situação com o consulado.</b></p>
<h3>Quem emite o certificado</h3>
<p>Os certificados aceitos são os dos entes da associação CLIQ, entre eles: <b>CILS</b> (Università per Stranieri di Siena), <b>CELI</b> (Università per Stranieri di Perugia), <b>PLIDA</b> (Società Dante Alighieri) e <b>Cert.it</b> (Università Roma Tre).</p>
<h3>Formato do CILS B1 Cittadinanza</h3>
<ul>
<li><b>Ascolto</b> (compreensão oral): 2 tarefas</li>
<li><b>Comprensione della lettura e riflessione sulla lingua</b>: 2 tarefas</li>
<li><b>Produzione scritta</b>: 1 tarefa (ex.: e-mail ou mensagem)</li>
<li><b>Produzione orale</b>: 1 tarefa (apresentação e conversa com o examinador)</li>
</ul>
<p>O B1 Cittadinanza serve <b>só</b> para a cidadania e não permite guardar as partes aprovadas: se reprovar, refaz tudo. O B1 "padrão" tem mais tarefas, mas também vale para trabalho e estudo.</p>
<h3>Fontes usadas para montar o programa</h3>
<ul>
<li><a href="https://cla.unipd.it/en/wp-content/uploads/2025/09/Differenze-tra-B1-standard-e-B1-Cittadinanza_CILS.pdf" target="_blank">Università di Padova (CLA): B1 padrão × B1 Cittadinanza (CILS)</a></li>
<li><a href="https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-B1.pdf" target="_blank">Istituto Italiano di Cultura (Ministério das Relações Exteriores): conteúdos do nível B1 (syllabus UNO-B1)</a></li>
<li><a href="https://www.unistrapg.it/sites/default/files/docs/certificazioni/celi-i-b1-descrizione-esame.pdf" target="_blank">Università per Stranieri di Perugia: descrição da prova CELI B1</a></li>
<li><a href="https://ambwashingtondc.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/cittadinanza-2/cittadinanza-italiana-per-matrimonio/documentazione-richiesta/certificazione-linguistica-e-costi/" target="_blank">Embaixada da Itália: certificação linguística para cidadania</a></li>
<li><a href="https://www.coe.int/en/web/common-european-framework-reference-languages" target="_blank">Conselho da Europa: Quadro Europeu Comum de Referência (QCER)</a></li>
</ul>
<h3>Materiais gratuitos recomendados para complementar</h3>
<ul>
<li><a href="https://www.raiplay.it" target="_blank">RaiPlay</a> e <a href="https://www.raiplaysound.it" target="_blank">RaiPlay Sound</a>: TV e rádio italianas (escuta real).</li>
<li><a href="https://www.unistrasi.it" target="_blank">Università per Stranieri di Siena</a>: exemplos de provas CILS na área de certificação.</li>
<li><a href="https://www.unistrapg.it" target="_blank">Università per Stranieri di Perugia</a>: exemplos de provas CELI.</li>
<li><a href="https://www.ladante.it" target="_blank">Società Dante Alighieri</a>: informações e exemplos do PLIDA.</li>
<li><a href="https://www.treccani.it" target="_blank">Treccani</a>: dicionário e gramática de referência.</li>
</ul>`,
  mocks: [
    {
      id: 'sim1', title: 'Simulado 1 · A vida no bairro',
      reading: {
        text: `Cari vicini,
vi scrivo a nome del comitato di quartiere. Sabato prossimo, dalle 9 alle 13, organizziamo una giornata di pulizia del parco di via Garibaldi. Il Comune ci darà guanti, sacchi e acqua per tutti i partecipanti. Chi vuole partecipare deve iscriversi entro giovedì sera, scrivendo un'email al comitato o lasciando il proprio nome al bar della piazza. Alla fine della mattinata ci sarà un piccolo pranzo offerto dalla pizzeria "Da Gino". In caso di pioggia, l'iniziativa sarà rimandata alla settimana successiva. Vi aspettiamo numerosi, anche con i bambini!
Il comitato di quartiere`,
        questions: [
          { q: 'Che cosa si organizza sabato?', opts: ['Una festa in pizzeria', 'La pulizia del parco', 'Una riunione al Comune'], a: 1 },
          { q: 'Chi fornisce guanti e sacchi?', opts: ['Il bar della piazza', 'I partecipanti', 'Il Comune'], a: 2 },
          { q: 'Entro quando bisogna iscriversi?', opts: ['Giovedì sera', 'Sabato mattina', 'Venerdì a pranzo'], a: 0 },
          { q: 'Cosa succede se piove?', opts: ['Si fa lo stesso', 'Si rimanda di una settimana', 'Si va in pizzeria'], a: 1 }
        ]
      },
      cloze: { text: 'Ieri ___ (andare, io) al Comune ___ chiedere il certificato. L\'impiegata mi ha detto ___ tornare lunedì, perché il sistema non ___ (funzionare).', answers: ['sono andato/sono andata', 'per', 'di', 'funzionava'] },
      listening: {
        text: 'Attenzione, attenzione. Il treno regionale per Firenze delle ore dieci e quindici partirà con un ritardo di circa venti minuti dal binario sei, invece che dal binario tre. Ci scusiamo per il disagio.',
        questions: [
          { q: 'Dove va il treno?', opts: ['A Firenze', 'A Roma', 'A Bologna'], a: 0 },
          { q: 'Quanto ritardo ha?', opts: ['Dieci minuti', 'Quindici minuti', 'Venti minuti'], a: 2 },
          { q: 'Da quale binario parte?', opts: ['Tre', 'Sei', 'Dieci'], a: 1 }
        ]
      },
      writing: 'Scrivi un\'email (80–100 parole) al comitato di quartiere: ti iscrivi alla giornata di pulizia, dici con chi verrai e chiedi un\'informazione sull\'orario o sul pranzo.',
      speaking: ['Si presenti: come si chiama, da dove viene, che lavoro fa?', 'Descriva il quartiere in cui vive. Che cosa le piace e che cosa cambierebbe?', 'Racconti una giornata in cui ha aiutato qualcuno.']
    },
    {
      id: 'sim2', title: 'Simulado 2 · Trabalho e serviços',
      reading: {
        text: `AVVISO AI CITTADINI
Dal 1° marzo l'Ufficio Anagrafe del Comune riceve il pubblico solo su appuntamento. È possibile prenotare online sul sito del Comune oppure telefonando al numero verde dal lunedì al venerdì, dalle 8:30 alle 12:30. Per il rilascio della carta d'identità elettronica è necessario presentare una fototessera recente, il documento scaduto o la denuncia di smarrimento, e la ricevuta del pagamento. Il documento verrà spedito a casa entro sei giorni lavorativi. Per urgenze documentate (viaggi, motivi di salute) è previsto uno sportello dedicato il mercoledì pomeriggio.`,
        questions: [
          { q: 'Come si accede all\'Ufficio Anagrafe dal 1° marzo?', opts: ['Senza appuntamento', 'Solo su appuntamento', 'Solo il mercoledì'], a: 1 },
          { q: 'Quando si può telefonare?', opts: ['Tutti i giorni', 'Dal lunedì al venerdì, la mattina', 'Il mercoledì pomeriggio'], a: 1 },
          { q: 'Come si riceve la carta d\'identità?', opts: ['Si ritira subito', 'Arriva a casa per posta', 'Si scarica online'], a: 1 },
          { q: 'Lo sportello per le urgenze è...', opts: ['il mercoledì pomeriggio', 'il lunedì mattina', 'ogni giorno'], a: 0 }
        ]
      },
      cloze: { text: 'Gentile direttore, Le scrivo ___ chiedere un giorno di ferie. Se ___ (essere) possibile, vorrei ___ (prendere) venerdì prossimo. La ringrazio ___ anticipo.', answers: ['per', 'fosse/è', 'prendere', 'in'] },
      listening: {
        text: 'Pronto, buongiorno, sono Laura dello studio medico Bianchi. La chiamo per spostare il suo appuntamento di giovedì. Il dottore purtroppo non c\'è, quindi le proponiamo venerdì alle sedici e trenta. Se non le va bene, ci richiami entro domani. Grazie e arrivederci.',
        questions: [
          { q: 'Perché chiama Laura?', opts: ['Per cancellare un esame', 'Per spostare un appuntamento', 'Per chiedere un pagamento'], a: 1 },
          { q: 'Quale nuovo giorno propone?', opts: ['Giovedì', 'Venerdì', 'Lunedì'], a: 1 },
          { q: 'A che ora?', opts: ['Alle 16:30', 'Alle 13:30', 'Alle 10:30'], a: 0 }
        ]
      },
      writing: 'Scrivi un\'email formale (80–100 parole) all\'Ufficio Anagrafe: hai perso la carta d\'identità, devi partire tra dieci giorni e chiedi un appuntamento urgente.',
      speaking: ['Parli del suo lavoro o dei suoi studi.', 'Secondo lei, è meglio vivere in una grande città o in un piccolo paese? Perché?', 'Racconti un problema che ha avuto con un ufficio o un servizio e come l\'ha risolto.']
    },
    {
      id: 'sim3', title: 'Simulado 3 · Tradições e tempo livre',
      reading: {
        text: `In molte città italiane la domenica è ancora il giorno del pranzo in famiglia. Nonni, figli e nipoti si riuniscono intorno al tavolo e il pranzo può durare anche tre ore. Negli ultimi anni, però, le abitudini stanno cambiando: molti giovani lavorano nel fine settimana o vivono lontano dai genitori. Secondo un'indagine recente, una famiglia su tre si incontra la domenica solo una o due volte al mese. Nonostante questo, gli italiani considerano ancora il pranzo domenicale un momento importante per parlare, raccontare la settimana e stare insieme.`,
        questions: [
          { q: 'Di che cosa parla il testo?', opts: ['Della cucina regionale', 'Del pranzo domenicale in famiglia', 'Del lavoro dei giovani'], a: 1 },
          { q: 'Perché le abitudini cambiano?', opts: ['Perché il cibo costa troppo', 'Perché molti giovani lavorano o vivono lontano', 'Perché i nonni non cucinano'], a: 1 },
          { q: 'Quante famiglie si incontrano raramente la domenica?', opts: ['Una su tre', 'Una su due', 'Tutte'], a: 0 },
          { q: 'Il pranzo domenicale oggi è...', opts: ['scomparso', 'ancora considerato importante', 'solo per i giovani'], a: 1 }
        ]
      },
      cloze: { text: 'Da bambino ___ (passare, io) le vacanze dai nonni. Ogni mattina mia nonna ___ (preparare) il pane. Un giorno ___ (cadere, io) dalla bicicletta, ma per fortuna non mi sono fatto male.', answers: ['passavo', 'preparava', 'sono caduto/sono caduta'] },
      listening: {
        text: 'Ciao Marta, sono Paolo. Sabato sera c\'è il concerto in piazza, comincia alle nove. Ci vediamo alle otto davanti alla gelateria per mangiare qualcosa prima? Porta anche tuo fratello, se vuole. Mandami un messaggio!',
        questions: [
          { q: 'Che cosa c\'è sabato?', opts: ['Una festa a casa', 'Un concerto in piazza', 'Una partita'], a: 1 },
          { q: 'A che ora si vedono?', opts: ['Alle otto', 'Alle nove', 'Alle sette'], a: 0 },
          { q: 'Dove si incontrano?', opts: ['In piazza', 'Davanti alla gelateria', 'A casa di Marta'], a: 1 }
        ]
      },
      writing: 'Scrivi un messaggio a un amico italiano (80–100 parole): racconta una festa o tradizione del Brasile, quando si celebra e che cosa si fa.',
      speaking: ['Qual è la sua festa preferita? Come la festeggia?', 'Che cosa fa di solito nel fine settimana?', 'Se potesse vivere in Italia, in quale città vivrebbe e perché?']
    }
  ]
};
