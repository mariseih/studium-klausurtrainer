"use strict";

// Quiz flow: choose a lesson, answer its questions, start a new round.
// Loading and storing own questions is in upload.js.

const startEl = document.getElementById("start");
const startTitleEl = document.getElementById("start-title");
const lessonsEl = document.getElementById("lessons");
const quizEl = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const backButton = document.getElementById("back");
const counterEl = document.getElementById("counter");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextButton = document.getElementById("next");
const scorePercentEl = document.getElementById("score-percent");
const scoreCountEl = document.getElementById("score-count");
const scoreBarEl = document.getElementById("score-bar");
const uploadInfoEl = document.getElementById("upload-info");
const uploadButton = document.getElementById("upload-button");
const uploadRemoveButton = document.getElementById("upload-remove");
const uploadInput = document.getElementById("upload-input");
const uploadStatusEl = document.getElementById("upload-status");

// State of the current round
let currentLesson = null;
let round = []; // shuffled questions
let currentIndex = 0;
let answeredCount = 0;
let correctCount = 0;

// Fisher-Yates shuffle; returns a new array.
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Shuffle the answers and keep track of where the correct one ends up.
function shuffleAnswers(question) {
  const order = shuffle(question.answers.map((_, index) => index));
  return {
    ...question,
    answers: order.map((index) => question.answers[index]),
    correct: order.indexOf(question.correct),
  };
}

// Every question appears exactly once per round, in random order.
function startRound() {
  const lastQuestion = round.length > 0 ? round[round.length - 1].question : null;
  const order = shuffle(currentLesson.questions);
  // Do not repeat the last question right at the start of the new round.
  if (order.length > 1 && order[0].question === lastQuestion) {
    order.push(order.shift());
  }
  round = order.map(shuffleAnswers);
  currentIndex = 0;
  answeredCount = 0;
  correctCount = 0;
  updateScore();
}

// Share of correct answers among the questions answered in this round.
function updateScore() {
  const percent = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  scorePercentEl.textContent = `${percent}\u00a0% richtig`;
  scoreCountEl.textContent = `${correctCount} von ${answeredCount} beantworteten`;
  scoreBarEl.style.width = `${percent}%`;
}

function createSpan(className, text) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function createButton(className, spans, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.append(...spans);
  button.addEventListener("click", onClick);
  return button;
}

function createAnswerButton(text, index) {
  const spans = [
    createSpan("answer__letter", "ABCD"[index]),
    createSpan("answer__text", text),
    createSpan("answer__mark", ""),
  ];
  return createButton("answer", spans, () => showResult(index));
}

function showQuestion() {
  const current = round[currentIndex];

  counterEl.textContent = `${currentLesson.title} · Frage ${currentIndex + 1} von ${round.length}`;
  questionEl.textContent = current.question;
  // The language matters for hyphenation and screen readers.
  questionEl.lang = current.lang;
  answersEl.lang = current.lang;
  answersEl.replaceChildren(...current.answers.map(createAnswerButton));
  feedbackEl.textContent = "";
  nextButton.hidden = true;
}

function markAnswer(button, className, mark) {
  button.classList.add(className);
  button.querySelector(".answer__mark").textContent = mark;
}

// Marks the chosen and the correct answer and updates the score.
function showResult(chosenIndex) {
  const { answers, correct } = round[currentIndex];
  const buttons = [...answersEl.children];

  buttons.forEach((button) => {
    button.disabled = true;
  });
  buttons[chosenIndex].classList.add("is-chosen");
  markAnswer(buttons[correct], "is-correct", "✓");

  answeredCount += 1;
  if (chosenIndex === correct) {
    correctCount += 1;
    feedbackEl.textContent = "Richtig!";
  } else {
    markAnswer(buttons[chosenIndex], "is-wrong", "✗");
    feedbackEl.textContent = `Leider falsch. Richtig ist „${answers[correct]}“.`;
  }

  updateScore();
  const isLastQuestion = currentIndex === round.length - 1;
  nextButton.textContent = isLastQuestion ? "Neue Runde" : "Nächste Frage";
  nextButton.hidden = false;
  nextButton.focus({ preventScroll: true });
  // With long answers the button could be hidden behind the score bar.
  nextButton.parentElement.scrollIntoView({ block: "nearest" });
}

function focusAtTop(element) {
  element.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function setQuizVisible(isVisible) {
  startEl.hidden = isVisible;
  quizEl.hidden = !isVisible;
  scoreEl.hidden = !isVisible;
}

function startLesson(lesson) {
  currentLesson = lesson;
  round = []; // a new lesson has no previous question to avoid
  startRound();
  showQuestion();
  setQuizVisible(true);
  focusAtTop(questionEl);
}

function createLessonButton(lesson) {
  const count = lesson.questions.length;
  const spans = [createSpan("lesson__title", lesson.title)];
  if (lesson.topic) {
    spans.push(createSpan("lesson__topic", lesson.topic));
  }
  spans.push(createSpan("lesson__count", count === 1 ? "1 Frage" : `${count} Fragen`));
  return createButton("lesson", spans, () => startLesson(lesson));
}

// Own lessons replace the examples. Lessons without questions are hidden.
function showLessons(ownLessons) {
  const lessons = (ownLessons || window.LESSONS).filter((lesson) => lesson.questions.length > 0);
  lessonsEl.replaceChildren(...lessons.map(createLessonButton));
  uploadInfoEl.textContent = ownLessons
    ? "Deine eigenen Fragen sind geladen. Neue Dateien ersetzen sie."
    : "Gerade siehst du Beispielfragen. Du kannst deine eigene Fragendatei laden. Sie bleibt in diesem Browser und wird nirgendwohin hochgeladen.";
  uploadRemoveButton.hidden = !ownLessons;
}

// Events

nextButton.addEventListener("click", () => {
  currentIndex += 1;
  if (currentIndex === round.length) {
    startRound();
  }
  showQuestion();
  focusAtTop(questionEl);
});

backButton.addEventListener("click", () => {
  setQuizVisible(false);
  focusAtTop(startTitleEl);
});

uploadButton.addEventListener("click", () => uploadInput.click());

uploadInput.addEventListener("change", async () => {
  const files = [...uploadInput.files];
  uploadInput.value = ""; // so the same file can be chosen again
  if (files.length === 0) return;

  uploadButton.disabled = true;
  uploadStatusEl.textContent = "";
  try {
    const lessons = await readQuestionFiles(files);
    const isStored = storeLessons(lessons);
    showLessons(lessons);
    uploadStatusEl.textContent = isStored
      ? ""
      : "Der Browser konnte die Fragen nicht speichern, sie gelten nur bis zum Schließen der Seite.";
  } catch (error) {
    uploadStatusEl.textContent = error.message;
  } finally {
    uploadButton.disabled = false;
  }
});

uploadRemoveButton.addEventListener("click", () => {
  if (!window.confirm("Eigene Fragen aus diesem Browser entfernen? Deine Datei bleibt erhalten.")) return;
  removeStoredLessons();
  showLessons(null);
  uploadStatusEl.textContent = "";
  uploadButton.focus();
});

showLessons(loadStoredLessons());
