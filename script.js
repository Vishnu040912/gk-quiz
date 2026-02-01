document.addEventListener("DOMContentLoaded", function () {

    const quiz = [
        {
            q: "Who is known as the Father of the Indian Constitution?",
            options: [
                "Mahatma Gandhi",
                "Jawaharlal Nehru",
                "Dr. B. R. Ambedkar",
                "Rajendra Prasad"
            ],
            answer: 2
        },
        {
            q: "Which is the largest ocean in the world?",
            options: [
                "Indian Ocean",
                "Atlantic Ocean",
                "Pacific Ocean",
                "Arctic Ocean"
            ],
            answer: 2
        }
    ];

    let current = 0;

    const questionEl = document.getElementById("question");
    const optionBtns = document.querySelectorAll(".option");
    const feedback = document.getElementById("feedback");
    const nextBtn = document.getElementById("nextBtn");

    function loadQuestion() {
        feedback.innerText = "";
        nextBtn.style.display = "none";

        questionEl.innerText = quiz[current].q;

        optionBtns.forEach((btn, i) => {
            btn.innerText = quiz[current].options[i];
            btn.disabled = false;
            btn.style.background = "#3b97d3";
        });
    }

    function selectOption(selected) {
        optionBtns.forEach(btn => btn.disabled = true);

        if (selected === quiz[current].answer) {
            feedback.innerText = "✅ Correct!";
            feedback.style.color = "green";
            optionBtns[selected].style.background = "#2ecc71";
        } else {
            feedback.innerText = "❌ Wrong Answer";
            feedback.style.color = "red";
            optionBtns[selected].style.background = "#e74c3c";
            optionBtns[quiz[current].answer].style.background = "#2ecc71";
        }

        nextBtn.style.display = "inline-block";
    }

    function nextQuestion() {
        current++;
        if (current < quiz.length) {
            questionEl.innerText = "Loading question...";
            optionBtns.forEach(btn => btn.innerText = "");
            setTimeout(loadQuestion, 800);
        } else {
            document.querySelector(".card").innerHTML =
                "<h2>🎉 Quiz Finished</h2><p>Thanks for playing!</p>";
        }
    }

    // expose functions to HTML buttons
    window.selectOption = selectOption;
    window.nextQuestion = nextQuestion;

    // initial load
    setTimeout(loadQuestion, 1000);
});
