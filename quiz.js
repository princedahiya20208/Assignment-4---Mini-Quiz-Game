// Web Dev I Lab Assignment 4 - Prompt Quizzer (Console Quiz Game)

// Quiz questions array storing question and answer objects
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which HTML tag is used to create a hyperlink?", answer: "a" },
  { question: "Which language is used for styling web pages?", answer: "CSS" },
  { question: "Which language is used to add interactivity in web development?", answer: "JavaScript" }
];

/**
 * Runs the console quiz game using prompt() for input and alert() for feedback.
 */
function runQuiz() {
  // Initialize score counter
  let score = 0;

  // Iterate through each question in the array
  for (let i = 0; i < quizQuestions.length; i++) {
    // Collect answer from the participant
    const userAnswer = prompt(quizQuestions[i].question);

    // Normalize input and compare (case-insensitive and trimmed)
    const normalizedInput = userAnswer !== null ? userAnswer.toLowerCase().trim() : "";
    const normalizedAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (normalizedInput === normalizedAnswer) {
      alert("Correct!");
      console.log(`Q${i + 1}: Correct!`);
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
      console.log(`Q${i + 1}: Wrong! Correct answer: ${quizQuestions[i].answer}`);
    }
  }

  // Display final score summary
  const summary = `Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`;
  console.log(summary);
  alert(summary);
}

// Start the quiz immediately when pasted into the browser console
if (typeof globalThis === "undefined" || !globalThis.__QUIZ_HTML_HOST__) {
  runQuiz();
}
