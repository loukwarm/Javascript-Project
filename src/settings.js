import { get_categories, generate_new_token } from "./api.js"

export { setup, set_status, get_category_id, set_game_properties }
export { current_category, session_token, difficulty, current_type, game_status, categories }

// This is the script that handles most of the session storage logic.
// It also stores gamesettings before the game starts
// It was planned to also keep the localstorage game history logic here.

let session_token = sessionStorage.getItem("token")

let categories = {}
let current_category = 11

let difficulties = ["easy", "medium", "hard"]
let difficulty = "easy"

let question_types = ["multiple", "boolean"]
let current_type = "multiple"

let history = []


let game_status = Number(sessionStorage.getItem("status"))

async function setup() {
    if (Number.isNaN(game_status)){
        game_status = 0
    };
    sessionStorage.setItem("status", game_status)

    await create_categories();
    create_token()

}


async function create_categories() {
    let data = await get_categories()
    for (let i = 0; i < data.length; i++) {
        let item = data[i]
        categories[item.name] = item.id
    };
    console.log(categories)
}


function get_category_id(category) {
    return categories[category]
}


async function create_token() {
    if (session_token == null || Number.isNaN(session_token)) {
        session_token = await generate_new_token() 
    }
    sessionStorage.setItem("token", session_token)
}


function set_status(status = 0) {
    game_status = status
    sessionStorage.setItem("status", game_status)
}


function set_game_properties(new_type = current_type, new_category = current_category, new_difficulty = difficulty) {
    set_category(new_category)
    set_difficulty(new_difficulty)
    set_type(new_type)
}


function set_category(category_id = 11) {
    if (Object.values(categories).includes(category_id)){
        current_category = category_id
    }
}


function set_difficulty(name = "easy") {
    if (difficulties.includes(name)){
        difficulty = name
    }
}


function set_type(new_type = "boolean") {
    if (["boolean", "multiple"].includes(new_type)){
        current_type = new_type
    }
}