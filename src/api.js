import { make_request } from "./make-request.js"
import { endpointRequest } from "./make-request.js"
import { session_token } from "./settings.js"

export { get_data, get_categories, generate_new_token, fetch_questions }

// script that bridges the gap between the other modules and the make request module.


const URL = "https://opentdb.com/"

async function get_categories() {
    let json = await make_request(URL + "api_category.php")
    return json.trivia_categories
}

// Don't remember what this script was going to be used for exactly, but it's here!
async function get_data(){
    
} 

async function generate_new_token() {
    let token = await make_request(URL + "api_token.php?command=request")
    return token.token
}


async function fetch_questions(category_id = 11, difficulty = "easy", type = "multiple", amount = 2) {
    console.log("fetched questions")
    let link = URL + `api.php?amount=${amount}&category=${category_id}&diffuculty=${difficulty},&type=${type}&token=${session_token}`;
    let questions = await make_request(link);
    if (questions) {
        return questions.results
    }
}