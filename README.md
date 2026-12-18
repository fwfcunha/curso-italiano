# 🇮🇹 Italiano A0 → B1: curso pessoal para a cidadania

Curso de italiano do zero ao **B1**, com **uma lição de 15 minutos por dia**. O objetivo é passar na prova de certificação exigida para a cidadania italiana (CILS, CELI, PLIDA ou Cert.it, nível B1).

## Como usar

- **Online:** abra o site do GitHub Pages deste repositório, se estiver ativado.
- **No computador:** baixe o repositório e abra `index.html` no navegador. Não precisa de instalação nem de servidor. Use Chrome ou Edge para ter voz e microfone.

O progresso fica salvo no navegador (`localStorage`). Na aba **Progresso** você pode exportar um backup `.json` e importá-lo em outro aparelho.

## Estrutura do curso (186 lições)

| Nível | Unidades | Lições | Conteúdo principal |
|---|---|---|---|
| **A1** · Iniciante | 10 | 60 + teste | essere/avere, artigos, presente, preposições, piacere, compras |
| **A2** · Básico | 10 | 60 + teste | passato prossimo, imperfetto, reflexivos, imperativo, pronomes, futuro, ci/ne, burocracia |
| **B1** · Intermediário | 10 | 60 + teste | condizionale, comparativos, relativos, congiuntivo, trapassato, pronomes combinados, período hipotético, passiva, discurso indireto |
| **Prova** | — | 3 simulados | escuta, leitura, reflexão sobre a língua, escrita e oral (formato B1 Cittadinanza) |

Cada unidade tem 6 lições de cerca de 15 minutos:

1. 📚 **Vocabulário**: flashcards com áudio e um quiz
2. 🧩 **Gramática**: explicação em português e exercícios de múltipla escolha
3. 💬 **Conversação**: diálogo com áudio e situações para responder falando (🎤) ou escrevendo
4. ✍️ **Prática escrita**: completar frases e traduzir
5. 🎧 **Escuta e ditado**: ouvir e escrever
6. 🔁 **Revisão**: mistura de tudo; é preciso 60% para concluir

O app tem abas para **Hoje** (lição do dia e % do curso), **Curso** (mapa completo), **Conversação**, **Gramática** (consulta e treino livre), **Prova B1** (formato, fontes e simulados) e **Progresso** (histórico de atividades, horas, sequência de dias e backup).

## Fontes de referência

O programa segue os descritores do QCER e os conteúdos oficiais do nível B1. Os exercícios e textos foram escritos para este curso, sem copiar material protegido.

- [Università di Padova (CLA): diferenças entre o B1 padrão e o B1 Cittadinanza (CILS)](https://cla.unipd.it/en/wp-content/uploads/2025/09/Differenze-tra-B1-standard-e-B1-Cittadinanza_CILS.pdf)
- [Istituto Italiano di Cultura / MAECI: conteúdos do nível B1 (syllabus UNO-B1)](https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-B1.pdf)
- [Università per Stranieri di Perugia: descrição da prova CELI B1](https://www.unistrapg.it/sites/default/files/docs/certificazioni/celi-i-b1-descrizione-esame.pdf)
- [Embaixada da Itália: certificação linguística para a cidadania](https://ambwashingtondc.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/cittadinanza-2/cittadinanza-italiana-per-matrimonio/documentazione-richiesta/certificazione-linguistica-e-costi/)
- [Conselho da Europa: QCER](https://www.coe.int/en/web/common-european-framework-reference-languages)

## Estrutura do código

```
index.html          página única
css/style.css       visual (claro/escuro, celular)
js/app.js           motor das lições, progresso, voz e telas
js/data/a1.js       conteúdo A1  ┐
js/data/a2.js       conteúdo A2  ├ formato de texto simples, fácil de editar
js/data/b1.js       conteúdo B1  ┘
js/data/exam.js     informações da prova e simulados
```

Para adicionar ou corrigir conteúdo, edite os arquivos em `js/data/`. O formato de cada linha está explicado no topo de `a1.js`.
