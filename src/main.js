import { get_categories, get_data, fetch_questions } from "./api.js";
import { game_status, setup, set_status } from "./settings.js";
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


async function create_gamespace() {
    set_status(1);
    start_game();
    reload();
}


init()