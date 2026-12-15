import { get_category_id, difficulty, current_category, current_type, set_status} from "./settings.js"
import { fetch_questions } from "./api.js"
import { } from "./animations.js"
import { buttons } from "./components.js"
import { reload } from "./main.js"
export { start_game, render_question }


let questions
let answer_history = {}
let current_question = Number(sessionStorage.getItem("current question"))

async function start_game() {
    await setup()
    render_question()

}

function render_question() {
    let string = questions[current_question].question

    document.getElementById("gamespace").innerHTML = `
    <h1 id="questionDisplay">${string}</h1>
    <div id="answers">
        ${buttons(questions[current_question])}
    </div>
    <br>
    <h2>${current_question + 1}/${questions.length}</h2>`;

    let button_elements = document.getElementsByClassName('answer')
    let colours = ["blue", "green", "orange", "red"]
    for (let i = 0; i < button_elements.length; i++) {
        let button = button_elements[i]
        button.style.backgroundColor = colours[i]
        button.addEventListener("click", () => {
            enter_answer(button)
        });
    };
}


async function render_overlay(correct = false) {
    let old = document.getElementById("overlay")
    if (old) {
        old.remove()
    }
    let correct_answer = questions[current_question].correct_answer

    let header = "Incorrect"
    let substring = `The correct answer is: <br> ${correct_answer}`
    let colour = "red"
    if (correct) {
        header = "Correct"
        colour = "green"
        substring = "Great job!"
    }

    document.body.innerHTML += `
    <div style="background-color: ${colour};" id="overlay">
        <h1>${header}</h2>
        <h2>${substring}</h2>
    </div>
    `;
    setTimeout(() => {
        let item = document.getElementById("overlay")
        item.remove()
    }, 2500);
}


async function setup() {
    questions = JSON.parse(sessionStorage.getItem("questions"));
    if (questions == null) {
        let new_questions = await (fetch_questions(current_category, difficulty, current_type, 10))
        if (new_questions) {
            questions = new_questions
        }
    };
    sessionStorage.setItem("questions", JSON.stringify(questions));

    current_question = Number(sessionStorage.getItem("current question"));
    if (Number.isNaN(current_question) || current_question == null) {
        set_question(0)
    };

    console.log(questions[current_question]);
}


function enter_answer(button) {
    let correct = questions[current_question].correct_answer == button.innerHTML

    render_overlay(correct)
    advance_question()
}


function set_question(idx = 0) {
    current_question = idx;
    sessionStorage.setItem("current question", idx)
}


function advance_question() {
    if (current_question < questions.length - 1) {
        set_question(current_question + 1)
        render_question()
    } else {
        console.log("GAME END")
        set_status(2)
        reload()
        set_question(0)
        questions = undefined
        sessionStorage.removeItem("questions")
    }
}