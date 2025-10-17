// Save Registration Data
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = { name, email, password };
    localStorage.setItem("TECHQUIZ_User", JSON.stringify(user));
    alert("Registration Successful! Please Login.");
    window.location.href = "login.html";
});

// Login Validation
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedUser = JSON.parse(localStorage.getItem("TECHQUIZ_User"));

    if (storedUser && email === storedUser.email && password === storedUser.password) {
        alert("Login Successful! Welcome to TECHQUIZ.");
        localStorage.setItem("loggedIn", true);
        window.location.href = "quiz.html";
    } else {
        alert("Invalid Email or Password!");
    }
});
// ====== Quiz Questions (Programming Basics) ======
const quizData = [
    {
        question: "Which of these is a correct variable declaration in C?",
        options: ["int num;", "num int;", "declare num int;", "var int num;"],
        answer: "A"
    },
    {
        question: "Which keyword is used to create a class in Java?",
        options: ["class", "Class", "define", "struct"],
        answer: "A"
    },
    {
        question: "Which of these is NOT a Python data type?",
        options: ["List", "Tuple", "Integer", "Character"],
        answer: "D"
    },
    {
        question: "What is the output of: print(2 + 3 * 4) in Python?",
        options: ["20", "14", "24", "Error"],
        answer: "B"
    },
    {
        question: "Which loop is guaranteed to execute at least once in C?",
        options: ["for", "while", "do-while", "None"],
        answer: "C"
    },
    {
        question: "Which operator is used for logical AND in most programming languages?",
        options: ["&&", "||", "and", "&"],
        answer: "A"
    },
    {
        question: "What does OOP stand for?",
        options: ["Object-Oriented Programming", "Ordered Operations Program", "Original Object Print", "Output-Oriented Processing"],
        answer: "A"
    },
    {
        question: "Which of the following is a Python function to get length of a list?",
        options: ["size()", "len()", "length()", "count()"],
        answer: "B"
    },
    {
        question: "Which of these is used to comment a single line in Java?",
        options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"],
        answer: "A"
    },
    {
        question: "In C, which symbol is used to access a pointer's value?",
        options: ["*", "&", "%", "$"],
        answer: "A"
    }
];

// ====== Quiz State ======
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// ====== Elements ======
const questionEl = document.getElementById("question");
const opt1 = document.getElementById("opt1");
const opt2 = document.getElementById("opt2");
const opt3 = document.getElementById("opt3");
const opt4 = document.getElementById("opt4");

// ====== Timer ======
let time = 300; // 5 minutes in seconds
const timerEl = document.getElementById("timer");
let countdown = setInterval(() => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timerEl.innerText = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
    time--;
    if(time < 0){
        clearInterval(countdown);
        alert("Time is up! Quiz submitted automatically.");
        submitQuiz();
    }
}, 1000);

// ====== Load Question ======
function loadQuestion(){
    const q = quizData[currentQuestion];
    questionEl.innerText = `Q${currentQuestion+1}. ${q.question}`;
    opt1.innerText = q.options[0];
    opt2.innerText = q.options[1];
    opt3.innerText = q.options[2];
    opt4.innerText = q.options[3];

    // Set previously selected answer if exists
    const options = document.getElementsByName("option");
    options.forEach(opt => opt.checked = false);
    if(userAnswers[currentQuestion]){
        options.forEach(opt => {
            if(opt.value === userAnswers[currentQuestion]){
                opt.checked = true;
            }
        });
    }
}

// ====== Navigation ======
function nextQuestion(){
    saveAnswer();
    if(currentQuestion < quizData.length - 1){
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion(){
    saveAnswer();
    if(currentQuestion > 0){
        currentQuestion--;
        loadQuestion();
    }
}

function saveAnswer(){
    const selected = document.querySelector('input[name="option"]:checked');
    if(selected){
        userAnswers[currentQuestion] = selected.value;
    }
}

// ====== Submit Quiz ======
function submitQuiz(){
    saveAnswer();
    score = 0;
    for(let i=0; i<quizData.length; i++){
        if(userAnswers[i] === quizData[i].answer){
            score++;
        }
    }
    // Save to localStorage for result page and admin view
    let quizResult = {
        user: JSON.parse(localStorage.getItem("TECHQUIZ_User"))?.name || "Guest",
        score: score,
        timeTaken: 300 - time
    };
    let allResults = JSON.parse(localStorage.getItem("TECHQUIZ_Results")) || [];
    allResults.push(quizResult);
    localStorage.setItem("TECHQUIZ_Results", JSON.stringify(allResults));

    // Redirect to result page
    window.location.href = "result.html";
}

// ====== Initial Load ======
loadQuestion();
