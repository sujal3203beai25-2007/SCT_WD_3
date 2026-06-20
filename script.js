const quizData = [

{
    question:"Which language is used for web styling?",
    options:["HTML","CSS","Java","Python"],
    answer:"CSS"
},

{
    question:"Which tag is used for JavaScript?",
    options:["<js>","<javascript>","<script>","<code>"],
    answer:"<script>"
},

{
    question:"Which company developed Java?",
    options:["Google","Microsoft","Sun Microsystems","IBM"],
    answer:"Sun Microsystems"
},

{
    question:"HTML stands for?",
    options:[
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Mark Language",
        "Hyper Tool Main Language"
    ],
    answer:"Hyper Text Markup Language"
},

{
    question:"Which symbol is used for id selector?",
    options:[".","#","*","@"],
    answer:"#"
}

];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const currentQuestionText = document.getElementById("currentQuestion");

function loadQuestion(){

    const q = quizData[currentQuestion];

    question.innerText = q.question;

    currentQuestionText.innerText =
    currentQuestion + 1;

    options.innerHTML = "";

    q.options.forEach(option => {

        const btn =
        document.createElement("button");

        btn.innerText = option;

        btn.classList.add("option-btn");

        btn.addEventListener(
            "click",
            () => checkAnswer(btn,option)
        );

        options.appendChild(btn);

    });

}

function checkAnswer(btn,selected){

    const correct =
    quizData[currentQuestion].answer;

    const buttons =
    document.querySelectorAll(".option-btn");

    buttons.forEach(button => {

        button.disabled = true;

        if(button.innerText === correct){
            button.classList.add("correct");
        }

    });

    if(selected === correct){
        score++;
    }
    else{
        btn.classList.add("wrong");
    }
}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < quizData.length){
        loadQuestion();
    }
    else{
        showScore();
    }

});

function showScore(){

    let message = "";

    let percentage =
    (score / quizData.length) * 100;

    if(percentage >= 80){
        message = "🏆 Outstanding Performance!";
    }
    else if(percentage >= 60){
        message = "🎉 Great Job!";
    }
    else if(percentage >= 40){
        message = "👍 Good Effort!";
    }
    else{
        message = "💡 Keep Practicing!";
    }

    document.querySelector(".question-card")
    .innerHTML = `

    <div class="score-page">

        <div class="glow-circle"></div>

        <div class="trophy">
            🏆
        </div>

        <h2>Quiz Completed</h2>

        <h1 class="final-score">
            ${score}/${quizData.length}
        </h1>

        <p class="percentage">
            ${percentage.toFixed(0)}%
        </p>

        <p class="message">
            ${message}
        </p>

        <button
        onclick="location.reload()"
        class="play-again">
            Play Again
        </button>

    </div>
    `;
}

restartBtn.addEventListener("click",()=>{
    location.reload();
});

loadQuestion();