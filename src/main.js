import { get_categories, get_data, fetch_questions } from "./api.js";
import { game_status, setup, set_status, set_game_properties } from "./settings.js";
import { rules as render_rules} from "./components.js"
import { start_game } from "./game.js";


async function init() {
    await setup()
    await reload()
}


async function reload() {
    // DO ANIMATIONS HERE
    document.getElementById("content").innerHTML = ""
    switch (game_status){
        case 0:
            render_main_page()
            break;
        case 1:
            start_game()
            render_game()
            break;
    }
}


function render_main_page() {
    document.getElementById("content").innerHTML = 
    `${render_rules()}
    <button id="start_button">START GAME</button>`;
    let start_button = document.getElementById("start_button");
    start_button.addEventListener("click", () => {
        create_gamespace()
    });
}


function render_game() {
    document.getElementById("content").innerHTML = `<div id="gamespace"></div>`;
}


function grab_rules() {
    let type_select = document.getElementById("type_select").value;
    let difficulty_select = document.getElementById("difficulty_select").value;
    let category_select = document.getElementById("category_select").value;
    set_game_properties(type_select, category_select, difficulty_select)
}


async function create_gamespace() {
    set_status(1);
    grab_rules();
    start_game();
    reload();
}


init()