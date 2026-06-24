const flashcard = document.getElementById("flashcard");
const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");
const counter = document.getElementById("counter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const deleteBtn = document.getElementById("deleteBtn");

const flashcardForm = document.getElementById("flashcardForm");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
  {
    question: "Co oznacza HTML?",
    answer: "HyperText Markup Language"
  },
  {
    question: "Co oznacza CSS?",
    answer: "Cascading Style Sheets"
  },
  {
    question: "Do czego służy JavaScript?",
    answer: "Do dodawania interakcji na stronie"
  }
];

let currentIndex = 0;

function saveFlashcards() {
  localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function showFlashcard() {
  flashcard.classList.remove("flipped");

  if (flashcards.length === 0) {
    questionText.textContent = "Brak fiszek";
    answerText.textContent = "Dodaj pierwszą fiszkę";
    counter.textContent = "0 / 0";
    return;
  }

  questionText.textContent = flashcards[currentIndex].question;
  answerText.textContent = flashcards[currentIndex].answer;
  counter.textContent = `${currentIndex + 1} / ${flashcards.length}`;
}

flashcard.addEventListener("click", () => {
  if (flashcards.length > 0) {
    flashcard.classList.toggle("flipped");
  }
});

nextBtn.addEventListener("click", () => {
  if (flashcards.length === 0) return;

  currentIndex++;

  if (currentIndex >= flashcards.length) {
    currentIndex = 0;
  }

  showFlashcard();
});

prevBtn.addEventListener("click", () => {
  if (flashcards.length === 0) return;

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = flashcards.length - 1;
  }

  showFlashcard();
});

deleteBtn.addEventListener("click", () => {
  if (flashcards.length === 0) return;

  flashcards.splice(currentIndex, 1);

  if (currentIndex >= flashcards.length) {
    currentIndex = flashcards.length - 1;
  }

  if (currentIndex < 0) {
    currentIndex = 0;
  }

  saveFlashcards();
  showFlashcard();
});

flashcardForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (question === "" || answer === "") {
    alert("Wpisz pytanie i odpowiedź!");
    return;
  }

  const newFlashcard = {
    question: question,
    answer: answer
  };

  flashcards.push(newFlashcard);
  currentIndex = flashcards.length - 1;

  saveFlashcards();
  showFlashcard();

  questionInput.value = "";
  answerInput.value = "";
});

showFlashcard();