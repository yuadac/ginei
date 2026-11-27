"use strict";

const byId = (id) => document.getElementById(id);
let round = [];
let answers = [];
let position = 0;
let settings = { category: "all", count: "10" };

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pool(category) {
  return QUESTIONS.filter((question) => category === "all" || question.category === category);
}

function updatePoolInfo() {
  const available = pool(byId("category").value).length;
  const requested = byId("count").value;
  const actual = requested === "all" ? available : Math.min(Number(requested), available);
  byId("pool-info").textContent = `収録 ${available}問から ${actual}問を出題します。`;
}

function showScreen(screen) {
  for (const id of ["home", "quiz", "results"]) {
    byId(id).hidden = id !== screen;
  }
}

function sourceLink(sourceKey) {
  const source = SOURCES[sourceKey];
  const link = document.createElement("a");
  link.textContent = `出典：Wikipedia「${source.title}」 ↗`;
  link.href = source.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "source-link";
  return link;
}

function score() {
  return answers.filter((answer) => answer.correct).length;
}

function startRound() {
  const available = pool(settings.category);
  const count = settings.count === "all" ? available.length : Math.min(Number(settings.count), available.length);
  round = shuffle(available).slice(0, count).map((question) => ({
    ...question,
    correctAnswer: question.choices[0],
    choices: shuffle(question.choices)
  }));
  answers = [];
  position = 0;
  byId("review-list").replaceChildren();
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = round[position];
  byId("question-number").textContent = `QUESTION ${String(position + 1).padStart(2, "0")} / ${round.length}`;
  byId("live-score").textContent = `正解 ${score()} / 回答済み ${answers.length}`;
  byId("progress").max = round.length;
  byId("progress").value = answers.length;
  byId("question-category").textContent = CATEGORIES[question.category];
  byId("question-title").textContent = question.question;
  byId("feedback").hidden = true;
  byId("next").hidden = true;
  byId("choices").replaceChildren();
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    const letter = document.createElement("span");
    letter.className = "choice-letter";
    letter.textContent = String.fromCharCode(65 + index);
    letter.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = choice;
    button.append(letter, label);
    button.addEventListener("click", () => answerQuestion(choice));
    byId("choices").append(button);
  });
  byId("question-title").focus();
}

function answerQuestion(selected) {
  if (answers.length > position) return;
  const question = round[position];
  const correct = selected === question.correctAnswer;
  answers.push({ selected, correct });
  const buttons = byId("choices").querySelectorAll("button");
  buttons.forEach((button, index) => {
    button.disabled = true;
    const choice = question.choices[index];
    if (choice === question.correctAnswer) button.classList.add("is-correct");
    if (choice === selected && !correct) button.classList.add("is-wrong");
  });
  byId("feedback").className = `feedback ${correct ? "correct" : "wrong"}`;
  byId("verdict").textContent = correct ? "✓ 正解です" : "× 不正解です";
  byId("correct-answer").textContent = `正解：${question.correctAnswer}`;
  byId("explanation").textContent = question.explanation;
  const source = SOURCES[question.source];
  byId("question-source").href = source.url;
  byId("question-source").textContent = `出典：Wikipedia「${source.title}」 ↗`;
  byId("feedback").hidden = false;
  byId("progress").value = answers.length;
  byId("live-score").textContent = `正解 ${score()} / 回答済み ${answers.length}`;
  byId("next").textContent = position === round.length - 1 ? "結果を見る →" : "次の問題へ →";
  byId("next").hidden = false;
  byId("next").focus({ preventScroll: true });
}

function renderResults() {
  const total = score();
  const percent = Math.round(total / round.length * 100);
  byId("score-total").textContent = total;
  byId("score-denominator").textContent = `/ ${round.length} 問正解`;
  byId("accuracy").textContent = `正答率 ${percent}%`;
  byId("result-message").textContent = percent === 100
    ? "全問正解。見事な航行でした！"
    : percent >= 70 ? "星々の記録が、しっかり記憶に刻まれています。"
      : "新しい発見も、次の航行の道しるべに。解説で知識を広げましょう。";
  byId("review-list").replaceChildren();
  round.forEach((question, index) => {
    const answer = answers[index];
    const item = document.createElement("li");
    item.className = "panel review-item";
    const status = document.createElement("p");
    status.className = answer.correct ? "review-status correct-text" : "review-status wrong-text";
    status.textContent = `${String(index + 1).padStart(2, "0")} · ${answer.correct ? "正解" : "不正解"} · ${CATEGORIES[question.category]}`;
    const title = document.createElement("h3");
    title.textContent = question.question;
    const selection = document.createElement("p");
    selection.textContent = `あなたの回答：${answer.selected}`;
    item.append(status, title, selection);
    if (!answer.correct) {
      const correctAnswer = document.createElement("p");
      correctAnswer.className = "correct-text";
      correctAnswer.textContent = `正解：${question.correctAnswer}`;
      item.append(correctAnswer);
    }
    const explanation = document.createElement("p");
    explanation.className = "muted";
    explanation.textContent = question.explanation;
    item.append(explanation, sourceLink(question.source));
    byId("review-list").append(item);
  });
  showScreen("results");
  byId("result-title").focus();
}

byId("start-form").addEventListener("submit", (event) => {
  event.preventDefault();
  settings = { category: byId("category").value, count: byId("count").value };
  startRound();
});
byId("flagship-start").addEventListener("click", () => {
  byId("category").value = "flagships";
  byId("count").value = "30";
  updatePoolInfo();
  byId("start-form").requestSubmit();
});
byId("category").addEventListener("change", updatePoolInfo);
byId("count").addEventListener("change", updatePoolInfo);
byId("next").addEventListener("click", () => {
  if (answers.length !== position + 1) return;
  if (position === round.length - 1) {
    renderResults();
  } else {
    position++;
    renderQuestion();
  }
});
byId("retry").addEventListener("click", startRound);
byId("back-home").addEventListener("click", () => {
  showScreen("home");
  byId("category").focus();
});
Object.keys(SOURCES).forEach((key) => {
  const item = document.createElement("li");
  item.append(sourceLink(key));
  byId("source-list").append(item);
});
updatePoolInfo();
