import { game_status, setup as settings_setup, set_status, set_game_properties } from "./settings.js";
import { rules as render_rules} from "./components.js"
import { start_game } from "./game.js";

export { reload }

// i will note this was made in about three days. I have been very busy with my other courses, especially during finals. I meant to get this done a litle over a week ago.
// I had originally intended to make a more unique ambitious project, but i couldn't figure out what it was that i wanted to make.
// Making something like a game or a personal website is easy, i know what i need there. But making something that solves a theoretical "issue" i couldn't figure out was incredibly perplexing.
// I'm dissapointed, but also a little happy this is where i got with the little time i was able to allocate. And i'm happy no AI was used to make this project.

// Modules are also like my favourite thing ever. It makes code so clean. I did not know of them in javascript before i took this course.


async function init() {
    await settings_setup()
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
        case 2:
            render_main_page()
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
    reload();
}


init()