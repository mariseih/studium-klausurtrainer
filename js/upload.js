"use strict";

// Loads the user's own question files. Nothing is sent to a server: the files
// are read in the browser and the questions are kept in localStorage.

const STORAGE_KEY = "studium-klausurtrainer.lessons";
const SANDBOX_TIMEOUT_MS = 5000;

// Question files are JavaScript, so they run in a sandboxed frame that cannot
// reach this page or its storage. Only plain data comes back.
const SANDBOX_HTML = `<!DOCTYPE html>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'">
<script>
  addEventListener("message", (event) => {
    let result;
    try {
      window.LESSONS = [];
      new Function(event.data)();
      result = { json: JSON.stringify(window.LESSONS) };
    } catch (error) {
      result = { error: String(error) };
    }
    parent.postMessage(result, "*");
  }, { once: true });
<\/script>`;

// Runs the code of a question file and returns its lessons as JSON.
function runInSandbox(code) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.hidden = true;
    frame.srcdoc = SANDBOX_HTML;

    const finish = (callback, value) => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      frame.remove();
      callback(value);
    };
    const onMessage = (event) => {
      if (event.source !== frame.contentWindow) return;
      const { json, error } = event.data || {};
      if (typeof json === "string") {
        finish(resolve, json);
      } else {
        finish(reject, new Error(`Die Datei enthält einen Fehler (${error}).`));
      }
    };
    const timer = setTimeout(
      () => finish(reject, new Error("Die Datei konnte nicht gelesen werden.")),
      SANDBOX_TIMEOUT_MS
    );

    window.addEventListener("message", onMessage);
    frame.addEventListener("load", () => frame.contentWindow.postMessage(code, "*"), { once: true });
    document.body.append(frame);
  });
}

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isValidQuestion(item) {
  return (
    Boolean(item) &&
    isText(item.question) &&
    Array.isArray(item.answers) &&
    item.answers.length === 4 &&
    item.answers.every(isText) &&
    [0, 1, 2, 3].includes(item.correct)
  );
}

// Returns a lesson with only the known fields or throws an error that says
// what to fix.
function checkLesson(lesson, lessonIndex) {
  if (!lesson || !isText(lesson.title) || !Array.isArray(lesson.questions)) {
    throw new Error(`Bei Lektion ${lessonIndex + 1} fehlt der Titel oder die Fragenliste.`);
  }
  const questions = lesson.questions.map((item, index) => {
    if (!isValidQuestion(item)) {
      throw new Error(
        `„${lesson.title}“, Frage ${index + 1} passt noch nicht. Nötig sind ein Fragetext, vier Antworten und bei „correct“ eine Zahl von 0 bis 3.`
      );
    }
    return {
      lang: item.lang === "en" ? "en" : "de",
      question: item.question,
      answers: item.answers,
      correct: item.correct,
    };
  });
  return { title: lesson.title, topic: isText(lesson.topic) ? lesson.topic : "", questions };
}

function checkLessons(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Keine Lektionen gefunden. Das passende Format steht im README.");
  }
  const lessons = data.map(checkLesson);
  if (lessons.every((lesson) => lesson.questions.length === 0)) {
    throw new Error("Die Datei enthält noch keine Fragen.");
  }
  return lessons;
}

// Returns the lessons of all files or throws an error naming the broken file.
async function readQuestionFiles(files) {
  const lessons = [];
  for (const file of files) {
    try {
      const json = await runInSandbox(await file.text());
      lessons.push(...checkLessons(JSON.parse(json)));
    } catch (error) {
      throw new Error(`Problem in „${file.name}“. ${error.message}`);
    }
  }
  return lessons;
}

// Returns null if there are no usable stored lessons.
function loadStoredLessons() {
  try {
    return checkLessons(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return null;
  }
}

// Returns false if the browser refuses to store data.
function storeLessons(lessons) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
    return true;
  } catch {
    return false;
  }
}

function removeStoredLessons() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable, so there is nothing to remove.
  }
}
