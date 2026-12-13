import { get_category_id, difficulty, current_category, current_type } from "./settings.js"
import { fetch_questions } from "./api.js"
import { } from "./animations.js"
export { start_game }


let questions
let current_question = Number(sessionStorage.getItem("current question"))

async function start_game() {
    setup()
}

async function setup() {
    questions = JSON.parse(sessionStorage.getItem("questions"));
    if (questions == null) {
        let new_questions = await (fetch_questions(current_category, difficulty, current_type, 10))
        questions = new_questions
        sessionStorage.setItem("questions", JSON.stringify(questions));
    };
    current_question = Number(sessionStorage.getItem("current question"));
    if (Number.isNaN(current_question) || current_question == null) {
        set_question(0)
    };


    console.log(questions[current_question]);
}

function set_question(idx = 0) {
    current_question = idx;
    sessionStorage.setItem("current question", idx)
}


function advance_question() {

}