// Public example lesson and template for your own question file. Never put
// course material in here: load your own file on the start screen instead
// (see README.md).
//
// Lesson fields:
//   title     short name, shown on the start screen and above each question
//             ("Bsp." marks the examples; leave it out in your own file)
//   topic     what the lesson is about (optional)
//   questions list of questions
//
// Question fields:
//   lang     language of the question, "de" or "en"
//   question the question text
//   answers  exactly four possible answers
//   correct  index of the correct answer (0 = first, 3 = last)
window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  title: "Bsp. Lektion 1",
  topic: "Geschichte und Geografie",
  questions: [
    {
      lang: "de",
      question: "Wer war der erste deutsche Bundeskanzler?",
      answers: ["Ludwig Erhard", "Konrad Adenauer", "Willy Brandt", "Theodor Heuss"],
      correct: 1,
    },
    {
      lang: "de",
      question: "Wie heißt der höchste Berg der Erde?",
      answers: ["Mount Everest", "K2", "Kangchendzönga", "Lhotse"],
      correct: 0,
    },
    {
      lang: "de",
      question: "Wie heißt die Hauptstadt von Australien?",
      answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
      correct: 2,
    },
    {
      lang: "de",
      question: "Was war der weltweit erste Nationalpark?",
      answers: [
        "Yosemite-Nationalpark (USA)",
        "Banff-Nationalpark (Kanada)",
        "Serengeti-Nationalpark (Tansania)",
        "Yellowstone-Nationalpark (USA)",
      ],
      correct: 3,
    },
  ],
});
