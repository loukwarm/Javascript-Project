import { get_category_id, difficulty, current_category, current_type } from "./settings.js"
import { fetch_questions } from "./api.js"
import { } from "./animations.js"
export { start_game }


let questions

async function start_game() {
    setup()
}

async function setup() {
    questions = await fetch_questions(current_category, difficulty, current_type, 10)
    console.log(questions)
}