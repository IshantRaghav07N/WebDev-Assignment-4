
// 1. Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // 6. Normalize input and check answer
        if (
            userAnswer !== null &&
            userAnswer.toLowerCase().trim() ===
            quizQuestions[i].answer.toLowerCase().trim()
        ) {

            // 7. Increase score
            score++;

            // 8. Correct answer feedback
            alert("Correct!");
        } else {

            // 8. Wrong answer feedback
            alert(
                "Wrong! The correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length
    );
}

// 10. Start the quiz
runQuiz();
