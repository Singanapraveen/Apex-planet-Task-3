let questions = [
    {
        q: "What is 2 + 2?",
        options: [2, 3, 4],
        answer: 4
    },
    {
        q: "Capital of India?",
        options: ["Delhi", "Mumbai", "Chennai"],
        answer: "Delhi"
    }
];

let index = 0;

function loadQuestion() {
    let q = questions[index];
    document.getElementById("question").innerText = q.q;

    let optionsHTML = "";
    q.options.forEach(opt => {
        optionsHTML += `<button onclick="checkAnswer('${opt}')">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

loadQuestion();


function checkAnswer(ans) {
    if (ans == questions[index].answer) {
        document.getElementById("result").innerText = "Correct!";
    } else {
        document.getElementById("result").innerText = "Wrong!";
    }
}


function nextQuestion() {
    index = (index + 1) % questions.length;
    document.getElementById("result").innerText = "";
    loadQuestion();
}

function getJoke() {
    document.getElementById("joke").innerText = "Loading...";

    fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
        document.getElementById("joke").innerText =
            data.setup + " - " + data.punchline;
    })
    .catch(() => {
        document.getElementById("joke").innerText = "Failed to load joke!";
    });
}